<?php
/**
 * Inventory, Ledger, Banking, Accounting, Staff, GST Filing, Merge & Settings Routes
 */

function handle_finance_and_settings_routes(PDO $pdo, string $method, string $path, array $qs, array $ctx): bool {
    $bid = (int) $ctx['bid'];

    if ($method === 'GET' && $path === '/api/inventory') {
        $rows = nb_all($pdo, "SELECT it.*, p.name product_name FROM inventory_transactions it JOIN products p ON p.id=it.product_id WHERE it.business_id=? ORDER BY it.id DESC LIMIT 200", [$bid]);
        nb_send(200, $rows);
    }
    if ($method === 'POST' && $path === '/api/inventory/adjust') {
        $b = nb_json_body();
        nb_stock_move($pdo, $bid, (int) $b['product_id'], (float) $b['quantity_change'], 'Adjustment', 'manual', 0, nb_today(), (string) ($b['notes'] ?? 'Stock adjustment'));
        nb_send(200, ['ok' => true]);
    }

    if ($method === 'GET' && $path === '/api/ledger') {
        $sql = "SELECT * FROM ledger_entries WHERE business_id=?";
        $params = [$bid];
        if (!empty($qs['party_type'])) {
            $sql .= " AND party_type=?";
            $params[] = $qs['party_type'];
        }
        if (!empty($qs['party_id'])) {
            $sql .= " AND party_id=?";
            $params[] = (int) $qs['party_id'];
        }
        nb_send(200, nb_map_rows(nb_all($pdo, $sql . " ORDER BY entry_date DESC, id DESC", $params), ['debit', 'credit', 'balance']));
    }
    if ($method === 'GET' && $path === '/api/ledger/summary') {
        $custs = nb_all($pdo, "SELECT id, name, 'customer' party_type, opening_balance FROM customers WHERE business_id=? AND active=1", [$bid]);
        $sups = nb_all($pdo, "SELECT id, name, 'supplier' party_type, opening_balance FROM suppliers WHERE business_id=? AND active=1", [$bid]);
        nb_send(200, array_merge($custs, $sups));
    }

    // BANKING
    if ($method === 'GET' && $path === '/api/banking') {
        $accounts = nb_map_rows(nb_all($pdo, "SELECT * FROM bank_accounts WHERE business_id=? AND active=1 ORDER BY account_type DESC, id ASC", [$bid]), ['opening_balance', 'current_balance']);
        $txns = nb_map_rows(nb_all($pdo, "SELECT bt.*, ba.account_name, ba.account_type FROM bank_transactions bt JOIN bank_accounts ba ON ba.id=bt.account_id WHERE bt.business_id=? ORDER BY bt.txn_date DESC, bt.id DESC LIMIT 200", [$bid]), ['amount']);
        $cashInHand = array_sum(array_map(fn($a) => $a['account_type'] === 'Cash' ? (float) $a['current_balance'] : 0, $accounts));
        $bankBalance = array_sum(array_map(fn($a) => $a['account_type'] === 'Bank' ? (float) $a['current_balance'] : 0, $accounts));
        nb_send(200, [
            'summary' => ['cashInHand' => round($cashInHand, 2), 'bankBalance' => round($bankBalance, 2), 'uncategorizedCount' => 0],
            'accounts' => $accounts,
            'transactions' => $txns,
            'points' => []
        ]);
    }
    if ($method === 'POST' && $path === '/api/banking/accounts') {
        $b = nb_json_body();
        $open = nb_money($b['opening_balance'] ?? 0);
        nb_run($pdo, "INSERT INTO bank_accounts (business_id, account_type, account_name, bank_name, account_number, ifsc, upi_id, opening_balance, current_balance) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)", [
            $bid, $b['account_type'] ?? 'Bank', $b['account_name'], $b['bank_name'] ?? null, $b['account_number'] ?? null, $b['ifsc'] ?? null, $b['upi_id'] ?? null, $open, $open
        ]);
        nb_send(201, ['id' => (int) $pdo->lastInsertId()]);
    }
    if ($method === 'POST' && $path === '/api/banking/transactions') {
        $b = nb_json_body();
        $aid = (int) $b['account_id'];
        $rawType = (string) ($b['txn_type'] ?? 'Credit');
        $type = in_array($rawType, ['Deposit', 'Credit'], true) ? 'Credit' : 'Debit';
        $amt = nb_money($b['amount'] ?? 0);
        $delta = $type === 'Credit' ? $amt : -$amt;
        nb_run($pdo, "INSERT INTO bank_transactions (business_id, account_id, txn_date, txn_type, amount, category, description, reference) VALUES (?, ?, ?, ?, ?, ?, ?, ?)", [
            $bid, $aid, $b['txn_date'] ?? nb_today(), $type, $amt, $b['category'] ?? null, $b['description'] ?? null, $b['reference'] ?? null
        ]);
        nb_run($pdo, "UPDATE bank_accounts SET current_balance = current_balance + ? WHERE id=? AND business_id=?", [$delta, $aid, $bid]);
        nb_send(201, ['id' => (int) $pdo->lastInsertId()]);
    }

    // ACCOUNTING & DIGITAL SIGNATURE
    if ($method === 'GET' && $path === '/api/chart-of-accounts') {
        nb_send(200, nb_all($pdo, "SELECT * FROM chart_of_accounts WHERE business_id=? ORDER BY id ASC", [$bid]));
    }
    if ($method === 'POST' && $path === '/api/chart-of-accounts') {
        $b = nb_json_body();
        nb_run($pdo, "INSERT INTO chart_of_accounts (business_id, account_name, account_type, account_group, balance, is_default) VALUES (?, ?, ?, ?, ?, 0)", [$bid, $b['account_name'], $b['account_type'], $b['account_group'] ?? 'General', (float) ($b['balance'] ?? 0)]);
        nb_send(201, ['id' => (int) $pdo->lastInsertId()]);
    }
    if ($method === 'GET' && $path === '/api/journal-entries') {
        nb_send(200, nb_all($pdo, "SELECT * FROM journal_entries WHERE business_id=? ORDER BY id DESC", [$bid]));
    }
    if ($method === 'POST' && $path === '/api/journal-entries') {
        $b = nb_json_body();
        $no = nb_next_number($pdo, $bid, 'journal_entry');
        nb_run($pdo, "INSERT INTO journal_entries (business_id, journal_no, entry_date, entry_name, debit_account_id, credit_account_id, amount, narration) VALUES (?, ?, ?, ?, ?, ?, ?, ?)", [$bid, $no, $b['entry_date'] ?? nb_today(), $b['entry_name'] ?? 'Journal', $b['debit_account_id'] ?: null, $b['credit_account_id'] ?: null, (float) ($b['amount'] ?? 0), $b['narration'] ?? '']);
        nb_send(201, ['id' => (int) $pdo->lastInsertId(), 'journal_no' => $no]);
    }
    if ($method === 'GET' && $path === '/api/accounting-reports') {
        nb_send(200, nb_all($pdo, "SELECT * FROM accounting_reports WHERE business_id=? ORDER BY id DESC", [$bid]));
    }
    if ($method === 'POST' && $path === '/api/accounting-reports') {
        $b = nb_json_body();
        $ref = trim((string) ($b['reference_no'] ?? ('RPT-' . rand(100000, 999999))));
        $dateRange = trim((string) ($b['date_range'] ?? (nb_today() . ' to ' . nb_today())));
        $reportName = trim((string) ($b['report_name'] ?? 'Balance Sheet & P&L Snapshot'));
        $createdOn = trim((string) ($b['created_on'] ?? nb_today()));
        $data = isset($b['data']) ? (is_string($b['data']) ? $b['data'] : json_encode($b['data'])) : null;
        nb_run($pdo, "INSERT INTO accounting_reports (business_id, reference_no, date_range, report_name, created_on, status, data) VALUES (?, ?, ?, ?, ?, ?, ?)", [$bid, $ref, $dateRange, $reportName, $createdOn, $b['status'] ?? 'Generated', $data]);
        nb_send(201, ['id' => (int) $pdo->lastInsertId(), 'reference_no' => $ref]);
    }
    if ($method === 'DELETE' && preg_match('/^\/api\/accounting-reports\/(\d+)$/', $path, $arm)) {
        nb_run($pdo, "DELETE FROM accounting_reports WHERE id=? AND business_id=?", [(int) $arm[1], $bid]);
        nb_send(200, ['ok' => true]);
    }
    if ($method === 'GET' && $path === '/api/digital-signature/profile') {
        nb_send(200, nb_one($pdo, "SELECT * FROM digital_signature_profiles WHERE business_id=?", [$bid]) ?: ['dsc_configured' => false]);
    }
    if ($method === 'POST' && $path === '/api/digital-signature/profile') {
        $b = nb_json_body();
        nb_run($pdo, "INSERT INTO digital_signature_profiles (business_id, signer_name, designation, id_type, masked_id) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE signer_name=VALUES(signer_name), designation=VALUES(designation), id_type=VALUES(id_type), masked_id=VALUES(masked_id)", [$bid, $b['signer_name'], $b['designation'] ?? null, $b['id_type'] ?? 'Aadhaar eSign', $b['masked_id'] ?? 'XXXX']);
        nb_send(200, ['ok' => true]);
    }

    // STAFF
    if ($method === 'GET' && $path === '/api/staff') {
        $rows = nb_all($pdo, "SELECT * FROM staff_members WHERE business_id=? ORDER BY id DESC", [$bid]);
        nb_send(200, ['seatLimit' => max(1, count($rows)), 'activeCount' => count($rows), 'rows' => $rows]);
    }
    if ($method === 'POST' && $path === '/api/staff') {
        $b = nb_json_body();
        $pdo->beginTransaction();
        try {
            $name = trim((string) ($b['name'] ?? ''));
            $mobile = trim((string) ($b['mobile'] ?? ''));
            $email = trim((string) ($b['email'] ?? '')) ?: null;
            $role = (string) ($b['role'] ?? 'Staff');
            nb_run($pdo, "INSERT INTO staff_members (business_id, name, mobile, email, role, role_description, active) VALUES (?, ?, ?, ?, ?, ?, 1)", [$bid, $name, $mobile, $email, $role, $b['role_description'] ?? '']);
            $id = (int) $pdo->lastInsertId();
            if (!empty($b['password']) && strlen((string) $b['password']) >= 6) {
                nb_run($pdo, "INSERT INTO users (business_id, name, email, mobile, password_hash, role, staff_id, active) VALUES (?, ?, ?, ?, ?, ?, ?, 1)", [$bid, $name, $email, $mobile, nb_hash_password((string) $b['password']), $role, $id]);
            }
            $pdo->commit();
            nb_send(201, ['id' => $id]);
        } catch (Throwable $e) {
            $pdo->rollBack();
            nb_send(400, ['error' => $e->getMessage()]);
        }
    }
    if (preg_match('/^\/api\/staff\/(\d+)$/', $path, $sm)) {
        $sid = (int) $sm[1];
        if ($method === 'PUT') {
            $b = nb_json_body();
            $existing = nb_one($pdo, "SELECT * FROM staff_members WHERE id=? AND business_id=?", [$sid, $bid]);
            if (!$existing) {
                nb_send(404, ['error' => 'Staff member not found.']);
            }
            $pdo->beginTransaction();
            try {
                $name = trim((string) ($b['name'] ?? $existing['name']));
                $mobile = trim((string) ($b['mobile'] ?? $existing['mobile']));
                $email = array_key_exists('email', $b) ? (trim((string) $b['email']) ?: null) : $existing['email'];
                $role = (string) ($b['role'] ?? $existing['role']);
                $desc = (string) ($b['role_description'] ?? $existing['role_description']);
                $active = array_key_exists('active', $b) ? (!empty($b['active']) ? 1 : 0) : (int) $existing['active'];
                nb_run($pdo, "UPDATE staff_members SET name=?, mobile=?, email=?, role=?, role_description=?, active=? WHERE id=? AND business_id=?", [$name, $mobile, $email, $role, $desc, $active, $sid, $bid]);
                $u = nb_one($pdo, "SELECT id FROM users WHERE staff_id=?", [$sid]);
                if ($u) {
                    nb_run($pdo, "UPDATE users SET name=?, email=?, mobile=?, role=?, active=? WHERE staff_id=?", [$name, $email, $mobile, $role, $active, $sid]);
                    if (!empty($b['password']) && strlen((string) $b['password']) >= 6) {
                        nb_run($pdo, "UPDATE users SET password_hash=? WHERE staff_id=?", [nb_hash_password((string) $b['password']), $sid]);
                    }
                } elseif (!empty($b['password']) && strlen((string) $b['password']) >= 6) {
                    nb_run($pdo, "INSERT INTO users (business_id, name, email, mobile, password_hash, role, staff_id, active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)", [$bid, $name, $email, $mobile, nb_hash_password((string) $b['password']), $role, $sid, $active]);
                }
                $pdo->commit();
                nb_send(200, ['ok' => true, 'id' => $sid]);
            } catch (Throwable $e) {
                $pdo->rollBack();
                nb_send(400, ['error' => $e->getMessage()]);
            }
        }
        if ($method === 'DELETE') {
            nb_run($pdo, "DELETE FROM users WHERE staff_id=?", [$sid]);
            nb_run($pdo, "DELETE FROM staff_members WHERE id=? AND business_id=?", [$sid, $bid]);
            nb_send(200, ['ok' => true]);
        }
    }

    // GST FILING
    if ($path === '/api/gst-filing/session') {
        if ($method === 'GET') {
            nb_send(200, nb_one($pdo, "SELECT * FROM gst_portal_sessions WHERE business_id=?", [$bid]) ?: ['connected' => 0, 'gstin' => '', 'username' => '']);
        }
        if ($method === 'POST') {
            $b = nb_json_body();
            $gstin = strtoupper(trim((string) ($b['gstin'] ?? '')));
            $username = trim((string) ($b['username'] ?? ''));
            if ($gstin === '' || $username === '') {
                nb_send(400, ['error' => 'GSTIN and Portal Username are required.']);
            }
            $connected = array_key_exists('connected', $b) ? (!empty($b['connected']) ? 1 : 0) : 1;
            nb_run($pdo, "INSERT INTO gst_portal_sessions (business_id, gstin, username, connected, connected_at) VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP) ON DUPLICATE KEY UPDATE gstin=VALUES(gstin), username=VALUES(username), connected=VALUES(connected), connected_at=CURRENT_TIMESTAMP", [$bid, $gstin, $username, $connected]);
            nb_send(200, nb_one($pdo, "SELECT * FROM gst_portal_sessions WHERE business_id=?", [$bid]));
        }
        if ($method === 'DELETE') {
            nb_run($pdo, "DELETE FROM gst_portal_sessions WHERE business_id=?", [$bid]);
            nb_send(200, ['ok' => true]);
        }
    }
    if ($path === '/api/gst-filing/records') {
        if ($method === 'GET') {
            $sql = "SELECT * FROM gst_portal_records WHERE business_id=?";
            $params = [$bid];
            if (!empty($qs['return_type'])) {
                $sql .= " AND return_type=?";
                $params[] = $qs['return_type'];
            }
            if (!empty($qs['period'])) {
                $sql .= " AND period=?";
                $params[] = $qs['period'];
            }
            nb_send(200, nb_map_rows(nb_all($pdo, $sql . " ORDER BY id DESC", $params), ['taxable_amount', 'igst', 'cgst', 'sgst', 'total_tax', 'invoice_total']));
        }
        if ($method === 'POST') {
            $b = nb_json_body();
            $taxable = nb_money($b['taxable_amount'] ?? 0);
            $igst = nb_money($b['igst'] ?? 0);
            $cgst = nb_money($b['cgst'] ?? 0);
            $sgst = nb_money($b['sgst'] ?? 0);
            $totalTax = isset($b['total_tax']) ? nb_money($b['total_tax']) : ($igst + $cgst + $sgst);
            $invTotal = isset($b['invoice_total']) ? nb_money($b['invoice_total']) : ($taxable + $totalTax);
            nb_run($pdo, "INSERT INTO gst_portal_records (business_id, return_type, period, supplier_gstin, supplier_name, invoice_number, invoice_date, taxable_amount, igst, cgst, sgst, total_tax, invoice_total, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [
                $bid, $b['return_type'] ?? 'GSTR2B', $b['period'] ?? date('Y-m'),
                strtoupper(trim((string) ($b['supplier_gstin'] ?? ''))),
                trim((string) ($b['supplier_name'] ?? 'Supplier')),
                trim((string) ($b['invoice_number'] ?? '')),
                $b['invoice_date'] ?? nb_today(),
                $taxable, $igst, $cgst, $sgst, $totalTax, $invTotal, $b['status'] ?? 'Matched'
            ]);
            nb_send(201, ['id' => (int) $pdo->lastInsertId()]);
        }
    }
    if ($method === 'DELETE' && preg_match('/^\/api\/gst-filing\/records\/(\d+)$/', $path, $grm)) {
        nb_run($pdo, "DELETE FROM gst_portal_records WHERE id=? AND business_id=?", [(int) $grm[1], $bid]);
        nb_send(200, ['ok' => true]);
    }
    if ($method === 'GET' && $path === '/api/gst-filing/reconcile') {
        $portalRows = nb_map_rows(nb_all($pdo, "SELECT * FROM gst_portal_records WHERE business_id=? ORDER BY id DESC", [$bid]), ['taxable_amount', 'igst', 'cgst', 'sgst', 'total_tax', 'invoice_total']);
        $purchases = nb_map_rows(nb_all($pdo, "SELECT p.*, s.name supplier_name, s.gstin supplier_gstin FROM purchases p LEFT JOIN suppliers s ON s.id=p.supplier_id WHERE p.business_id=?", [$bid]), ['taxable_total', 'cgst_total', 'sgst_total', 'igst_total', 'grand_total']);
        $purByNo = [];
        foreach ($purchases as $p) {
            $k1 = strtoupper(trim((string) ($p['supplier_invoice_number'] ?? '')));
            $k2 = strtoupper(trim((string) ($p['number'] ?? '')));
            if ($k1 !== '') $purByNo[$k1] = $p;
            if ($k2 !== '') $purByNo[$k2] = $p;
        }
        $rows = [];
        $matched = 0; $mismatched = 0; $missingBooks = 0; $matchedItc = 0; $diffItc = 0;
        $seenPurIds = [];
        foreach ($portalRows as $pr) {
            $invKey = strtoupper(trim((string) ($pr['invoice_number'] ?? '')));
            $book = $invKey !== '' ? ($purByNo[$invKey] ?? null) : null;
            $portalTax = (float) ($pr['total_tax'] ?? 0);
            if ($book) {
                $seenPurIds[$book['id']] = true;
                $bookTax = (float) ($book['cgst_total'] ?? 0) + (float) ($book['sgst_total'] ?? 0) + (float) ($book['igst_total'] ?? 0);
                $diff = abs($portalTax - $bookTax);
                if ($diff <= 2) {
                    $st = 'Matched'; $matched++; $matchedItc += $portalTax;
                } else {
                    $st = 'Mismatch'; $mismatched++; $diffItc += $diff;
                }
                $rows[] = [
                    'invoice_number' => $pr['invoice_number'],
                    'invoice_date' => $pr['invoice_date'],
                    'supplier_name' => $pr['supplier_name'],
                    'supplier_gstin' => $pr['supplier_gstin'],
                    'portal_tax' => $portalTax,
                    'books_tax' => round($bookTax, 2),
                    'difference' => round($portalTax - $bookTax, 2),
                    'status' => $st,
                ];
            } else {
                $missingBooks++; $diffItc += $portalTax;
                $rows[] = [
                    'invoice_number' => $pr['invoice_number'],
                    'invoice_date' => $pr['invoice_date'],
                    'supplier_name' => $pr['supplier_name'],
                    'supplier_gstin' => $pr['supplier_gstin'],
                    'portal_tax' => $portalTax,
                    'books_tax' => 0,
                    'difference' => $portalTax,
                    'status' => 'Missing in Books',
                ];
            }
        }
        $missingPortal = 0;
        foreach ($purchases as $p) {
            if (!empty($seenPurIds[$p['id']])) continue;
            $bookTax = (float) ($p['cgst_total'] ?? 0) + (float) ($p['sgst_total'] ?? 0) + (float) ($p['igst_total'] ?? 0);
            $missingPortal++;
            $rows[] = [
                'invoice_number' => $p['supplier_invoice_number'] ?: $p['number'],
                'invoice_date' => $p['purchase_date'],
                'supplier_name' => $p['supplier_name'],
                'supplier_gstin' => $p['supplier_gstin'] ?? '',
                'portal_tax' => 0,
                'books_tax' => round($bookTax, 2),
                'difference' => round(-$bookTax, 2),
                'status' => 'Missing in Portal',
            ];
        }
        nb_send(200, [
            'summary' => [
                'total_records' => count($rows),
                'matched' => $matched,
                'mismatch' => $mismatched,
                'mismatched' => $mismatched,
                'missing' => $missingBooks + $missingPortal,
                'missing_in_books' => $missingBooks,
                'missing_in_portal' => $missingPortal,
                'matched_itc' => round($matchedItc, 2),
                'difference_itc' => round($diffItc, 2),
            ],
            'rows' => $rows,
        ]);
    }

    // SETTINGS
    $defaultTpl = [
        'template_key' => 'classic', 'accent_color' => '#1d4ed8', 'font_family' => 'Inter',
        'header_label' => '', 'show_logo' => 1, 'show_hsn' => 1, 'show_gst_breakup' => 1,
        'show_bank_details' => 1, 'show_signature' => 1, 'show_terms' => 1,
        'footer_note' => 'Thank you for your business!'
    ];
    if ($path === '/api/template-settings') {
        if ($method === 'GET') {
            $out = [];
            foreach (['invoice', 'quotation', 'purchase'] as $dt) {
                $r = nb_one($pdo, "SELECT * FROM template_settings WHERE business_id=? AND doc_type=?", [$bid, $dt]);
                $out[$dt] = $r ?: array_merge(['doc_type' => $dt], $defaultTpl);
            }
            nb_send(200, $out);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            $dt = in_array($b['doc_type'] ?? '', ['invoice', 'quotation', 'purchase'], true) ? $b['doc_type'] : 'invoice';
            $cur = nb_one($pdo, "SELECT * FROM template_settings WHERE business_id=? AND doc_type=?", [$bid, $dt]) ?: $defaultTpl;
            $tplKey = (string) ($b['template_key'] ?? $b['template_name'] ?? $cur['template_key'] ?? 'classic');
            $accent = (string) ($b['accent_color'] ?? $cur['accent_color'] ?? '#1d4ed8');
            $font = (string) ($b['font_family'] ?? $cur['font_family'] ?? 'Inter');
            $hdr = (string) ($b['header_label'] ?? $cur['header_label'] ?? '');
            $footer = (string) ($b['footer_note'] ?? $cur['footer_note'] ?? '');
            $flag = fn($k) => array_key_exists($k, $b) ? (!empty($b[$k]) ? 1 : 0) : (int) ($cur[$k] ?? 1);
            nb_run($pdo, "INSERT INTO template_settings (business_id, doc_type, template_key, accent_color, font_family, header_label, show_logo, show_hsn, show_gst_breakup, show_bank_details, show_signature, show_terms, footer_note) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE template_key=VALUES(template_key), accent_color=VALUES(accent_color), font_family=VALUES(font_family), header_label=VALUES(header_label), show_logo=VALUES(show_logo), show_hsn=VALUES(show_hsn), show_gst_breakup=VALUES(show_gst_breakup), show_bank_details=VALUES(show_bank_details), show_signature=VALUES(show_signature), show_terms=VALUES(show_terms), footer_note=VALUES(footer_note)", [
                $bid, $dt, $tplKey, $accent, $font, $hdr,
                $flag('show_logo'), $flag('show_hsn'), $flag('show_gst_breakup'),
                $flag('show_bank_details'), $flag('show_signature'), $flag('show_terms'), $footer
            ]);
            nb_send(200, ['ok' => true, 'doc_type' => $dt]);
        }
    }
    if ($path === '/api/format-settings') {
        if ($method === 'GET') {
            nb_send(200, nb_one($pdo, "SELECT * FROM format_settings WHERE business_id=?", [$bid]) ?: ['comma_format' => '10,00,000', 'currency_format' => '₹', 'date_format' => 'DD-MM-YYYY']);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            nb_run($pdo, "INSERT INTO format_settings (business_id, comma_format, currency_format, date_format) VALUES (?, ?, ?, ?) ON DUPLICATE KEY UPDATE comma_format=VALUES(comma_format), currency_format=VALUES(currency_format), date_format=VALUES(date_format)", [$bid, $b['comma_format'] ?? '10,00,000', $b['currency_format'] ?? '₹', $b['date_format'] ?? 'DD-MM-YYYY']);
            nb_send(200, ['ok' => true]);
        }
    }
    $defaultDocSettings = [
        'invoice' => ['receive_payment' => true, 'cash_discount' => true, 'additional_charges' => true, 'round_off' => true, 'party_balance' => true, 'party_limit' => false, 'show_signature' => true],
        'quotation' => ['cash_discount' => true, 'additional_charges' => true, 'round_off' => true, 'show_signature' => true],
        'sales-order' => ['cash_discount' => false, 'additional_charges' => true, 'round_off' => true, 'show_signature' => true],
        'delivery-challan' => ['show_signature' => true],
        'job-work' => ['additional_charges' => true, 'show_signature' => true],
        'credit-note' => ['additional_charges' => false, 'round_off' => true, 'show_signature' => true],
        'purchase' => ['additional_charges' => true, 'round_off' => true, 'show_signature' => false],
        'debit-note' => ['additional_charges' => false, 'round_off' => true, 'show_signature' => true],
        'purchase-order' => ['additional_charges' => true, 'round_off' => true, 'show_signature' => true],
        'einvoice' => ['auto_irn_qr' => true, 'show_signature' => true],
        'ewaybill' => ['auto_transport' => true, 'show_signature' => false],
        'payment-receipt' => ['show_invoice_ref' => true, 'show_signature' => true],
    ];
    if ($path === '/api/document-settings') {
        if ($method === 'GET') {
            $out = $defaultDocSettings;
            foreach (nb_all($pdo, "SELECT doc_type, settings_json FROM document_settings WHERE business_id=?", [$bid]) as $r) {
                $decoded = json_decode($r['settings_json'], true);
                if (!is_array($decoded)) continue;
                if ($r['doc_type'] === 'all') {
                    foreach ($decoded as $k => $v) {
                        if (is_array($v)) $out[$k] = array_merge($out[$k] ?? [], $v);
                    }
                } else {
                    $out[$r['doc_type']] = array_merge($out[$r['doc_type']] ?? [], $decoded);
                }
            }
            nb_send(200, $out);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            if (!empty($b['doc_type']) && isset($b['settings']) && is_array($b['settings'])) {
                $dt = (string) $b['doc_type'];
                $merged = array_merge($defaultDocSettings[$dt] ?? [], $b['settings']);
                nb_run($pdo, "INSERT INTO document_settings (business_id, doc_type, settings_json) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE settings_json=VALUES(settings_json)", [$bid, $dt, json_encode($merged)]);
                nb_send(200, ['ok' => true, 'doc_type' => $dt, 'settings' => $merged]);
            } else {
                foreach ($b as $dt => $cfg) {
                    if (!is_array($cfg)) continue;
                    nb_run($pdo, "INSERT INTO document_settings (business_id, doc_type, settings_json) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE settings_json=VALUES(settings_json)", [$bid, (string) $dt, json_encode($cfg)]);
                }
                nb_send(200, ['ok' => true]);
            }
        }
    }
    if ($path === '/api/prefix-settings') {
        if ($method === 'GET') {
            $out = [
                'invoice' => 'INV', 'quotation' => 'QTN', 'purchase' => 'PUR',
                'payment_receipt' => 'RCPT', 'expense' => 'EXP', 'tds_voucher' => 'TDS',
                'sales_order' => 'SO', 'vendor_refund' => 'VRV', 'purchase_order' => 'PO',
                'proforma' => 'PI', 'credit_note' => 'CN', 'debit_note' => 'DN',
                'delivery_challan' => 'DC', 'job_work' => 'JW'
            ];
            foreach (nb_all($pdo, "SELECT doc_key, prefix_value FROM prefix_settings WHERE business_id=?", [$bid]) as $r) {
                $out[$r['doc_key']] = $r['prefix_value'];
            }
            nb_send(200, $out);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            $counterMap = [
                'invoice' => 'invoice', 'quotation' => 'quotation', 'purchase' => 'purchase',
                'payment_receipt' => 'payment', 'expense' => 'expense', 'tds_voucher' => 'tds_voucher',
                'sales_order' => 'sales_order', 'vendor_refund' => 'vendor_refund', 'purchase_order' => 'purchase_order'
            ];
            $savePrefix = function (string $k, string $v) use ($pdo, $bid, $counterMap): void {
                if ($k === '' || in_array($k, ['ok', 'id', 'business_id'], true)) return;
                $val = trim($v) ?: 'Without Prefix';
                nb_run($pdo, "INSERT INTO prefix_settings (business_id, doc_key, prefix_value) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE prefix_value=VALUES(prefix_value)", [$bid, $k, $val]);
                $baseKey = preg_replace('/_prefix$/', '', $k);
                $ctype = $counterMap[$k] ?? $counterMap[$baseKey] ?? null;
                if ($ctype && $val !== 'Without Prefix') {
                    nb_run($pdo, "UPDATE document_counters SET prefix=? WHERE business_id=? AND document_type=?", [rtrim($val, '/'), $bid, $ctype]);
                }
            };
            if (!empty($b['doc_key'])) {
                $savePrefix((string) $b['doc_key'], (string) ($b['prefix_value'] ?? 'Without Prefix'));
                nb_send(200, ['ok' => true, 'doc_key' => $b['doc_key'], 'prefix_value' => $b['prefix_value'] ?? 'Without Prefix']);
            } else {
                foreach ($b as $k => $v) {
                    $savePrefix((string) $k, (string) $v);
                }
                nb_send(200, ['ok' => true]);
            }
        }
    }
    if ($path === '/api/sequence-reset') {
        if ($method === 'GET') {
            $b = nb_one($pdo, "SELECT financial_year FROM businesses WHERE id=?", [$bid]);
            nb_send(200, ['financial_year' => $b['financial_year'] ?? '2026-2027']);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            $fy = trim((string) ($b['financial_year'] ?? ''));
            if (!in_array($fy, ['2025-2026', '2026-2027', '2027-2028'], true)) {
                nb_send(400, ['error' => 'Invalid financial year.']);
            }
            nb_run($pdo, "UPDATE businesses SET financial_year=? WHERE id=?", [$fy, $bid]);
            if (!empty($b['reset_counters'])) {
                nb_run($pdo, "UPDATE document_counters SET next_number=1 WHERE business_id=?", [$bid]);
            }
            nb_send(200, ['ok' => true, 'financial_year' => $fy]);
        }
    }
    if ($path === '/api/auto-payment-reminder') {
        $defaultRem = [
            'enabled' => 0, 'send_whatsapp' => 1, 'send_email' => 1, 'send_sms' => 0,
            'before_due_days' => 3, 'on_due_date' => 1, 'after_due_days' => 7,
            'reminder_time' => '10:00',
            'message_template' => 'Dear {customer_name}, Invoice {invoice_number} for {amount} is due on {due_date}. Please remit payment at your earliest.'
        ];
        if ($method === 'GET') {
            nb_send(200, nb_one($pdo, "SELECT * FROM auto_payment_reminders WHERE business_id=?", [$bid]) ?: $defaultRem);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            $cur = nb_one($pdo, "SELECT * FROM auto_payment_reminders WHERE business_id=?", [$bid]) ?: $defaultRem;
            $boolVal = fn($k) => array_key_exists($k, $b) ? (!empty($b[$k]) ? 1 : 0) : (int) ($cur[$k] ?? 0);
            nb_run($pdo, "INSERT INTO auto_payment_reminders (business_id, enabled, send_whatsapp, send_email, send_sms, before_due_days, on_due_date, after_due_days, reminder_time, message_template) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE enabled=VALUES(enabled), send_whatsapp=VALUES(send_whatsapp), send_email=VALUES(send_email), send_sms=VALUES(send_sms), before_due_days=VALUES(before_due_days), on_due_date=VALUES(on_due_date), after_due_days=VALUES(after_due_days), reminder_time=VALUES(reminder_time), message_template=VALUES(message_template)", [
                $bid, $boolVal('enabled'), $boolVal('send_whatsapp'), $boolVal('send_email'), $boolVal('send_sms'),
                (int) ($b['before_due_days'] ?? $b['days_before'] ?? $cur['before_due_days'] ?? 3),
                $boolVal('on_due_date'),
                (int) ($b['after_due_days'] ?? $b['repeat_days'] ?? $cur['after_due_days'] ?? 7),
                (string) ($b['reminder_time'] ?? $cur['reminder_time'] ?? '10:00'),
                (string) ($b['message_template'] ?? $cur['message_template'] ?? $defaultRem['message_template'])
            ]);
            nb_send(200, nb_one($pdo, "SELECT * FROM auto_payment_reminders WHERE business_id=?", [$bid]) ?: $defaultRem);
        }
    }
    if ($path === '/api/sector-settings') {
        if ($method === 'GET') {
            $b = nb_one($pdo, "SELECT business_type FROM businesses WHERE id=?", [$bid]);
            nb_send(200, ['sector' => $b['business_type'] ?? '']);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            nb_run($pdo, "UPDATE businesses SET business_type=? WHERE id=?", [$b['sector'] ?? '', $bid]);
            nb_send(200, ['ok' => true]);
        }
    }
    if ($path === '/api/inventory-settings') {
        $defaultInv = [
            'stock_value' => 'gst_exclusive', 'price_setting' => 'last_transaction',
            'stock_calc' => 'purchase_price', 'wholesale_price' => 1,
            'scan_barcode' => 0, 'secondary_units' => 0, 'item_description' => 1,
            'mrp' => 1, 'negative_stock' => 0
        ];
        if ($method === 'GET') {
            nb_send(200, nb_one($pdo, "SELECT * FROM inventory_settings WHERE business_id=?", [$bid]) ?: $defaultInv);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            $cur = nb_one($pdo, "SELECT * FROM inventory_settings WHERE business_id=?", [$bid]) ?: $defaultInv;
            $flag = fn($k) => array_key_exists($k, $b) ? (!empty($b[$k]) ? 1 : 0) : (int) ($cur[$k] ?? 0);
            nb_run($pdo, "INSERT INTO inventory_settings (business_id, stock_value, price_setting, stock_calc, wholesale_price, scan_barcode, secondary_units, item_description, mrp, negative_stock) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE stock_value=VALUES(stock_value), price_setting=VALUES(price_setting), stock_calc=VALUES(stock_calc), wholesale_price=VALUES(wholesale_price), scan_barcode=VALUES(scan_barcode), secondary_units=VALUES(secondary_units), item_description=VALUES(item_description), mrp=VALUES(mrp), negative_stock=VALUES(negative_stock)", [
                $bid,
                (string) ($b['stock_value'] ?? $cur['stock_value'] ?? 'gst_exclusive'),
                (string) ($b['price_setting'] ?? $cur['price_setting'] ?? 'last_transaction'),
                (string) ($b['stock_calc'] ?? $cur['stock_calc'] ?? 'purchase_price'),
                $flag('wholesale_price'), $flag('scan_barcode'), $flag('secondary_units'),
                $flag('item_description'), $flag('mrp'), $flag('negative_stock')
            ]);
            nb_send(200, nb_one($pdo, "SELECT * FROM inventory_settings WHERE business_id=?", [$bid]) ?: $defaultInv);
        }
    }
    if ($path === '/api/expense-categories') {
        if ($method === 'GET') {
            $rows = nb_all($pdo, "SELECT * FROM expense_categories WHERE business_id=? ORDER BY id ASC", [$bid]);
            if (empty($rows)) {
                $defs = [
                    ['Office Supplies', '#0d9488', 'box', 1],
                    ['Travel & Fuel', '#2563eb', 'car', 1],
                    ['Rent & Utilities', '#7c3aed', 'home', 1],
                    ['Marketing & Ads', '#db2777', 'megaphone', 1],
                    ['Salary & Wages', '#d97706', 'users', 1],
                    ['Other Expenses', '#64748b', 'other', 1],
                ];
                foreach ($defs as $d) {
                    nb_run($pdo, "INSERT IGNORE INTO expense_categories (business_id, name, color, icon_key, is_default) VALUES (?, ?, ?, ?, ?)", [$bid, $d[0], $d[1], $d[2], $d[3]]);
                }
                $rows = nb_all($pdo, "SELECT * FROM expense_categories WHERE business_id=? ORDER BY id ASC", [$bid]);
            }
            nb_send(200, $rows);
        }
        if ($method === 'POST') {
            $b = nb_json_body();
            $name = trim((string) ($b['name'] ?? ''));
            if ($name === '') {
                nb_send(400, ['error' => 'Category name is required.']);
            }
            nb_run($pdo, "INSERT INTO expense_categories (business_id, name, color, icon_key, is_default) VALUES (?, ?, ?, ?, 0)", [$bid, $name, $b['color'] ?? '#0d9488', $b['icon_key'] ?? 'other']);
            nb_send(201, ['id' => (int) $pdo->lastInsertId(), 'name' => $name]);
        }
    }
    if ($method === 'DELETE' && preg_match('/^\/api\/expense-categories\/(\d+)$/', $path, $ecm)) {
        nb_run($pdo, "DELETE FROM expense_categories WHERE id=? AND business_id=? AND is_default=0", [(int) $ecm[1], $bid]);
        nb_send(200, ['ok' => true]);
    }

    // MERGE DUPLICATES
    if ($method === 'POST' && preg_match('/^\/api\/(customers|suppliers|products)\/merge$/', $path, $mgm)) {
        $type = $mgm[1];
        $b = nb_json_body();
        $srcId = (int) ($b['source_id'] ?? $b['duplicate_id'] ?? 0);
        $tgtId = (int) ($b['target_id'] ?? $b['primary_id'] ?? 0);
        if (!$srcId || !$tgtId || $srcId === $tgtId) {
            nb_send(400, ['error' => 'Select two different records to merge.']);
        }
        $pdo->beginTransaction();
        if ($type === 'customers') {
            nb_run($pdo, "UPDATE invoices SET customer_id=? WHERE customer_id=? AND business_id=?", [$tgtId, $srcId, $bid]);
            nb_run($pdo, "UPDATE quotations SET customer_id=? WHERE customer_id=? AND business_id=?", [$tgtId, $srcId, $bid]);
            nb_run($pdo, "UPDATE payments SET party_id=? WHERE party_type='customer' AND party_id=? AND business_id=?", [$tgtId, $srcId, $bid]);
            nb_run($pdo, "DELETE FROM customers WHERE id=? AND business_id=?", [$srcId, $bid]);
        } elseif ($type === 'suppliers') {
            nb_run($pdo, "UPDATE purchases SET supplier_id=? WHERE supplier_id=? AND business_id=?", [$tgtId, $srcId, $bid]);
            nb_run($pdo, "UPDATE payments SET party_id=? WHERE party_type='supplier' AND party_id=? AND business_id=?", [$tgtId, $srcId, $bid]);
            nb_run($pdo, "DELETE FROM suppliers WHERE id=? AND business_id=?", [$srcId, $bid]);
        } else {
            nb_run($pdo, "UPDATE invoice_items SET product_id=? WHERE product_id=?", [$tgtId, $srcId]);
            nb_run($pdo, "UPDATE quotation_items SET product_id=? WHERE product_id=?", [$tgtId, $srcId]);
            nb_run($pdo, "UPDATE purchase_items SET product_id=? WHERE product_id=?", [$tgtId, $srcId]);
            nb_run($pdo, "DELETE FROM products WHERE id=? AND business_id=?", [$srcId, $bid]);
        }
        $pdo->commit();
        nb_send(200, ['ok' => true]);
    }

    // DELETED DOCUMENTS
    if ($method === 'GET' && $path === '/api/deleted-documents') {
        nb_send(200, nb_map_rows(nb_all($pdo, "SELECT * FROM deleted_documents WHERE business_id=? ORDER BY id DESC", [$bid]), ['amount']));
    }
    if ($method === 'POST' && $path === '/api/deleted-documents/restore-bulk') {
        $b = nb_json_body();
        $ids = array_values(array_filter(array_map('intval', is_array($b['ids'] ?? null) ? $b['ids'] : [])));
        if (empty($ids)) {
            nb_send(400, ['error' => 'Select at least one document to restore.']);
        }
        $pdo->beginTransaction();
        $restored = 0;
        foreach ($ids as $id) {
            $row = nb_one($pdo, "SELECT * FROM deleted_documents WHERE id=? AND business_id=?", [$id, $bid]);
            if ($row) {
                nb_restore_deleted_doc_row($pdo, $bid, $row);
                $restored++;
            }
        }
        $pdo->commit();
        nb_send(200, ['ok' => true, 'restored' => $restored]);
    }
    if ($method === 'POST' && preg_match('/^\/api\/deleted-documents\/(\d+)\/restore$/', $path, $drm)) {
        $row = nb_one($pdo, "SELECT * FROM deleted_documents WHERE id=? AND business_id=?", [(int) $drm[1], $bid]);
        if (!$row) {
            nb_send(404, ['error' => 'Trash item not found.']);
        }
        $pdo->beginTransaction();
        nb_restore_deleted_doc_row($pdo, $bid, $row);
        $pdo->commit();
        nb_send(200, ['ok' => true]);
    }
    if ($method === 'DELETE' && preg_match('/^\/api\/deleted-documents\/(\d+)$/', $path, $ddm)) {
        nb_run($pdo, "DELETE FROM deleted_documents WHERE id=? AND business_id=?", [(int) $ddm[1], $bid]);
        nb_send(200, ['ok' => true]);
    }

    // MOBILE OTA LIVE BUNDLE MANIFEST
    if ($method === 'GET' && $path === '/api/mobile-ota/manifest') {
        $manifestPath = dirname(__DIR__) . '/mobile-ota/manifest.json';
        if (!is_file($manifestPath)) {
            nb_send(404, ['error' => 'OTA manifest not found.']);
        }
        header('Content-Type: application/json; charset=utf-8');
        header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
        header('Pragma: no-cache');
        readfile($manifestPath);
        exit;
    }

    // ANDROID APK RELEASE METADATA & DOWNLOAD
    if ($method === 'GET' && ($path === '/api/app-release' || $path === '/api/app-release/download')) {
        $rootDir = dirname(__DIR__);
        $relPath = $rootDir . '/NestBooks-release.apk';
        $dbgPath = $rootDir . '/NestBooks-debug.apk';
        $apkPath = is_file($relPath) ? $relPath : $dbgPath;
        $apkFile = basename($apkPath);
        $gradlePath = $rootDir . '/mobile/android/app/build.gradle';
        $version = '1.0.0';
        $versionCode = 1;
        if (is_file($gradlePath)) {
            $gradle = (string) @file_get_contents($gradlePath);
            if (preg_match('/versionName\s+"([^"]+)"/', $gradle, $vm)) {
                $version = $vm[1];
            }
            if (preg_match('/versionCode\s+(\d+)/', $gradle, $cm)) {
                $versionCode = (int) $cm[1];
            }
        }
        if (!is_file($apkPath)) {
            if ($path === '/api/app-release/download') {
                nb_send(404, ['error' => 'APK build not found on server.']);
            }
            nb_send(200, ['available' => false, 'appName' => 'Nest Books Android App', 'packageId' => 'com.nestbooks.app', 'version' => $version, 'versionCode' => $versionCode]);
        }
        $sizeBytes = (int) filesize($apkPath);
        $mtime = (int) filemtime($apkPath);
        $filename = 'NestBooks-v' . $version . '.apk';

        if ($path === '/api/app-release/download') {
            header('Content-Type: application/vnd.android.package-archive');
            header('Content-Length: ' . $sizeBytes);
            header('Content-Disposition: attachment; filename="' . $filename . '"');
            header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');
            header('Pragma: no-cache');
            readfile($apkPath);
            exit;
        }

        nb_send(200, [
            'available' => true,
            'appName' => 'Nest Books Android App',
            'packageId' => 'com.nestbooks.app',
            'buildType' => str_contains($apkFile, 'release') ? 'release' : 'debug',
            'version' => $version,
            'versionCode' => $versionCode,
            'filename' => $filename,
            'sizeBytes' => $sizeBytes,
            'sizeMB' => number_format($sizeBytes / (1024 * 1024), 2) . ' MB',
            'updatedAt' => gmdate('Y-m-d\TH:i:s\Z', $mtime),
            'downloadUrl' => '/api/app-release/download?v=' . rawurlencode($version) . '&t=' . $mtime,
            'directUrl' => '/' . $apkFile . '?v=' . rawurlencode($version) . '&t=' . $mtime,
        ]);
    }

    return false;
}
