<?php
/**
 * Invoices, Quotations, Sales/Purchase Orders, Purchases, Payments, Expenses & Module Records Routes
 */

function nb_create_invoice(PDO $pdo, int $bid, array $body): array {
    $reqId = trim((string) ($body['client_request_id'] ?? ''));
    if ($reqId !== '') {
        $existing = nb_one($pdo, "SELECT id, number, grand_total FROM invoices WHERE business_id=? AND client_request_id=?", [$bid, $reqId]);
        if ($existing) {
            return ['id' => (int) $existing['id'], 'number' => $existing['number'], 'grand_total' => nb_amount($existing['grand_total']), 'deduplicated' => true];
        }
    }

    $cid = (int) ($body['customer_id'] ?? 0);
    $customer = nb_one($pdo, "SELECT * FROM customers WHERE id=? AND business_id=?", [$cid, $bid]);
    if (!$customer) {
        throw new Exception('Select a valid customer.');
    }

    $calc = nb_calc_items($pdo, $bid, $body['items'] ?? [], $body['place_of_supply'] ?? $customer['state'] ?? null);
    $rows = $calc['rows'];
    $totals = $calc['totals'];

    $cashDisc = nb_money($body['cash_discount'] ?? 0);
    $addChg = nb_money($body['additional_charges'] ?? 0);
    $roundOff = nb_money($body['round_off'] ?? 0);
    $finalGrand = max(0, $totals['grand'] - $cashDisc + $addChg + $roundOff);

    $biz = nb_one($pdo, "SELECT state, state_code, bank_account_holder, bank_account_number, bank_ifsc, bank_name, bank_branch FROM businesses WHERE id=?", [$bid]);
    $number = trim((string) ($body['number'] ?? '')) ?: nb_next_number($pdo, $bid, 'invoice');
    $invDate = (string) ($body['invoice_date'] ?? nb_today());
    $supplyDate = (string) ($body['supply_date'] ?? $invDate);
    $reverseCharge = (string) ($body['reverse_charge'] ?? 'No');
    $sellerState = $body['seller_state'] ?? ($biz['state'] ?? null);
    $sellerStateCode = $body['seller_state_code'] ?? ($biz['state_code'] ?? null);
    $pos = $body['place_of_supply'] ?? $customer['state'];
    $posCode = $body['place_of_supply_code'] ?? null;
    $challanNo = $body['challan_no'] ?? null;
    $vehicleNo = $body['vehicle_no'] ?? null;
    $billAddr = $body['billing_address'] ?? $customer['billing_address'];
    $billState = $body['billing_state'] ?? $pos ?? $customer['state'];
    $billStateCode = $body['billing_state_code'] ?? ($customer['billing_state_code'] ?? $posCode);
    $sameAsBilling = array_key_exists('same_as_billing', $body) ? ($body['same_as_billing'] ? 1 : 0) : 1;
    $shipAddr = $sameAsBilling ? $billAddr : ($body['shipping_address'] ?? $customer['shipping_address'] ?? $billAddr);
    $consigneeName = $sameAsBilling ? ($body['customer_name'] ?? $customer['name']) : ($body['consignee_name'] ?? $customer['name']);
    $consigneeGstin = $sameAsBilling ? ($body['customer_gstin'] ?? $customer['gstin']) : ($body['consignee_gstin'] ?? $body['customer_gstin'] ?? $customer['gstin']);
    $consigneeState = $sameAsBilling ? $billState : ($body['consignee_state'] ?? $billState);
    $consigneeCode = $sameAsBilling ? $billStateCode : ($body['consignee_state_code'] ?? $billStateCode);
    $extraJson = isset($body['extra_details']) ? (is_string($body['extra_details']) ? $body['extra_details'] : json_encode($body['extra_details'])) : null;
    $status = (string) ($body['status'] ?? 'Unpaid');

    nb_run(
        $pdo,
        "INSERT INTO invoices (business_id, customer_id, number, invoice_date, due_date, supply_date, reverse_charge, seller_state, seller_state_code, payment_terms, reference_number, salesperson, place_of_supply, place_of_supply_code, challan_no, vehicle_no, status, subtotal, discount_total, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes, invoice_type, billing_address, billing_state, billing_state_code, shipping_address, consignee_name, consignee_gstin, consignee_state, consignee_state_code, same_as_billing, customer_gstin, cash_discount, additional_charges, round_off, terms_conditions, bank_account_holder, bank_account_number, bank_ifsc, bank_name, bank_branch, extra_details, attachment_url, include_signature, client_request_id)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [
            $bid, $cid, $number, $invDate, $body['due_date'] ?? null, $supplyDate, $reverseCharge, $sellerState, $sellerStateCode, (int) ($body['payment_terms'] ?? 0),
            $body['reference_number'] ?? null, $body['salesperson'] ?? null, $pos, $posCode, $challanNo, $vehicleNo,
            $status, $totals['subtotal'], $totals['discount'], $totals['taxable'], $totals['cgst'], $totals['sgst'],
            $totals['igst'], $totals['cess'], $finalGrand, $body['notes'] ?? '', $body['invoice_type'] ?? 'Tax',
            $billAddr, $billState, $billStateCode, $shipAddr, $consigneeName, $consigneeGstin, $consigneeState, $consigneeCode, $sameAsBilling,
            $body['customer_gstin'] ?? $customer['gstin'], $cashDisc, $addChg, $roundOff,
            $body['terms_conditions'] ?? null,
            $body['bank_account_holder'] ?? ($biz['bank_account_holder'] ?? null),
            $body['bank_account_number'] ?? ($biz['bank_account_number'] ?? null),
            $body['bank_ifsc'] ?? ($biz['bank_ifsc'] ?? null),
            $body['bank_name'] ?? ($biz['bank_name'] ?? null),
            $body['bank_branch'] ?? ($biz['bank_branch'] ?? null),
            $extraJson, $body['attachment_url'] ?? null,
            array_key_exists('include_signature', $body) ? ($body['include_signature'] ? 1 : 0) : 1,
            $reqId !== '' ? $reqId : null
        ]
    );
    $id = (int) $pdo->lastInsertId();

    foreach ($rows as $it) {
        nb_run(
            $pdo,
            "INSERT INTO invoice_items (invoice_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            [$id, $it['product_id'], $it['description'], $it['hsn_sac'], $it['quantity'], $it['unit'], $it['rate'], $it['discount_rate'], $it['taxable_amount'], $it['gst_rate'], $it['cgst'], $it['sgst'], $it['igst'], $it['cess'], $it['total']]
        );
        nb_stock_move($pdo, $bid, $it['product_id'], -(float) $it['quantity'], 'Sale Invoice', 'invoice', $id, $invDate, $number);
    }

    nb_ledger_add($pdo, $bid, 'customer', $cid, $invDate, 'Sales Invoice', $number, $finalGrand, 0);

    $recPay = nb_money($body['record_payment_amount'] ?? 0);
    if ($recPay > 0) {
        $paid = min($finalGrand, $recPay);
        $nextSt = $paid >= $finalGrand ? 'Paid' : 'Partial';
        nb_run($pdo, "UPDATE invoices SET paid_amount=?, status=? WHERE id=?", [$paid, $nextSt, $id]);
        nb_run($pdo, "INSERT INTO payments (business_id, party_type, party_id, document_type, document_id, amount, payment_date, payment_mode, reference, notes) VALUES (?, 'customer', ?, 'invoice', ?, ?, ?, ?, ?, ?)", [$bid, $cid, $id, $paid, $invDate, $body['record_payment_mode'] ?? 'UPI', $number, 'Recorded with invoice']);
        nb_ledger_add($pdo, $bid, 'customer', $cid, $invDate, 'Payment Receipt', $number, 0, $paid);
    }

    nb_audit($pdo, $bid, 'create', 'invoice', $id, ['number' => $number]);
    return ['id' => $id, 'number' => $number, 'grand_total' => nb_amount($finalGrand)];
}

