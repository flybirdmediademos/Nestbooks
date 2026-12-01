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
        if ($method === 'DELETE') {
            nb_run($pdo, "DELETE FROM users WHERE staff_id=?", [$sid]);
            nb_run($pdo, "DELETE FROM staff_members WHERE id=? AND business_id=?", [$sid, $bid]);
            nb_send(200, ['ok' => true]);
        }
    }

    // GST FILING
    if ($method === 'GET' && $path === '/api/gst-filing/session') {
        nb_send(200, nb_one($pdo, "SELECT * FROM gst_portal_sessions WHERE business_id=?", [$bid]));
    }
    if ($method === 'GET' && $path === '/api/gst-filing/records') {
        nb_send(200, nb_map_rows(nb_all($pdo, "SELECT * FROM gst_portal_records WHERE business_id=? ORDER BY id DESC", [$bid]), ['taxable_amount', 'igst', 'cgst', 'sgst', 'total_tax', 'invoice_total']));
    }
    if ($method === 'GET' && $path === '/api/gst-filing/reconcile') {
        nb_send(200, ['summary' => ['matched' => 0, 'mismatch' => 0, 'missing' => 0], 'rows' => []]);
    }

    // SETTINGS
    if ($path === '/api/template-settings') {
        if ($method === 'GET') {
            nb_send(200, nb_one($pdo, "SELECT * FROM template_settings WHERE business_id=? AND doc_type='invoice'", [$bid]) ?: ['doc_type' => 'invoice', 'template_key' => 'classic', 'accent_color' => '#1d4ed8']);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            nb_run($pdo, "INSERT INTO template_settings (business_id, doc_type, template_key, accent_color) VALUES (?, 'invoice', ?, ?) ON DUPLICATE KEY UPDATE template_key=VALUES(template_key), accent_color=VALUES(accent_color)", [$bid, $b['template_name'] ?? $b['template_key'] ?? 'classic', $b['accent_color'] ?? '#1d4ed8']);
            nb_send(200, ['ok' => true]);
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
    if ($path === '/api/document-settings') {
        if ($method === 'GET') {
            $row = nb_one($pdo, "SELECT settings_json FROM document_settings WHERE business_id=? AND doc_type='all'", [$bid]);
            nb_send(200, $row ? (json_decode($row['settings_json'], true) ?: []) : []);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            nb_run($pdo, "INSERT INTO document_settings (business_id, doc_type, settings_json) VALUES (?, 'all', ?) ON DUPLICATE KEY UPDATE settings_json=VALUES(settings_json)", [$bid, json_encode($b)]);
            nb_send(200, ['ok' => true]);
        }
    }
    if ($path === '/api/prefix-settings') {
        if ($method === 'GET') {
            $out = [];
            foreach (nb_all($pdo, "SELECT doc_key, prefix_value FROM prefix_settings WHERE business_id=?", [$bid]) as $r) {
                $out[$r['doc_key']] = $r['prefix_value'];
            }
            nb_send(200, $out);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            foreach ($b as $k => $v) {
                nb_run($pdo, "INSERT INTO prefix_settings (business_id, doc_key, prefix_value) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE prefix_value=VALUES(prefix_value)", [$bid, (string) $k, (string) $v]);
            }
            nb_send(200, ['ok' => true]);
        }
    }
    if ($path === '/api/sequence-reset') {
        if ($method === 'GET') {
            $b = nb_one($pdo, "SELECT financial_year FROM businesses WHERE id=?", [$bid]);
            nb_send(200, ['financial_year' => $b['financial_year'] ?? '2026-2027']);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            $fy = trim((string) ($b['financial_year'] ?? '2026-2027'));
            nb_run($pdo, "UPDATE businesses SET financial_year=? WHERE id=?", [$fy, $bid]);
            nb_send(200, ['ok' => true, 'financial_year' => $fy]);
        }
    }
    if ($path === '/api/auto-payment-reminder') {
        if ($method === 'GET') {
            nb_send(200, nb_one($pdo, "SELECT * FROM auto_payment_reminders WHERE business_id=?", [$bid]) ?: ['enabled' => 0, 'before_due_days' => 3, 'after_due_days' => 7]);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            nb_run($pdo, "INSERT INTO auto_payment_reminders (business_id, enabled, send_whatsapp, send_email, before_due_days, after_due_days) VALUES (?, ?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE enabled=VALUES(enabled), send_whatsapp=VALUES(send_whatsapp), send_email=VALUES(send_email), before_due_days=VALUES(before_due_days), after_due_days=VALUES(after_due_days)", [
                $bid, !empty($b['enabled']) ? 1 : 0, array_key_exists('send_whatsapp', $b) ? (int) (bool) $b['send_whatsapp'] : 1,
                array_key_exists('send_email', $b) ? (int) (bool) $b['send_email'] : 1,
                (int) ($b['before_due_days'] ?? $b['days_before'] ?? 3), (int) ($b['after_due_days'] ?? $b['repeat_days'] ?? 7)
            ]);
            nb_send(200, ['ok' => true]);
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
        if ($method === 'GET') {
            nb_send(200, nb_one($pdo, "SELECT * FROM inventory_settings WHERE business_id=?", [$bid]) ?: ['stock_value' => 'gst_exclusive']);
        }
        if ($method === 'PUT') {
            $b = nb_json_body();
            nb_run($pdo, "INSERT INTO inventory_settings (business_id, stock_value, negative_stock) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE stock_value=VALUES(stock_value), negative_stock=VALUES(negative_stock)", [$bid, $b['stock_value'] ?? 'gst_exclusive', !empty($b['negative_stock']) ? 1 : 0]);
            nb_send(200, ['ok' => true]);
        }
    }
    if ($method === 'GET' && $path === '/api/expense-categories') {
        nb_send(200, nb_all($pdo, "SELECT * FROM expense_categories WHERE business_id=? ORDER BY id ASC", [$bid]));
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

    return false;
}