function handle_docs_routes(PDO $pdo, string $method, string $path, array $qs, array $ctx): bool {
    $bid = (int) $ctx['bid'];

    // INVOICES
    if ($method === 'GET' && $path === '/api/invoices') {
        $type = $qs['type'] ?? '';
        $sql = "SELECT i.*, c.name customer_name FROM invoices i JOIN customers c ON c.id=i.customer_id WHERE i.business_id=?";
        $params = [$bid];
        if ($type !== '') {
            $sql .= " AND i.invoice_type=?";
            $params[] = $type;
        }
        $sql .= " ORDER BY i.id DESC";
        $rows = nb_map_rows(nb_all($pdo, $sql, $params), ['subtotal', 'discount_total', 'taxable_total', 'cgst_total', 'sgst_total', 'igst_total', 'cess_total', 'grand_total', 'paid_amount', 'cash_discount', 'additional_charges', 'round_off']);
        nb_send(200, $rows);
    }

    if ($method === 'POST' && $path === '/api/invoices') {
        $b = nb_json_body();
        $pdo->beginTransaction();
        try {
            $created = nb_create_invoice($pdo, $bid, $b);
            $pdo->commit();
            nb_send(201, $created);
        } catch (Throwable $e) {
            $pdo->rollBack();
            nb_send(400, ['error' => $e->getMessage()]);
        }
    }

    if (preg_match('/^\/api\/invoices\/(\d+)$/', $path, $im)) {
        $invId = (int) $im[1];
        if ($method === 'GET') {
            $inv = nb_one($pdo, "SELECT i.*, c.name customer_name, c.gstin customer_gstin_master, c.phone customer_phone, c.email customer_email, c.state customer_state, c.billing_address customer_address FROM invoices i JOIN customers c ON c.id=i.customer_id WHERE i.id=? AND i.business_id=?", [$invId, $bid]);
            if (!$inv) {
                nb_send(404, ['error' => 'Invoice not found']);
            }
            $items = nb_map_rows(nb_all($pdo, "SELECT ii.*, p.name product_name FROM invoice_items ii JOIN products p ON p.id=ii.product_id WHERE ii.invoice_id=?", [$invId]), ['rate', 'taxable_amount', 'cgst', 'sgst', 'igst', 'cess', 'total']);
            $payments = nb_map_rows(nb_all($pdo, "SELECT p.*, p.payment_mode `mode` FROM payments p WHERE p.business_id=? AND p.party_type='customer' AND p.document_type='invoice' AND p.document_id=? ORDER BY p.id DESC", [$bid, $invId]), ['amount']);
            $inv = nb_map_money($inv, ['subtotal', 'discount_total', 'taxable_total', 'cgst_total', 'sgst_total', 'igst_total', 'cess_total', 'grand_total', 'paid_amount', 'cash_discount', 'additional_charges', 'round_off']);
            if (is_string($inv['extra_details'] ?? null) && $inv['extra_details'] !== '') {
                $decodedExtra = json_decode($inv['extra_details'], true);
                if (is_array($decodedExtra)) {
                    $inv['extra_details'] = $decodedExtra;
                }
            }
            $inv['items'] = $items;
            $inv['payments'] = $payments;
            nb_send(200, $inv);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            $pdo->beginTransaction();
            try {
                $existing = nb_one($pdo, "SELECT * FROM invoices WHERE id=? AND business_id=?", [$invId, $bid]);
                if (!$existing) {
                    throw new Exception('Invoice not found.');
                }
                $cid = (int) ($b['customer_id'] ?? $existing['customer_id']);
                $customer = nb_one($pdo, "SELECT * FROM customers WHERE id=? AND business_id=?", [$cid, $bid]);
                if (!$customer) {
                    throw new Exception('Select a valid customer.');
                }
                foreach (nb_all($pdo, "SELECT product_id, quantity FROM invoice_items WHERE invoice_id=?", [$invId]) as $oldIt) {
                    nb_stock_move($pdo, $bid, (int) $oldIt['product_id'], (float) $oldIt['quantity'], 'Invoice Edit Reversal', 'invoice', $invId, $existing['invoice_date'], $existing['number']);
                }
                nb_run($pdo, "DELETE FROM invoice_items WHERE invoice_id=?", [$invId]);

                $calc = nb_calc_items($pdo, $bid, $b['items'] ?? [], $b['place_of_supply'] ?? $existing['place_of_supply'] ?? $customer['state']);
                $totals = $calc['totals'];
                $cashDisc = nb_money($b['cash_discount'] ?? 0);
                $addChg = nb_money($b['additional_charges'] ?? 0);
                $roundOff = nb_money($b['round_off'] ?? 0);
                $finalGrand = max(0, $totals['grand'] - $cashDisc + $addChg + $roundOff);
                $nextStatus = $b['status'] ?? ($existing['paid_amount'] >= $finalGrand ? 'Paid' : ($existing['paid_amount'] > 0 ? 'Partial' : 'Unpaid'));
                $invDate = (string) ($b['invoice_date'] ?? $existing['invoice_date']);
                $sameAsBilling = array_key_exists('same_as_billing', $b) ? ($b['same_as_billing'] ? 1 : 0) : (int) ($existing['same_as_billing'] ?? 1);
                $billAddr = $b['billing_address'] ?? $existing['billing_address'];
                $billState = $b['billing_state'] ?? ($b['place_of_supply'] ?? $existing['billing_state'] ?? $existing['place_of_supply'] ?? $customer['state']);
                $billCode = $b['billing_state_code'] ?? $existing['billing_state_code'];
                $shipAddr = $sameAsBilling ? $billAddr : ($b['shipping_address'] ?? $existing['shipping_address'] ?? $billAddr);
                $consName = $sameAsBilling ? $customer['name'] : ($b['consignee_name'] ?? $existing['consignee_name'] ?? $customer['name']);
                $consGstin = $sameAsBilling ? ($b['customer_gstin'] ?? $existing['customer_gstin']) : ($b['consignee_gstin'] ?? $existing['consignee_gstin'] ?? $b['customer_gstin']);
                $consState = $sameAsBilling ? $billState : ($b['consignee_state'] ?? $existing['consignee_state'] ?? $billState);
                $consCode = $sameAsBilling ? $billCode : ($b['consignee_state_code'] ?? $existing['consignee_state_code'] ?? $billCode);
                $extraJson = array_key_exists('extra_details', $b)
                    ? (is_string($b['extra_details']) ? $b['extra_details'] : json_encode($b['extra_details']))
                    : ($existing['extra_details'] ?? null);

                nb_run($pdo, "UPDATE invoices SET customer_id=?, number=?, invoice_date=?, due_date=?, supply_date=?, reverse_charge=?, seller_state=?, seller_state_code=?, place_of_supply=?, place_of_supply_code=?, challan_no=?, vehicle_no=?, status=?, subtotal=?, discount_total=?, taxable_total=?, cgst_total=?, sgst_total=?, igst_total=?, cess_total=?, grand_total=?, notes=?, invoice_type=?, billing_address=?, billing_state=?, billing_state_code=?, shipping_address=?, consignee_name=?, consignee_gstin=?, consignee_state=?, consignee_state_code=?, same_as_billing=?, customer_gstin=?, cash_discount=?, additional_charges=?, round_off=?, terms_conditions=?, bank_account_holder=?, bank_account_number=?, bank_ifsc=?, bank_name=?, bank_branch=?, extra_details=?, attachment_url=?, include_signature=? WHERE id=? AND business_id=?", [
                    $cid, $b['number'] ?? $existing['number'], $invDate, $b['due_date'] ?? $existing['due_date'],
                    $b['supply_date'] ?? $existing['supply_date'] ?? $invDate, $b['reverse_charge'] ?? $existing['reverse_charge'] ?? 'No',
                    $b['seller_state'] ?? $existing['seller_state'], $b['seller_state_code'] ?? $existing['seller_state_code'],
                    $b['place_of_supply'] ?? $customer['state'], $b['place_of_supply_code'] ?? $existing['place_of_supply_code'],
                    $b['challan_no'] ?? $existing['challan_no'], $b['vehicle_no'] ?? $existing['vehicle_no'],
                    $nextStatus, $totals['subtotal'], $totals['discount'], $totals['taxable'], $totals['cgst'], $totals['sgst'], $totals['igst'], $totals['cess'], $finalGrand,
                    $b['notes'] ?? $existing['notes'], $b['invoice_type'] ?? $existing['invoice_type'],
                    $billAddr, $billState, $billCode, $shipAddr, $consName, $consGstin, $consState, $consCode, $sameAsBilling,
                    $b['customer_gstin'] ?? $existing['customer_gstin'],
                    $cashDisc, $addChg, $roundOff, $b['terms_conditions'] ?? $existing['terms_conditions'],
                    $b['bank_account_holder'] ?? ($existing['bank_account_holder'] ?? null),
                    $b['bank_account_number'] ?? ($existing['bank_account_number'] ?? null),
                    $b['bank_ifsc'] ?? ($existing['bank_ifsc'] ?? null),
                    $b['bank_name'] ?? ($existing['bank_name'] ?? null),
                    $b['bank_branch'] ?? ($existing['bank_branch'] ?? null),
                    $extraJson, $b['attachment_url'] ?? $existing['attachment_url'],
                    array_key_exists('include_signature', $b) ? ($b['include_signature'] ? 1 : 0) : $existing['include_signature'], $invId, $bid
                ]);
                foreach ($calc['rows'] as $it) {
                    nb_run($pdo, "INSERT INTO invoice_items (invoice_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [$invId, $it['product_id'], $it['description'], $it['hsn_sac'], $it['quantity'], $it['unit'], $it['rate'], $it['discount_rate'], $it['taxable_amount'], $it['gst_rate'], $it['cgst'], $it['sgst'], $it['igst'], $it['cess'], $it['total']]);
                    nb_stock_move($pdo, $bid, $it['product_id'], -(float) $it['quantity'], 'Invoice Updated', 'invoice', $invId, $invDate, $b['number'] ?? $existing['number']);
                }
                $pdo->commit();
                nb_send(200, ['ok' => true, 'id' => $invId, 'grand_total' => nb_amount($finalGrand)]);
            } catch (Throwable $e) {
                $pdo->rollBack();
                nb_send(400, ['error' => $e->getMessage()]);
            }
        }
        if ($method === 'DELETE') {
            $pdo->beginTransaction();
            try {
                $inv = nb_one($pdo, "SELECT i.*, c.name customer_name FROM invoices i LEFT JOIN customers c ON c.id=i.customer_id WHERE i.id=? AND i.business_id=?", [$invId, $bid]);
                if (!$inv) {
                    throw new Exception('Invoice not found.');
                }
                $items = nb_all($pdo, "SELECT * FROM invoice_items WHERE invoice_id=?", [$invId]);
                foreach ($items as $it) {
                    nb_stock_move($pdo, $bid, (int) $it['product_id'], (float) $it['quantity'], 'Invoice Deleted', 'invoice', $invId, nb_today(), $inv['number']);
                }
                nb_archive_deleted_doc($pdo, $bid, 'Invoice', $inv['number'], $inv['customer_name'] ?? '-', nb_amount($inv['grand_total']), $inv['invoice_date'], ['source' => 'invoice', 'row' => $inv, 'items' => $items]);
                nb_run($pdo, "UPDATE quotations SET converted_invoice_id=NULL WHERE converted_invoice_id=? AND business_id=?", [$invId, $bid]);
                nb_run($pdo, "UPDATE sales_orders SET converted_invoice_id=NULL WHERE converted_invoice_id=? AND business_id=?", [$invId, $bid]);
                nb_run($pdo, "DELETE FROM invoice_items WHERE invoice_id=?", [$invId]);
                nb_run($pdo, "DELETE FROM invoices WHERE id=? AND business_id=?", [$invId, $bid]);
                $pdo->commit();
                nb_send(200, ['ok' => true, 'id' => $invId]);
            } catch (Throwable $e) {
                $pdo->rollBack();
                nb_send(400, ['error' => $e->getMessage()]);
            }
        }
    }

    if ($method === 'POST' && preg_match('/^\/api\/invoices\/(\d+)\/duplicate$/', $path, $dm)) {
        $orig = nb_one($pdo, "SELECT * FROM invoices WHERE id=? AND business_id=?", [(int) $dm[1], $bid]);
        if (!$orig) {
            nb_send(404, ['error' => 'Invoice not found.']);
        }
        $items = array_map(fn($i) => array_merge($i, ['rate' => nb_amount($i['rate'])]), nb_all($pdo, "SELECT * FROM invoice_items WHERE invoice_id=?", [$orig['id']]));
        $pdo->beginTransaction();
        try {
            $res = nb_create_invoice($pdo, $bid, [
                'customer_id' => $orig['customer_id'], 'invoice_date' => nb_today(), 'due_date' => $orig['due_date'],
                'place_of_supply' => $orig['place_of_supply'], 'invoice_type' => $orig['invoice_type'],
                'billing_address' => $orig['billing_address'], 'shipping_address' => $orig['shipping_address'],
                'customer_gstin' => $orig['customer_gstin'], 'cash_discount' => nb_amount($orig['cash_discount']),
                'additional_charges' => nb_amount($orig['additional_charges']), 'round_off' => nb_amount($orig['round_off']),
                'terms_conditions' => $orig['terms_conditions'], 'notes' => $orig['notes'], 'items' => $items
            ]);
            $pdo->commit();
            nb_send(201, $res);
        } catch (Throwable $e) {
            $pdo->rollBack();
            nb_send(400, ['error' => $e->getMessage()]);
        }
    }

    if ($method === 'POST' && preg_match('/^\/api\/invoices\/(\d+)\/cancel$/', $path, $cm)) {
        nb_run($pdo, "UPDATE invoices SET status='Cancelled' WHERE id=? AND business_id=?", [(int) $cm[1], $bid]);
        nb_send(200, ['ok' => true]);
    }

    // QUOTATIONS
    if ($method === 'GET' && $path === '/api/quotations') {
        $rows = nb_map_rows(nb_all($pdo, "SELECT q.*, c.name customer_name FROM quotations q JOIN customers c ON c.id=q.customer_id WHERE q.business_id=? ORDER BY q.id DESC", [$bid]), ['taxable_total', 'cgst_total', 'sgst_total', 'igst_total', 'cess_total', 'grand_total']);
        nb_send(200, $rows);
    }
    if ($method === 'POST' && $path === '/api/quotations') {
        $b = nb_json_body();
        $pdo->beginTransaction();
        try {
            $c = nb_one($pdo, "SELECT * FROM customers WHERE id=? AND business_id=?", [(int) $b['customer_id'], $bid]);
            if (!$c) {
                throw new Exception('Select a valid customer.');
            }
            $calc = nb_calc_items($pdo, $bid, $b['items'] ?? [], $b['place_of_supply'] ?? $c['state']);
            $t = $calc['totals'];
            $no = $b['number'] ?? nb_next_number($pdo, $bid, 'quotation');
            nb_run($pdo, "INSERT INTO quotations (business_id, customer_id, number, quotation_date, valid_until, status, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [$bid, $c['id'], $no, $b['quotation_date'] ?? nb_today(), $b['valid_until'] ?? null, $b['status'] ?? 'Draft', $t['taxable'], $t['cgst'], $t['sgst'], $t['igst'], $t['cess'], $t['grand'], $b['notes'] ?? '']);
            $id = (int) $pdo->lastInsertId();
            foreach ($calc['rows'] as $it) {
                nb_run($pdo, "INSERT INTO quotation_items (quotation_id, product_id, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [$id, $it['product_id'], $it['quantity'], $it['unit'], $it['rate'], $it['discount_rate'], $it['taxable_amount'], $it['gst_rate'], $it['cgst'], $it['sgst'], $it['igst'], $it['cess'], $it['total']]);
            }
            $pdo->commit();
            nb_send(201, ['id' => $id, 'number' => $no]);
        } catch (Throwable $e) {
            $pdo->rollBack();
            nb_send(400, ['error' => $e->getMessage()]);
        }
    }
    if (preg_match('/^\/api\/quotations\/(\d+)$/', $path, $qm)) {
        $qid = (int) $qm[1];
        if ($method === 'GET') {
            $q = nb_one($pdo, "SELECT q.*, c.name customer_name, c.gstin customer_gstin, c.phone customer_phone, c.billing_address customer_address FROM quotations q JOIN customers c ON c.id=q.customer_id WHERE q.id=? AND q.business_id=?", [$qid, $bid]);
            if (!$q) {
                nb_send(404, ['error' => 'Quotation not found']);
            }
            $q = nb_map_money($q, ['taxable_total', 'cgst_total', 'sgst_total', 'igst_total', 'cess_total', 'grand_total']);
            $q['items'] = nb_map_rows(nb_all($pdo, "SELECT qi.*, p.name product_name, p.hsn_sac FROM quotation_items qi JOIN products p ON p.id=qi.product_id WHERE qi.quotation_id=?", [$qid]), ['rate', 'taxable_amount', 'cgst', 'sgst', 'igst', 'cess', 'total']);
            nb_send(200, $q);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            $pdo->beginTransaction();
            try {
                $q = nb_one($pdo, "SELECT * FROM quotations WHERE id=? AND business_id=?", [$qid, $bid]);
                if (!$q) {
                    throw new Exception('Quotation not found.');
                }
                $c = nb_one($pdo, "SELECT * FROM customers WHERE id=? AND business_id=?", [(int) ($b['customer_id'] ?? $q['customer_id']), $bid]);
                $calc = nb_calc_items($pdo, $bid, $b['items'] ?? [], $c['state'] ?? null);
                $t = $calc['totals'];
                nb_run($pdo, "UPDATE quotations SET customer_id=?, quotation_date=?, valid_until=?, status=?, taxable_total=?, cgst_total=?, sgst_total=?, igst_total=?, cess_total=?, grand_total=?, notes=? WHERE id=? AND business_id=?", [$c['id'], $b['quotation_date'] ?? $q['quotation_date'], $b['valid_until'] ?? $q['valid_until'], $b['status'] ?? $q['status'], $t['taxable'], $t['cgst'], $t['sgst'], $t['igst'], $t['cess'], $t['grand'], $b['notes'] ?? $q['notes'], $qid, $bid]);
                nb_run($pdo, "DELETE FROM quotation_items WHERE quotation_id=?", [$qid]);
                foreach ($calc['rows'] as $it) {
                    nb_run($pdo, "INSERT INTO quotation_items (quotation_id, product_id, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [$qid, $it['product_id'], $it['quantity'], $it['unit'], $it['rate'], $it['discount_rate'], $it['taxable_amount'], $it['gst_rate'], $it['cgst'], $it['sgst'], $it['igst'], $it['cess'], $it['total']]);
                }
                $pdo->commit();
                nb_send(200, ['ok' => true, 'id' => $qid]);
            } catch (Throwable $e) {
                $pdo->rollBack();
                nb_send(400, ['error' => $e->getMessage()]);
            }
        }
        if ($method === 'DELETE') {
            $q = nb_one($pdo, "SELECT q.*, c.name customer_name FROM quotations q LEFT JOIN customers c ON c.id=q.customer_id WHERE q.id=? AND q.business_id=?", [$qid, $bid]);
            if ($q) {
                $items = nb_all($pdo, "SELECT * FROM quotation_items WHERE quotation_id=?", [$qid]);
                nb_archive_deleted_doc($pdo, $bid, 'Quotation', $q['number'], $q['customer_name'] ?? '-', nb_amount($q['grand_total']), $q['quotation_date'], ['source' => 'quotation', 'row' => $q, 'items' => $items]);
                nb_run($pdo, "DELETE FROM quotation_items WHERE quotation_id=?", [$qid]);
                nb_run($pdo, "DELETE FROM quotations WHERE id=? AND business_id=?", [$qid, $bid]);
            }
            nb_send(200, ['ok' => true, 'id' => $qid]);
        }
    }
    if ($method === 'POST' && preg_match('/^\/api\/quotations\/(\d+)\/convert$/', $path, $qcm)) {
        $q = nb_one($pdo, "SELECT * FROM quotations WHERE id=? AND business_id=?", [(int) $qcm[1], $bid]);
        if (!$q) {
            nb_send(404, ['error' => 'Quotation not found.']);
        }
        if ($q['converted_invoice_id']) {
            nb_send(400, ['error' => 'Quotation already converted.']);
        }
        $items = array_map(fn($i) => array_merge($i, ['rate' => nb_amount($i['rate'])]), nb_all($pdo, "SELECT * FROM quotation_items WHERE quotation_id=?", [$q['id']]));
        $pdo->beginTransaction();
        try {
            $inv = nb_create_invoice($pdo, $bid, ['customer_id' => $q['customer_id'], 'invoice_date' => nb_today(), 'due_date' => $q['valid_until'], 'items' => $items, 'notes' => 'Converted from ' . $q['number']]);
            nb_run($pdo, "UPDATE quotations SET status='Accepted', converted_invoice_id=? WHERE id=?", [$inv['id'], $q['id']]);
            $pdo->commit();
            nb_send(201, $inv);
        } catch (Throwable $e) {
            $pdo->rollBack();
            nb_send(400, ['error' => $e->getMessage()]);
        }
    }

    // PURCHASES
    if ($method === 'GET' && $path === '/api/purchases') {
        nb_send(200, nb_map_rows(nb_all($pdo, "SELECT p.*, s.name supplier_name FROM purchases p JOIN suppliers s ON s.id=p.supplier_id WHERE p.business_id=? ORDER BY p.id DESC", [$bid]), ['taxable_total', 'cgst_total', 'sgst_total', 'igst_total', 'cess_total', 'grand_total', 'paid_amount']));
    }
    if ($method === 'POST' && $path === '/api/purchases') {
        $b = nb_json_body();
        $pdo->beginTransaction();
        try {
            $sup = nb_one($pdo, "SELECT * FROM suppliers WHERE id=? AND business_id=?", [(int) $b['supplier_id'], $bid]);
            if (!$sup) {
                throw new Exception('Select a valid supplier.');
            }
            $calc = nb_calc_items($pdo, $bid, $b['items'] ?? [], $sup['state']);
            $t = $calc['totals'];
            $no = !empty($b['number']) ? $b['number'] : nb_next_number($pdo, $bid, 'purchase');
            $pdate = $b['purchase_date'] ?? nb_today();
            nb_run($pdo, "INSERT INTO purchases (business_id, supplier_id, number, supplier_invoice_number, purchase_date, due_date, status, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes) VALUES (?, ?, ?, ?, ?, ?, 'Unpaid', ?, ?, ?, ?, ?, ?, ?)", [$bid, $sup['id'], $no, $b['supplier_invoice_number'] ?? null, $pdate, $b['due_date'] ?? null, $t['taxable'], $t['cgst'], $t['sgst'], $t['igst'], $t['cess'], $t['grand'], $b['notes'] ?? '']);
            $pid = (int) $pdo->lastInsertId();
            foreach ($calc['rows'] as $it) {
                nb_run($pdo, "INSERT INTO purchase_items (purchase_id, product_id, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [$pid, $it['product_id'], $it['quantity'], $it['unit'], $it['rate'], $it['discount_rate'], $it['taxable_amount'], $it['gst_rate'], $it['cgst'], $it['sgst'], $it['igst'], $it['cess'], $it['total']]);
                nb_stock_move($pdo, $bid, $it['product_id'], (float) $it['quantity'], 'Purchase', 'purchase', $pid, $pdate, $no);
            }
            nb_ledger_add($pdo, $bid, 'supplier', (int) $sup['id'], $pdate, 'Purchase Bill', $no, 0, $t['grand']);
            $pdo->commit();
            nb_send(201, ['id' => $pid, 'number' => $no, 'grand_total' => nb_amount($t['grand'])]);
        } catch (Throwable $e) {
            $pdo->rollBack();
            nb_send(400, ['error' => $e->getMessage()]);
        }
    }
    if ($method === 'DELETE' && preg_match('/^\/api\/purchases\/(\d+)$/', $path, $pm)) {
        $pid = (int) $pm[1];
        $p = nb_one($pdo, "SELECT p.*, s.name supplier_name FROM purchases p LEFT JOIN suppliers s ON s.id=p.supplier_id WHERE p.id=? AND p.business_id=?", [$pid, $bid]);
        if ($p) {
            $items = nb_all($pdo, "SELECT * FROM purchase_items WHERE purchase_id=?", [$pid]);
            foreach ($items as $it) {
                nb_stock_move($pdo, $bid, (int) $it['product_id'], -(float) $it['quantity'], 'Purchase Deleted', 'purchase', $pid, nb_today(), $p['number']);
            }
            nb_archive_deleted_doc($pdo, $bid, 'Purchase', $p['number'], $p['supplier_name'] ?? '-', nb_amount($p['grand_total']), $p['purchase_date'], ['source' => 'purchase', 'row' => $p, 'items' => $items]);
            nb_run($pdo, "DELETE FROM purchase_items WHERE purchase_id=?", [$pid]);
            nb_run($pdo, "DELETE FROM purchases WHERE id=? AND business_id=?", [$pid, $bid]);
        }
        nb_send(200, ['ok' => true, 'id' => $pid]);
    }

    // PAYMENTS
    if ($method === 'GET' && $path === '/api/payments') {
        $sql = "SELECT p.*, IF(p.party_type='customer', c.name, s.name) party_name, p.payment_mode `mode` FROM payments p LEFT JOIN customers c ON c.id=p.party_id AND p.party_type='customer' LEFT JOIN suppliers s ON s.id=p.party_id AND p.party_type='supplier' WHERE p.business_id=?";
        $params = [$bid];
        if (!empty($qs['party_type'])) {
            $sql .= " AND p.party_type=?";
            $params[] = $qs['party_type'];
        }
        nb_send(200, nb_map_rows(nb_all($pdo, $sql . " ORDER BY p.id DESC", $params), ['amount']));
    }
    if ($method === 'POST' && $path === '/api/payments') {
        $b = nb_json_body();
        $pt = (string) ($b['party_type'] ?? '');
        if (!in_array($pt, ['customer', 'supplier'], true)) {
            nb_send(400, ['error' => 'Invalid party_type.']);
        }
        $amt = nb_money($b['amount'] ?? 0);
        if ($amt <= 0) {
            nb_send(400, ['error' => 'Amount must be positive.']);
        }
        $pdo->beginTransaction();
        try {
            $docId = !empty($b['document_id']) ? (int) $b['document_id'] : null;
            $mode = (string) ($b['payment_mode'] ?? $b['mode'] ?? 'UPI');
            $pdate = (string) ($b['payment_date'] ?? nb_today());
            if ($pt === 'customer' && $docId) {
                $inv = nb_one($pdo, "SELECT grand_total, paid_amount FROM invoices WHERE id=? AND business_id=?", [$docId, $bid]);
                if ($inv) {
                    $paid = min((int) $inv['grand_total'], (int) $inv['paid_amount'] + $amt);
                    nb_run($pdo, "UPDATE invoices SET paid_amount=?, status=? WHERE id=?", [$paid, $paid >= (int) $inv['grand_total'] ? 'Paid' : 'Partial', $docId]);
                }
            } elseif ($pt === 'supplier' && $docId) {
                $pur = nb_one($pdo, "SELECT grand_total, paid_amount FROM purchases WHERE id=? AND business_id=?", [$docId, $bid]);
                if ($pur) {
                    $paid = min((int) $pur['grand_total'], (int) $pur['paid_amount'] + $amt);
                    nb_run($pdo, "UPDATE purchases SET paid_amount=?, status=? WHERE id=?", [$paid, $paid >= (int) $pur['grand_total'] ? 'Paid' : 'Partial', $docId]);
                }
            }
            nb_run($pdo, "INSERT INTO payments (business_id, party_type, party_id, document_type, document_id, amount, payment_date, payment_mode, reference, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [$bid, $pt, (int) $b['party_id'], $docId ? ($pt === 'customer' ? 'invoice' : 'purchase') : null, $docId, $amt, $pdate, $mode, $b['reference'] ?? null, $b['notes'] ?? null]);
            $id = (int) $pdo->lastInsertId();
            nb_ledger_add($pdo, $bid, $pt, (int) $b['party_id'], $pdate, $pt === 'customer' ? 'Payment Receipt' : 'Payment Made', (string) ($b['reference'] ?? "PAY-{$id}"), $pt === 'supplier' ? $amt : 0, $pt === 'customer' ? $amt : 0);
            $pdo->commit();
            nb_send(201, ['id' => $id, 'payment_mode' => $mode, 'mode' => $mode]);
        } catch (Throwable $e) {
            $pdo->rollBack();
            nb_send(400, ['error' => $e->getMessage()]);
        }
    }

    // EXPENSES
    if ($method === 'GET' && $path === '/api/expenses') {
        nb_send(200, nb_map_rows(nb_all($pdo, "SELECT * FROM expenses WHERE business_id=? ORDER BY id DESC", [$bid]), ['amount', 'gst_amount']));
    }
    if ($method === 'POST' && $path === '/api/expenses') {
        $b = nb_json_body();
        $no = nb_next_number($pdo, $bid, 'expense');
        nb_run($pdo, "INSERT INTO expenses (business_id, expense_number, category, expense_type, name, supplier_id, vendor, amount, gst_amount, payment_mode, expense_date, reference, status, notes, tag) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [
            $bid, $no, $b['category'] ?? 'General', $b['expense_type'] ?? 'Indirect', $b['name'] ?? 'Expense', $b['supplier_id'] ?: null,
            $b['vendor'] ?? null, nb_money($b['amount'] ?? 0), nb_money($b['gst_amount'] ?? 0), $b['payment_mode'] ?? 'Cash',
            $b['expense_date'] ?? nb_today(), $b['reference'] ?? null, $b['status'] ?? 'Paid', $b['notes'] ?? null, $b['tag'] ?? null
        ]);
        nb_send(201, ['id' => (int) $pdo->lastInsertId(), 'expense_number' => $no]);
    }
    if ($method === 'DELETE' && preg_match('/^\/api\/expenses\/(\d+)$/', $path, $em)) {
        $eid = (int) $em[1];
        $row = nb_one($pdo, "SELECT * FROM expenses WHERE id=? AND business_id=?", [$eid, $bid]);
        if ($row) {
            nb_archive_deleted_doc($pdo, $bid, 'Expense', $row['expense_number'] ?? $row['name'], $row['vendor'] ?? '-', nb_amount($row['amount']), $row['expense_date'], ['source' => 'expense', 'row' => $row]);
            nb_run($pdo, "DELETE FROM expenses WHERE id=? AND business_id=?", [$eid, $bid]);
        }
        nb_send(200, ['ok' => true]);
    }

    // MODULE RECORDS
    if ($method === 'GET' && $path === '/api/module-records') {
        $rows = nb_map_rows(nb_all($pdo, "SELECT * FROM module_records WHERE business_id=? AND module_key=? ORDER BY id DESC", [$bid, $qs['module'] ?? '']), ['amount']);
        foreach ($rows as &$r) {
            $r['data'] = !empty($r['data']) ? (json_decode($r['data'], true) ?: []) : [];
        }
        nb_send(200, $rows);
    }
    if ($method === 'POST' && $path === '/api/module-records') {
        $b = nb_json_body();
        nb_run($pdo, "INSERT INTO module_records (business_id, module_key, title, status, amount, record_date, notes, data) VALUES (?, ?, ?, ?, ?, ?, ?, ?)", [
            $bid, $b['module_key'], $b['title'], $b['status'] ?? 'Active', nb_money($b['amount'] ?? 0),
            $b['record_date'] ?? nb_today(), $b['notes'] ?? null, json_encode($b['data'] ?? ['party_name' => $b['party_name'] ?? '', 'doc_number' => $b['doc_number'] ?? ''])
        ]);
        nb_send(201, ['id' => (int) $pdo->lastInsertId()]);
    }
    if (preg_match('/^\/api\/module-records\/(\d+)$/', $path, $mrm)) {
        $id = (int) $mrm[1];
        if ($method === 'PUT') {
            $b = nb_json_body();
            nb_run($pdo, "UPDATE module_records SET title=?, status=?, amount=?, record_date=?, notes=? WHERE id=? AND business_id=?", [$b['title'], $b['status'] ?? 'Active', nb_money($b['amount'] ?? 0), $b['record_date'] ?? nb_today(), $b['notes'] ?? '', $id, $bid]);
            nb_send(200, ['ok' => true]);
        }
        if ($method === 'DELETE') {
            $rec = nb_one($pdo, "SELECT * FROM module_records WHERE id=? AND business_id=?", [$id, $bid]);
            if ($rec) {
                nb_archive_deleted_doc($pdo, $bid, ucwords(str_replace('-', ' ', $rec['module_key'])), $rec['title'], '-', nb_amount($rec['amount']), $rec['record_date'], ['source' => 'module_record', 'row' => $rec]);
                nb_run($pdo, "DELETE FROM module_records WHERE id=? AND business_id=?", [$id, $bid]);
            }
            nb_send(200, ['ok' => true]);
        }
    }

    // SALES ORDERS & PURCHASE ORDERS & TDS & VENDOR REFUNDS
    if ($method === 'GET' && $path === '/api/sales-orders') {
        nb_send(200, nb_map_rows(nb_all($pdo, "SELECT so.*, c.name customer_name FROM sales_orders so JOIN customers c ON c.id=so.customer_id WHERE so.business_id=? ORDER BY so.id DESC", [$bid]), ['grand_total', 'taxable_total']));
    }
    if ($method === 'POST' && $path === '/api/sales-orders') {
        $b = nb_json_body();
        $c = nb_one($pdo, "SELECT * FROM customers WHERE id=? AND business_id=?", [(int) $b['customer_id'], $bid]);
        $calc = nb_calc_items($pdo, $bid, $b['items'] ?? [], $c['state'] ?? null);
        $t = $calc['totals'];
        $no = nb_next_number($pdo, $bid, 'sales_order');
        nb_run($pdo, "INSERT INTO sales_orders (business_id, customer_id, number, order_date, due_date, status, subtotal, discount_total, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes) VALUES (?, ?, ?, ?, ?, 'Open', ?, ?, ?, ?, ?, ?, ?, ?, ?)", [$bid, $c['id'], $no, $b['order_date'] ?? nb_today(), $b['due_date'] ?? null, $t['subtotal'], $t['discount'], $t['taxable'], $t['cgst'], $t['sgst'], $t['igst'], $t['cess'], $t['grand'], $b['notes'] ?? '']);
        $id = (int) $pdo->lastInsertId();
        foreach ($calc['rows'] as $it) {
            nb_run($pdo, "INSERT INTO sales_order_items (sales_order_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [$id, $it['product_id'], $it['description'], $it['hsn_sac'], $it['quantity'], $it['unit'], $it['rate'], $it['discount_rate'], $it['taxable_amount'], $it['gst_rate'], $it['cgst'], $it['sgst'], $it['igst'], $it['cess'], $it['total']]);
        }
        nb_send(201, ['id' => $id, 'number' => $no]);
    }
    if ($method === 'POST' && preg_match('/^\/api\/sales-orders\/(\d+)\/convert$/', $path, $som)) {
        $so = nb_one($pdo, "SELECT * FROM sales_orders WHERE id=? AND business_id=?", [(int) $som[1], $bid]);
        $items = array_map(fn($i) => array_merge($i, ['rate' => nb_amount($i['rate'])]), nb_all($pdo, "SELECT * FROM sales_order_items WHERE sales_order_id=?", [$so['id']]));
        $pdo->beginTransaction();
        $inv = nb_create_invoice($pdo, $bid, ['customer_id' => $so['customer_id'], 'invoice_date' => nb_today(), 'due_date' => $so['due_date'], 'items' => $items, 'notes' => 'Converted from ' . $so['number']]);
        nb_run($pdo, "UPDATE sales_orders SET status='Converted', converted_invoice_id=? WHERE id=?", [$inv['id'], $so['id']]);
        $pdo->commit();
        nb_send(201, $inv);
    }
    if (preg_match('/^\/api\/sales-orders\/(\d+)$/', $path, $som2)) {
        $soId = (int) $som2[1];
        if ($method === 'GET') {
            $so = nb_one($pdo, "SELECT so.*, c.name customer_name, c.gstin customer_gstin, c.phone customer_phone, c.state customer_state FROM sales_orders so JOIN customers c ON c.id=so.customer_id WHERE so.id=? AND so.business_id=?", [$soId, $bid]);
            if (!$so) {
                nb_send(404, ['error' => 'Sales order not found']);
            }
            $so = nb_map_money($so, ['subtotal', 'discount_total', 'taxable_total', 'cgst_total', 'sgst_total', 'igst_total', 'cess_total', 'grand_total']);
            $so['items'] = nb_map_rows(nb_all($pdo, "SELECT soi.*, p.name product_name FROM sales_order_items soi JOIN products p ON p.id=soi.product_id WHERE soi.sales_order_id=?", [$soId]), ['rate', 'taxable_amount', 'cgst', 'sgst', 'igst', 'cess', 'total']);
            nb_send(200, $so);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            $so = nb_one($pdo, "SELECT * FROM sales_orders WHERE id=? AND business_id=?", [$soId, $bid]);
            if (!$so) {
                nb_send(404, ['error' => 'Sales order not found']);
            }
            $c = nb_one($pdo, "SELECT * FROM customers WHERE id=? AND business_id=?", [(int) ($b['customer_id'] ?? $so['customer_id']), $bid]);
            $calc = nb_calc_items($pdo, $bid, $b['items'] ?? [], $c['state'] ?? null);
            $t = $calc['totals'];
            nb_run($pdo, "UPDATE sales_orders SET customer_id=?, order_date=?, due_date=?, status=?, subtotal=?, discount_total=?, taxable_total=?, cgst_total=?, sgst_total=?, igst_total=?, cess_total=?, grand_total=?, notes=? WHERE id=? AND business_id=?", [$c['id'], $b['order_date'] ?? $so['order_date'], $b['due_date'] ?? $so['due_date'], $b['status'] ?? $so['status'], $t['subtotal'], $t['discount'], $t['taxable'], $t['cgst'], $t['sgst'], $t['igst'], $t['cess'], $t['grand'], $b['notes'] ?? $so['notes'], $soId, $bid]);
            nb_run($pdo, "DELETE FROM sales_order_items WHERE sales_order_id=?", [$soId]);
            foreach ($calc['rows'] as $it) {
                nb_run($pdo, "INSERT INTO sales_order_items (sales_order_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [$soId, $it['product_id'], $it['description'], $it['hsn_sac'], $it['quantity'], $it['unit'], $it['rate'], $it['discount_rate'], $it['taxable_amount'], $it['gst_rate'], $it['cgst'], $it['sgst'], $it['igst'], $it['cess'], $it['total']]);
            }
            nb_send(200, ['ok' => true, 'id' => $soId]);
        }
        if ($method === 'DELETE') {
            nb_run($pdo, "DELETE FROM sales_orders WHERE id=? AND business_id=?", [$soId, $bid]);
            nb_send(200, ['ok' => true]);
        }
    }

    if ($method === 'GET' && $path === '/api/purchase-orders') {
        nb_send(200, nb_map_rows(nb_all($pdo, "SELECT po.*, s.name supplier_name FROM purchase_orders po JOIN suppliers s ON s.id=po.supplier_id WHERE po.business_id=? ORDER BY po.id DESC", [$bid]), ['grand_total', 'taxable_total']));
    }
    if ($method === 'POST' && $path === '/api/purchase-orders') {
        $b = nb_json_body();
        $s = nb_one($pdo, "SELECT * FROM suppliers WHERE id=? AND business_id=?", [(int) $b['supplier_id'], $bid]);
        $calc = nb_calc_items($pdo, $bid, $b['items'] ?? [], $s['state'] ?? null);
        $t = $calc['totals'];
        $no = nb_next_number($pdo, $bid, 'purchase_order');
        nb_run($pdo, "INSERT INTO purchase_orders (business_id, supplier_id, number, order_date, due_date, status, subtotal, discount_total, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes) VALUES (?, ?, ?, ?, ?, 'Open', ?, ?, ?, ?, ?, ?, ?, ?, ?)", [$bid, $s['id'], $no, $b['order_date'] ?? nb_today(), $b['due_date'] ?? null, $t['subtotal'], $t['discount'], $t['taxable'], $t['cgst'], $t['sgst'], $t['igst'], $t['cess'], $t['grand'], $b['notes'] ?? '']);
        $id = (int) $pdo->lastInsertId();
        foreach ($calc['rows'] as $it) {
            nb_run($pdo, "INSERT INTO purchase_order_items (purchase_order_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [$id, $it['product_id'], $it['description'], $it['hsn_sac'], $it['quantity'], $it['unit'], $it['rate'], $it['discount_rate'], $it['taxable_amount'], $it['gst_rate'], $it['cgst'], $it['sgst'], $it['igst'], $it['cess'], $it['total']]);
        }
        nb_send(201, ['id' => $id, 'number' => $no]);
    }
    if ($method === 'POST' && preg_match('/^\/api\/purchase-orders\/(\d+)\/convert$/', $path, $pocm)) {
        $poId = (int) $pocm[1];
        $po = nb_one($pdo, "SELECT * FROM purchase_orders WHERE id=? AND business_id=?", [$poId, $bid]);
        if (!$po) {
            nb_send(404, ['error' => 'Purchase order not found']);
        }
        $sup = nb_one($pdo, "SELECT * FROM suppliers WHERE id=? AND business_id=?", [(int) $po['supplier_id'], $bid]);
        $rawItems = nb_all($pdo, "SELECT * FROM purchase_order_items WHERE purchase_order_id=?", [$poId]);
        $items = array_map(fn($i) => array_merge($i, ['rate' => nb_amount($i['rate'])]), $rawItems);
        $pdo->beginTransaction();
        try {
            $calc = nb_calc_items($pdo, $bid, $items, $sup['state'] ?? null);
            $t = $calc['totals'];
            $no = nb_next_number($pdo, $bid, 'purchase');
            $pdate = nb_today();
            nb_run($pdo, "INSERT INTO purchases (business_id, supplier_id, number, supplier_invoice_number, purchase_date, due_date, status, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes) VALUES (?, ?, ?, ?, ?, ?, 'Unpaid', ?, ?, ?, ?, ?, ?, ?)", [$bid, $sup['id'], $no, $po['number'], $pdate, $po['due_date'] ?? null, $t['taxable'], $t['cgst'], $t['sgst'], $t['igst'], $t['cess'], $t['grand'], 'Converted from ' . $po['number']]);
            $pid = (int) $pdo->lastInsertId();
            foreach ($calc['rows'] as $it) {
                nb_run($pdo, "INSERT INTO purchase_items (purchase_id, product_id, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [$pid, $it['product_id'], $it['quantity'], $it['unit'], $it['rate'], $it['discount_rate'], $it['taxable_amount'], $it['gst_rate'], $it['cgst'], $it['sgst'], $it['igst'], $it['cess'], $it['total']]);
                nb_stock_move($pdo, $bid, $it['product_id'], (float) $it['quantity'], 'Purchase from PO', 'purchase', $pid, $pdate, $no);
            }
            nb_ledger_add($pdo, $bid, 'supplier', (int) $sup['id'], $pdate, 'Purchase Bill', $no, 0, $t['grand']);
            nb_run($pdo, "UPDATE purchase_orders SET status='Converted', converted_purchase_id=? WHERE id=?", [$pid, $poId]);
            $pdo->commit();
            nb_send(201, ['id' => $pid, 'number' => $no]);
        } catch (Throwable $e) {
            $pdo->rollBack();
            nb_send(400, ['error' => $e->getMessage()]);
        }
    }
    if (preg_match('/^\/api\/purchase-orders\/(\d+)$/', $path, $pom)) {
        $poId = (int) $pom[1];
        if ($method === 'GET') {
            $po = nb_one($pdo, "SELECT po.*, s.name supplier_name, s.gstin supplier_gstin, s.phone supplier_phone, s.state supplier_state FROM purchase_orders po JOIN suppliers s ON s.id=po.supplier_id WHERE po.id=? AND po.business_id=?", [$poId, $bid]);
            if (!$po) {
                nb_send(404, ['error' => 'Purchase order not found']);
            }
            $po = nb_map_money($po, ['subtotal', 'discount_total', 'taxable_total', 'cgst_total', 'sgst_total', 'igst_total', 'cess_total', 'grand_total']);
            $po['items'] = nb_map_rows(nb_all($pdo, "SELECT poi.*, p.name product_name FROM purchase_order_items poi JOIN products p ON p.id=poi.product_id WHERE poi.purchase_order_id=?", [$poId]), ['rate', 'taxable_amount', 'cgst', 'sgst', 'igst', 'cess', 'total']);
            nb_send(200, $po);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            $po = nb_one($pdo, "SELECT * FROM purchase_orders WHERE id=? AND business_id=?", [$poId, $bid]);
            if (!$po) {
                nb_send(404, ['error' => 'Purchase order not found']);
            }
            $s = nb_one($pdo, "SELECT * FROM suppliers WHERE id=? AND business_id=?", [(int) ($b['supplier_id'] ?? $po['supplier_id']), $bid]);
            $calc = nb_calc_items($pdo, $bid, $b['items'] ?? [], $s['state'] ?? null);
            $t = $calc['totals'];
            nb_run($pdo, "UPDATE purchase_orders SET supplier_id=?, order_date=?, due_date=?, status=?, subtotal=?, discount_total=?, taxable_total=?, cgst_total=?, sgst_total=?, igst_total=?, cess_total=?, grand_total=?, notes=? WHERE id=? AND business_id=?", [$s['id'], $b['order_date'] ?? $po['order_date'], $b['due_date'] ?? $po['due_date'], $b['status'] ?? $po['status'], $t['subtotal'], $t['discount'], $t['taxable'], $t['cgst'], $t['sgst'], $t['igst'], $t['cess'], $t['grand'], $b['notes'] ?? $po['notes'], $poId, $bid]);
            nb_run($pdo, "DELETE FROM purchase_order_items WHERE purchase_order_id=?", [$poId]);
            foreach ($calc['rows'] as $it) {
                nb_run($pdo, "INSERT INTO purchase_order_items (purchase_order_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [$poId, $it['product_id'], $it['description'], $it['hsn_sac'], $it['quantity'], $it['unit'], $it['rate'], $it['discount_rate'], $it['taxable_amount'], $it['gst_rate'], $it['cgst'], $it['sgst'], $it['igst'], $it['cess'], $it['total']]);
            }
            nb_send(200, ['ok' => true, 'id' => $poId]);
        }
        if ($method === 'DELETE') {
            nb_run($pdo, "DELETE FROM purchase_orders WHERE id=? AND business_id=?", [$poId, $bid]);
            nb_send(200, ['ok' => true]);
        }
    }

    if ($method === 'GET' && $path === '/api/vendor-refund-vouchers') {
        nb_send(200, nb_map_rows(nb_all($pdo, "SELECT * FROM vendor_refund_vouchers WHERE business_id=? ORDER BY id DESC", [$bid]), ['amount']));
    }
    if ($method === 'POST' && $path === '/api/vendor-refund-vouchers') {
        $b = nb_json_body();
        $no = nb_next_number($pdo, $bid, 'vendor_refund');
        nb_run($pdo, "INSERT INTO vendor_refund_vouchers (business_id, voucher_number, refund_date, supplier_id, supplier_name, payment_mode, amount, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?)", [$bid, $no, $b['refund_date'] ?? nb_today(), $b['supplier_id'] ?: null, $b['supplier_name'] ?? 'Vendor', $b['payment_mode'] ?? 'Bank Transfer', nb_money($b['amount'] ?? 0), $b['notes'] ?? '']);
        nb_send(201, ['id' => (int) $pdo->lastInsertId(), 'voucher_number' => $no]);
    }
    if ($method === 'DELETE' && preg_match('/^\/api\/vendor-refund-vouchers\/(\d+)$/', $path, $vrm)) {
        nb_run($pdo, "DELETE FROM vendor_refund_vouchers WHERE id=? AND business_id=?", [(int) $vrm[1], $bid]);
        nb_send(200, ['ok' => true]);
    }
    if ($method === 'GET' && $path === '/api/tds-vouchers') {
        nb_send(200, nb_map_rows(nb_all($pdo, "SELECT * FROM tds_vouchers WHERE business_id=? ORDER BY id DESC", [$bid]), ['gross_amount', 'tds_amount']));
    }
    if ($method === 'POST' && $path === '/api/tds-vouchers') {
        $b = nb_json_body();
        $no = nb_next_number($pdo, $bid, 'tds_voucher');
        $gross = (float) ($b['gross_amount'] ?? 0);
        $rate = (float) ($b['tds_rate'] ?? 2);
        $tdsAmt = array_key_exists('tds_amount', $b) && $b['tds_amount'] !== '' ? (float) $b['tds_amount'] : ($gross * $rate / 100);
        nb_run($pdo, "INSERT INTO tds_vouchers (business_id, voucher_number, voucher_date, party_id, party_name, pan, section, invoice_number, gross_amount, tds_rate, tds_amount, certificate_no, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [
            $bid, $no, $b['voucher_date'] ?? nb_today(), !empty($b['party_id']) ? (int) $b['party_id'] : null,
            trim((string) ($b['party_name'] ?? 'Party')), $b['pan'] ?? null, $b['section'] ?? '194C',
            $b['invoice_number'] ?? null, nb_money($gross), $rate, nb_money($tdsAmt), $b['certificate_no'] ?? null, $b['notes'] ?? ''
        ]);
        nb_send(201, ['id' => (int) $pdo->lastInsertId(), 'voucher_number' => $no]);
    }
    if ($method === 'DELETE' && preg_match('/^\/api\/tds-vouchers\/(\d+)$/', $path, $tdsm)) {
        nb_run($pdo, "DELETE FROM tds_vouchers WHERE id=? AND business_id=?", [(int) $tdsm[1], $bid]);
        nb_send(200, ['ok' => true]);
    }

    return false;
}
