<?php
/**
 * Nest Books PHP + MySQL Shared Helpers, Schema Auto-Guard & Tax/Ledger Engine
 */

require_once dirname(__DIR__) . '/includes/db.php';

function nb_cors_headers(): void {
    if (headers_sent()) {
        return;
    }
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Auth-Token, X-Business-Id, X-Client-Platform, Cache-Control, Pragma');
}

function nb_send(int $status, $payload): void {
    nb_cors_headers();
    if (!headers_sent()) {
        header('Content-Type: application/json; charset=utf-8');
        http_response_code($status);
    }
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function nb_json_body(): array {
    $raw = file_get_contents('php://input');
    if ($raw === false || trim($raw) === '') {
        return [];
    }
    $decoded = json_decode($raw, true);
    if (!is_array($decoded)) {
        nb_send(400, ['error' => 'Invalid JSON body']);
    }
    return $decoded;
}

function nb_money($val): int {
    return (int) round(((float) ($val ?? 0)) * 100);
}

function nb_amount($paise): float {
    return round(((float) ($paise ?? 0)) / 100, 2);
}

function nb_map_money(?array $row, array $fields): ?array {
    if (!$row) {
        return null;
    }
    foreach ($fields as $f) {
        if (array_key_exists($f, $row)) {
            $row[$f] = nb_amount($row[$f]);
        }
    }
    return $row;
}

function nb_map_rows(array $rows, array $fields): array {
    return array_map(fn($r) => nb_map_money($r, $fields), $rows);
}

function nb_one(PDO $pdo, string $sql, array $params = []): ?array {
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);
    return $row !== false ? $row : null;
}

function nb_all(PDO $pdo, string $sql, array $params = []): array {
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    return $stmt->fetchAll(PDO::FETCH_ASSOC);
}

function nb_run(PDO $pdo, string $sql, array $params = []): PDOStatement {
    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    return $stmt;
}

function nb_hash_password(string $password): string {
    return password_hash($password, PASSWORD_DEFAULT);
}

function nb_verify_password(string $password, string $stored): bool {
    if ($stored === '') {
        return false;
    }
    if (str_starts_with($stored, '$2y$') || str_starts_with($stored, '$argon2')) {
        return password_verify($password, $stored);
    }
    if (str_starts_with($stored, 'scrypt$')) {
        $parts = explode('$', $stored);
        if (count($parts) === 3 && function_exists('openssl_digest')) {
            return false;
        }
    }
    return hash_equals($stored, $password);
}

function nb_today(): string {
    return date('Y-m-d');
}

function nb_ensure_schema_and_seed(PDO $pdo): void {
    static $done = false;
    if ($done) {
        return;
    }
    $done = true;

    try {
        $checkUsers = $pdo->query("SHOW TABLES LIKE 'users'")->fetchColumn();
        $checkInvCol = null;
        if ($pdo->query("SHOW TABLES LIKE 'invoices'")->fetchColumn()) {
            $checkInvCol = $pdo->query("SHOW COLUMNS FROM `invoices` LIKE 'customer_id'")->fetchColumn();
        }
        $checkBizCol = null;
        if ($pdo->query("SHOW TABLES LIKE 'businesses'")->fetchColumn()) {
            $checkBizCol = $pdo->query("SHOW COLUMNS FROM `businesses` LIKE 'invoice_autosync'")->fetchColumn();
        }
        $checkV3 = false;
        if ($pdo->query("SHOW TABLES LIKE 'invoices'")->fetchColumn()) {
            $checkV3 = (bool) $pdo->query("SHOW COLUMNS FROM `invoices` LIKE 'challan_no'")->fetchColumn();
        }
    } catch (Throwable $e) {
        $checkUsers = false;
        $checkInvCol = false;
        $checkBizCol = false;
        $checkV3 = false;
    }

    if (!$checkUsers || !$checkInvCol || !$checkBizCol) {
        // Upgrade starter 001_initial_schema invoices table if it exists without customer_id and has no rows
        if ($pdo->query("SHOW TABLES LIKE 'invoices'")->fetchColumn() && !$checkInvCol) {
            $cnt = (int) $pdo->query("SELECT COUNT(*) FROM `invoices`")->fetchColumn();
            if ($cnt === 0) {
                $pdo->exec("DROP TABLE `invoices`");
            }
        }
        // Upgrade starter businesses table missing columns
        if ($pdo->query("SHOW TABLES LIKE 'businesses'")->fetchColumn() && !$checkBizCol) {
            $cols = [
                'website' => "VARCHAR(255) DEFAULT NULL",
                'bank_details' => "TEXT DEFAULT NULL",
                'upi_id' => "VARCHAR(150) DEFAULT NULL",
                'invoice_prefix' => "VARCHAR(32) NOT NULL DEFAULT 'INV'",
                'financial_year' => "VARCHAR(32) NOT NULL DEFAULT '2026-2027'",
                'logo_url' => "VARCHAR(255) DEFAULT NULL",
                'terms_conditions' => "TEXT DEFAULT NULL",
                'invoice_autosync' => "TINYINT(1) NOT NULL DEFAULT 0",
                'tax_inclusive_default' => "TINYINT(1) NOT NULL DEFAULT 0",
            ];
            foreach ($cols as $col => $def) {
                $has = $pdo->query("SHOW COLUMNS FROM `businesses` LIKE '{$col}'")->fetchColumn();
                if (!$has) {
                    $pdo->exec("ALTER TABLE `businesses` ADD COLUMN `{$col}` {$def}");
                }
            }
        }

        $migrationFile = dirname(__DIR__) . '/database/migrations/002_full_nestbooks_schema.sql';
        if (is_file($migrationFile)) {
            $sql = file_get_contents($migrationFile);
            if ($sql !== false) {
                $statements = preg_split('/;\s*(\r?\n|$)/', $sql);
                foreach ($statements as $stmt) {
                    $stmt = trim($stmt);
                    if ($stmt === '' || str_starts_with($stmt, '--')) {
                        continue;
                    }
                    $pdo->exec($stmt);
                }
            }
        }
    }

    if (!$checkV3) {
        $v3Add = [
            'businesses' => [
                'city' => 'VARCHAR(100) DEFAULT NULL',
                'state_code' => 'VARCHAR(10) DEFAULT NULL',
                'pincode' => 'VARCHAR(16) DEFAULT NULL',
                'bank_account_holder' => 'VARCHAR(255) DEFAULT NULL',
                'bank_account_number' => 'VARCHAR(64) DEFAULT NULL',
                'bank_ifsc' => 'VARCHAR(20) DEFAULT NULL',
                'bank_name' => 'VARCHAR(150) DEFAULT NULL',
                'bank_branch' => 'VARCHAR(150) DEFAULT NULL',
            ],
            'customers' => [
                'billing_state_code' => 'VARCHAR(10) DEFAULT NULL',
                'shipping_state' => 'VARCHAR(100) DEFAULT NULL',
                'shipping_state_code' => 'VARCHAR(10) DEFAULT NULL',
                'same_as_billing' => 'TINYINT(1) NOT NULL DEFAULT 1',
            ],
            'invoices' => [
                'supply_date' => 'VARCHAR(20) DEFAULT NULL',
                'reverse_charge' => "VARCHAR(10) NOT NULL DEFAULT 'No'",
                'seller_state' => 'VARCHAR(100) DEFAULT NULL',
                'seller_state_code' => 'VARCHAR(10) DEFAULT NULL',
                'place_of_supply_code' => 'VARCHAR(10) DEFAULT NULL',
                'challan_no' => 'VARCHAR(100) DEFAULT NULL',
                'vehicle_no' => 'VARCHAR(64) DEFAULT NULL',
                'consignee_name' => 'VARCHAR(255) DEFAULT NULL',
                'consignee_gstin' => 'VARCHAR(32) DEFAULT NULL',
                'consignee_state' => 'VARCHAR(100) DEFAULT NULL',
                'consignee_state_code' => 'VARCHAR(10) DEFAULT NULL',
                'billing_state' => 'VARCHAR(100) DEFAULT NULL',
                'billing_state_code' => 'VARCHAR(10) DEFAULT NULL',
                'same_as_billing' => 'TINYINT(1) NOT NULL DEFAULT 1',
                'bank_account_holder' => 'VARCHAR(255) DEFAULT NULL',
                'bank_account_number' => 'VARCHAR(64) DEFAULT NULL',
                'bank_ifsc' => 'VARCHAR(20) DEFAULT NULL',
                'bank_name' => 'VARCHAR(150) DEFAULT NULL',
                'bank_branch' => 'VARCHAR(150) DEFAULT NULL',
                'extra_details' => 'TEXT DEFAULT NULL',
            ],
        ];
        foreach ($v3Add as $tbl => $cols) {
            if ($pdo->query("SHOW TABLES LIKE '{$tbl}'")->fetchColumn()) {
                foreach ($cols as $col => $def) {
                    if (!$pdo->query("SHOW COLUMNS FROM `{$tbl}` LIKE '{$col}'")->fetchColumn()) {
                        $pdo->exec("ALTER TABLE `{$tbl}` ADD COLUMN `{$col}` {$def}");
                    }
                }
            }
        }
    }

    // Seed initial business, user, defaults if empty
    $bizCount = (int) $pdo->query("SELECT COUNT(*) FROM businesses")->fetchColumn();
    if ($bizCount === 0) {
        nb_run(
            $pdo,
            "INSERT INTO businesses (name, trade_name, gstin, pan, business_type, state, state_code, phone, email, invoice_prefix, financial_year)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            ['Nest Books', 'Nest Books', '', '', 'Proprietorship', 'Maharashtra', '27', '+91-9876543210', 'support@nestbooks.in', 'INV', '2026-2027']
        );
    }

    $firstBiz = nb_one($pdo, "SELECT id FROM businesses ORDER BY id ASC LIMIT 1");
    $bid = (int) ($firstBiz['id'] ?? 1);

    $userCount = (int) $pdo->query("SELECT COUNT(*) FROM users")->fetchColumn();
    if ($userCount === 0) {
        nb_run(
            $pdo,
            "INSERT INTO users (business_id, name, email, mobile, password_hash, role, active) VALUES (?, ?, ?, ?, ?, ?, 1)",
            [$bid, 'Nest Books Owner', 'admin@nestbooks.in', '9876543210', nb_hash_password('NestBooks@2026'), 'Owner']
        );
    } else {
        $adminUser = nb_one($pdo, "SELECT id, password_hash FROM users WHERE email='admin@nestbooks.in' LIMIT 1");
        if ($adminUser && strlen((string) $adminUser['password_hash']) === 161 && str_contains((string) $adminUser['password_hash'], ':')) {
            nb_run($pdo, "UPDATE users SET password_hash=? WHERE id=?", [nb_hash_password('NestBooks@2026'), $adminUser['id']]);
        }
    }

    if ((int) nb_one($pdo, "SELECT COUNT(*) c FROM bank_accounts WHERE business_id=?", [$bid])['c'] === 0) {
        nb_run($pdo, "INSERT INTO bank_accounts (business_id, account_type, account_name) VALUES (?, 'Cash', 'Cash in Hand')", [$bid]);
        nb_run($pdo, "INSERT INTO bank_accounts (business_id, account_type, account_name, bank_name) VALUES (?, 'Bank', 'Primary Bank Account', 'Business Bank')", [$bid]);
    }
    if ((int) nb_one($pdo, "SELECT COUNT(*) c FROM customers WHERE business_id=?", [$bid])['c'] === 0) {
        nb_run($pdo, "INSERT INTO customers (business_id, name, phone, state, billing_address) VALUES (?, 'Walk-in Customer', '9876543210', 'Maharashtra', 'Mumbai, Maharashtra')", [$bid]);
    }
    if ((int) nb_one($pdo, "SELECT COUNT(*) c FROM suppliers WHERE business_id=?", [$bid])['c'] === 0) {
        nb_run($pdo, "INSERT INTO suppliers (business_id, name, phone, state, address) VALUES (?, 'Default Supplier', '9876543210', 'Maharashtra', 'Pune, Maharashtra')", [$bid]);
    }
    if ((int) nb_one($pdo, "SELECT COUNT(*) c FROM products WHERE business_id=?", [$bid])['c'] === 0) {
        nb_run($pdo, "INSERT INTO products (business_id, name, hsn_sac, gst_rate, sale_price, purchase_price, primary_unit, opening_stock, current_stock) VALUES (?, 'Consulting Service', '998314', 18, 100000, 0, 'NOS', 100, 100)", [$bid]);
    }
    if ((int) nb_one($pdo, "SELECT COUNT(*) c FROM chart_of_accounts WHERE business_id=?", [$bid])['c'] === 0) {
        $coa = [
            ['Cash in Hand', 'Asset', 'Cash & Bank'],
            ['Bank Account', 'Asset', 'Cash & Bank'],
            ['Accounts Receivable', 'Asset', 'Current Assets'],
            ['Accounts Payable', 'Liability', 'Current Liabilities'],
            ['Output GST Payable', 'Liability', 'Duties & Taxes'],
            ['Sales Revenue', 'Income', 'Direct Income'],
            ['Purchase Account', 'Expense', 'Direct Expense'],
            ['Indirect Expenses', 'Expense', 'Indirect Expense'],
        ];
        foreach ($coa as $row) {
            nb_run($pdo, "INSERT INTO chart_of_accounts (business_id, account_name, account_type, account_group) VALUES (?, ?, ?, ?)", [$bid, $row[0], $row[1], $row[2]]);
        }
    }
}

function nb_get_header(string $name): string {
    $key = 'HTTP_' . strtoupper(str_replace('-', '_', $name));
    if (!empty($_SERVER[$key])) {
        return trim((string) $_SERVER[$key]);
    }
    $redirKey = 'REDIRECT_' . $key;
    if (!empty($_SERVER[$redirKey])) {
        return trim((string) $_SERVER[$redirKey]);
    }
    if (function_exists('getallheaders')) {
        foreach (getallheaders() as $k => $v) {
            if (strcasecmp((string) $k, $name) === 0) {
                return trim((string) $v);
            }
        }
    }
    return '';
}

function nb_get_auth_session(PDO $pdo): ?array {
    $auth = nb_get_header('Authorization');
    $token = '';
    if (str_starts_with($auth, 'Bearer ')) {
        $token = trim(substr($auth, 7));
    } elseif ($auth !== '') {
        $token = $auth;
    } else {
        $token = nb_get_header('X-Auth-Token');
    }
    if ($token === '') {
        return null;
    }
    $row = nb_one(
        $pdo,
        "SELECT s.token, s.user_id, s.business_id, s.expires_at, u.name, u.email, u.mobile, u.role, u.active
         FROM auth_sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ?",
        [$token]
    );
    if (!$row || !(int) $row['active']) {
        return null;
    }
    if (!empty($row['expires_at']) && $row['expires_at'] < gmdate('c')) {
        nb_run($pdo, "DELETE FROM auth_sessions WHERE token = ?", [$token]);
        return null;
    }
    return $row;
}

function nb_resolve_request_context(PDO $pdo, string $path, string $method): array {
    $session = nb_get_auth_session($pdo);
    $firstBiz = nb_one($pdo, "SELECT id FROM businesses ORDER BY id ASC LIMIT 1");
    $bid = (int) ($session['business_id'] ?? ($firstBiz['id'] ?? 1));

    $hdrBiz = nb_get_header('X-Business-Id');
    if ($hdrBiz !== '' && is_numeric($hdrBiz)) {
        $check = nb_one($pdo, "SELECT id FROM businesses WHERE id = ?", [(int) $hdrBiz]);
        if ($check) {
            $bid = (int) $check['id'];
        }
    }

    $publicRoutes = ['/api/health', '/api/auth/login', '/api/auth/register', '/api/app-release', '/api/app-release/download', '/api/mobile-ota/manifest', '/api', '/api/'];
    $platform = strtolower(nb_get_header('X-Client-Platform'));
    $enforceAuth = ($platform === 'android') || (strtolower((string) config('REQUIRE_AUTH', 'false')) === 'true');

    if ($enforceAuth && !in_array($path, $publicRoutes, true) && !$session) {
        nb_send(401, ['error' => 'Authentication required. Please sign in.']);
    }
    if ($session && ($session['role'] ?? '') === 'Viewer' && $method !== 'GET' && !in_array($path, ['/api/auth/logout', '/api/auth/change-password'], true)) {
        nb_send(403, ['error' => 'Viewer role has read-only permissions.']);
    }

    return ['bid' => $bid, 'session' => $session];
}

function nb_audit(PDO $pdo, int $bid, string $action, string $module, ?int $recordId, $val = null): void {
    nb_run(
        $pdo,
        "INSERT INTO audit_logs (business_id, action, module, record_id, new_value) VALUES (?, ?, ?, ?, ?)",
        [$bid, $action, $module, $recordId, $val !== null ? json_encode($val) : null]
    );
}

function nb_next_number(PDO $pdo, int $bid, string $docType): string {
    $defaults = [
        'invoice' => 'INV', 'quotation' => 'QTN', 'purchase' => 'PUR',
        'sales_order' => 'SO', 'purchase_order' => 'PO',
        'tds_voucher' => 'TDS', 'vendor_refund' => 'VRV', 'expense' => 'EXP',
        'journal_entry' => 'JV'
    ];
    $counter = nb_one($pdo, "SELECT prefix, next_number FROM document_counters WHERE business_id=? AND document_type=?", [$bid, $docType]);
    if (!$counter) {
        $pfx = $defaults[$docType] ?? strtoupper(substr($docType, 0, 3));
        nb_run($pdo, "INSERT INTO document_counters (business_id, document_type, prefix, next_number) VALUES (?, ?, ?, 1)", [$bid, $docType, $pfx]);
        $counter = ['prefix' => $pfx, 'next_number' => 1];
    }
    $n = (int) $counter['next_number'];
    $pfxRow = nb_one(
        $pdo,
        "SELECT prefix_value FROM prefix_settings WHERE business_id=? AND (doc_key=? OR doc_key=?) ORDER BY id DESC LIMIT 1",
        [$bid, $docType, $docType . '_prefix']
    );
    $rawPrefix = ($pfxRow && $pfxRow['prefix_value'] !== '' && $pfxRow['prefix_value'] !== 'Without Prefix')
        ? $pfxRow['prefix_value']
        : $counter['prefix'];
    $prefix = rtrim(trim((string) $rawPrefix), '/-');
    if ($prefix === '') {
        $prefix = $defaults[$docType] ?? strtoupper(substr($docType, 0, 3));
    }

    nb_run($pdo, "UPDATE document_counters SET next_number = next_number + 1 WHERE business_id=? AND document_type=?", [$bid, $docType]);
    return sprintf('%s-%s-%04d', $prefix, date('Y'), $n);
}

function nb_calc_items(PDO $pdo, int $bid, array $items, ?string $placeOfSupply): array {
    if (empty($items)) {
        throw new Exception('Add at least one item.');
    }
    $biz = nb_one($pdo, "SELECT state FROM businesses WHERE id=?", [$bid]);
    $bizState = trim((string) ($biz['state'] ?? ''));
    $pos = trim((string) ($placeOfSupply ?? $bizState));
    $interState = ($bizState !== '' && $pos !== '' && strcasecmp($bizState, $pos) !== 0);

    $rows = [];
    $totals = ['subtotal' => 0, 'discount' => 0, 'taxable' => 0, 'cgst' => 0, 'sgst' => 0, 'igst' => 0, 'cess' => 0, 'grand' => 0];

    foreach ($items as $it) {
        $pid = (int) ($it['product_id'] ?? 0);
        $prod = nb_one($pdo, "SELECT * FROM products WHERE id=? AND business_id=?", [$pid, $bid]);
        if (!$prod) {
            throw new Exception('Invalid product selected.');
        }
        $qty = max(0.001, (float) ($it['quantity'] ?? 1));
        $ratePaise = array_key_exists('rate', $it) ? nb_money($it['rate']) : (int) $prod['sale_price'];
        $discRate = max(0.0, min(100.0, (float) ($it['discount_rate'] ?? 0)));
        $gstRate = array_key_exists('gst_rate', $it) ? (float) $it['gst_rate'] : (float) $prod['gst_rate'];
        $cessRate = array_key_exists('cess_rate', $it) ? (float) $it['cess_rate'] : (float) $prod['cess_rate'];

        $lineSub = (int) round($qty * $ratePaise);
        $lineDisc = (int) round($lineSub * ($discRate / 100.0));
        $taxable = max(0, $lineSub - $lineDisc);
        $gstPaise = (int) round($taxable * ($gstRate / 100.0));
        $cessPaise = (int) round($taxable * ($cessRate / 100.0));

        $igst = $interState ? $gstPaise : 0;
        $cgst = $interState ? 0 : (int) floor($gstPaise / 2);
        $sgst = $interState ? 0 : ($gstPaise - $cgst);
        $total = $taxable + $cgst + $sgst + $igst + $cessPaise;

        $rows[] = [
            'product_id' => $pid,
            'description' => (string) ($it['description'] ?? $prod['name']),
            'hsn_sac' => (string) ($it['hsn_sac'] ?? $prod['hsn_sac'] ?? ''),
            'quantity' => $qty,
            'unit' => (string) ($it['unit'] ?? $prod['primary_unit'] ?? 'PCS'),
            'rate' => $ratePaise,
            'discount_rate' => $discRate,
            'taxable_amount' => $taxable,
            'gst_rate' => $gstRate,
            'cgst' => $cgst,
            'sgst' => $sgst,
            'igst' => $igst,
            'cess' => $cessPaise,
            'total' => $total,
        ];

        $totals['subtotal'] += $lineSub;
        $totals['discount'] += $lineDisc;
        $totals['taxable'] += $taxable;
        $totals['cgst'] += $cgst;
        $totals['sgst'] += $sgst;
        $totals['igst'] += $igst;
        $totals['cess'] += $cessPaise;
        $totals['grand'] += $total;
    }

    return ['rows' => $rows, 'totals' => $totals];
}

function nb_stock_move(PDO $pdo, int $bid, int $pid, float $delta, string $type, string $refType, int $refId, string $date, string $reason): void {
    $prod = nb_one($pdo, "SELECT current_stock FROM products WHERE id=? AND business_id=?", [$pid, $bid]);
    if (!$prod) {
        return;
    }
    $after = (float) $prod['current_stock'] + $delta;
    nb_run($pdo, "UPDATE products SET current_stock=? WHERE id=? AND business_id=?", [$after, $pid, $bid]);
    nb_run(
        $pdo,
        "INSERT INTO inventory_transactions (business_id, product_id, transaction_date, type, reference_type, reference_id, quantity_change, stock_after, reason)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [$bid, $pid, $date, $type, $refType, $refId, $delta, $after, $reason]
    );
}

function nb_ledger_add(PDO $pdo, int $bid, string $partyType, int $partyId, string $date, string $txnType, string $ref, int $debit, int $credit): void {
    $last = nb_one($pdo, "SELECT balance FROM ledger_entries WHERE business_id=? AND party_type=? AND party_id=? ORDER BY id DESC LIMIT 1", [$bid, $partyType, $partyId]);
    $prevBal = (int) ($last['balance'] ?? 0);
    $bal = $prevBal + $debit - $credit;
    nb_run(
        $pdo,
        "INSERT INTO ledger_entries (business_id, party_type, party_id, entry_date, transaction_type, reference, debit, credit, balance)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [$bid, $partyType, $partyId, $date, $txnType, $ref, $debit, $credit, $bal]
    );
}

function nb_archive_deleted_doc(PDO $pdo, int $bid, string $docType, string $docNumber, string $partyName, float $amountVal, string $docDate, array $payload): void {
    $delDate = nb_today();
    nb_run(
        $pdo,
        "INSERT INTO deleted_documents (business_id, doc_type, doc_number, party_name, amount, doc_date, deleted_date, payload_json)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
        [$bid, $docType, $docNumber ?: '-', $partyName ?: '-', (int) round($amountVal), $docDate ?: $delDate, $delDate, json_encode($payload)]
    );
}

function nb_restore_deleted_doc_row(PDO $pdo, int $bid, array $trashRow): void {
    $data = json_decode((string) ($trashRow['payload_json'] ?? '{}'), true) ?: [];
    $src = $data['source'] ?? '';
    $r = $data['row'] ?? [];
    $items = $data['items'] ?? [];

    if ($src === 'expense') {
        $no = (!empty($r['expense_number']) && !nb_one($pdo, "SELECT id FROM expenses WHERE business_id=? AND expense_number=?", [$bid, $r['expense_number']]))
            ? $r['expense_number'] : nb_next_number($pdo, $bid, 'expense');
        nb_run(
            $pdo,
            "INSERT INTO expenses (business_id, expense_number, category, expense_type, name, supplier_id, vendor, amount, gst_amount, payment_mode, expense_date, reference, status, notes, tag)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            [$bid, $no, $r['category'] ?? 'General', $r['expense_type'] ?? 'Indirect', $r['name'] ?? '', $r['supplier_id'] ?? null, $r['vendor'] ?? '', (int) ($r['amount'] ?? 0), (int) ($r['gst_amount'] ?? 0), $r['payment_mode'] ?? 'Cash', $r['expense_date'] ?? $trashRow['doc_date'], $r['reference'] ?? null, $r['status'] ?? 'Paid', $r['notes'] ?? '', $r['tag'] ?? null]
        );
    } elseif ($src === 'module_record') {
        nb_run(
            $pdo,
            "INSERT INTO module_records (business_id, module_key, title, status, amount, record_date, notes, data) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
            [$bid, $r['module_key'] ?? 'proforma', $r['title'] ?? 'Restored', $r['status'] ?? 'Active', (int) ($r['amount'] ?? 0), $r['record_date'] ?? $trashRow['doc_date'], $r['notes'] ?? '', is_string($r['data'] ?? null) ? $r['data'] : json_encode($r['data'] ?? [])]
        );
    } elseif ($src === 'invoice') {
        $no = (!empty($r['number']) && !nb_one($pdo, "SELECT id FROM invoices WHERE business_id=? AND number=?", [$bid, $r['number']]))
            ? $r['number'] : nb_next_number($pdo, $bid, 'invoice');
        nb_run(
            $pdo,
            "INSERT INTO invoices (business_id, customer_id, number, invoice_date, due_date, payment_terms, reference_number, salesperson, place_of_supply, status, subtotal, discount_total, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, paid_amount, notes, invoice_type, billing_address, shipping_address, customer_gstin, cash_discount, additional_charges, round_off, terms_conditions, attachment_url, include_signature)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            [$bid, $r['customer_id'], $no, $r['invoice_date'] ?? $trashRow['doc_date'], $r['due_date'] ?? null, (int) ($r['payment_terms'] ?? 0), $r['reference_number'] ?? null, $r['salesperson'] ?? null, $r['place_of_supply'] ?? null, $r['status'] ?? 'Unpaid', (int) ($r['subtotal'] ?? 0), (int) ($r['discount_total'] ?? 0), (int) ($r['taxable_total'] ?? 0), (int) ($r['cgst_total'] ?? 0), (int) ($r['sgst_total'] ?? 0), (int) ($r['igst_total'] ?? 0), (int) ($r['cess_total'] ?? 0), (int) ($r['grand_total'] ?? 0), (int) ($r['paid_amount'] ?? 0), $r['notes'] ?? '', $r['invoice_type'] ?? 'Tax', $r['billing_address'] ?? null, $r['shipping_address'] ?? null, $r['customer_gstin'] ?? null, (int) ($r['cash_discount'] ?? 0), (int) ($r['additional_charges'] ?? 0), (int) ($r['round_off'] ?? 0), $r['terms_conditions'] ?? null, $r['attachment_url'] ?? null, (int) ($r['include_signature'] ?? 1)]
        );
        $newId = (int) $pdo->lastInsertId();
        foreach ($items as $it) {
            nb_run($pdo, "INSERT INTO invoice_items (invoice_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [$newId, $it['product_id'], $it['description'] ?? '', $it['hsn_sac'] ?? '', $it['quantity'], $it['unit'], (int) $it['rate'], $it['discount_rate'], (int) $it['taxable_amount'], $it['gst_rate'], (int) $it['cgst'], (int) $it['sgst'], (int) $it['igst'], (int) $it['cess'], (int) $it['total']]);
            nb_stock_move($pdo, $bid, (int) $it['product_id'], -(float) $it['quantity'], 'Invoice Restored', 'invoice', $newId, $r['invoice_date'] ?? $trashRow['doc_date'], $no);
        }
    } elseif ($src === 'quotation') {
        $no = (!empty($r['number']) && !nb_one($pdo, "SELECT id FROM quotations WHERE business_id=? AND number=?", [$bid, $r['number']]))
            ? $r['number'] : nb_next_number($pdo, $bid, 'quotation');
        nb_run(
            $pdo,
            "INSERT INTO quotations (business_id, customer_id, number, quotation_date, valid_until, status, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            [$bid, $r['customer_id'], $no, $r['quotation_date'] ?? $trashRow['doc_date'], $r['valid_until'] ?? null, $r['status'] ?? 'Draft', (int) ($r['taxable_total'] ?? 0), (int) ($r['cgst_total'] ?? 0), (int) ($r['sgst_total'] ?? 0), (int) ($r['igst_total'] ?? 0), (int) ($r['cess_total'] ?? 0), (int) ($r['grand_total'] ?? 0), $r['notes'] ?? '']
        );
        $newId = (int) $pdo->lastInsertId();
        foreach ($items as $it) {
            nb_run($pdo, "INSERT INTO quotation_items (quotation_id, product_id, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [$newId, $it['product_id'], $it['quantity'], $it['unit'], (int) $it['rate'], $it['discount_rate'], (int) $it['taxable_amount'], $it['gst_rate'], (int) $it['cgst'], (int) $it['sgst'], (int) $it['igst'], (int) $it['cess'], (int) $it['total']]);
        }
    } elseif ($src === 'purchase') {
        $no = (!empty($r['number']) && !nb_one($pdo, "SELECT id FROM purchases WHERE business_id=? AND number=?", [$bid, $r['number']]))
            ? $r['number'] : nb_next_number($pdo, $bid, 'purchase');
        nb_run(
            $pdo,
            "INSERT INTO purchases (business_id, supplier_id, number, supplier_invoice_number, purchase_date, due_date, status, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, paid_amount, notes)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
            [$bid, $r['supplier_id'], $no, $r['supplier_invoice_number'] ?? null, $r['purchase_date'] ?? $trashRow['doc_date'], $r['due_date'] ?? null, $r['status'] ?? 'Unpaid', (int) ($r['taxable_total'] ?? 0), (int) ($r['cgst_total'] ?? 0), (int) ($r['sgst_total'] ?? 0), (int) ($r['igst_total'] ?? 0), (int) ($r['cess_total'] ?? 0), (int) ($r['grand_total'] ?? 0), (int) ($r['paid_amount'] ?? 0), $r['notes'] ?? '']
        );
        $newId = (int) $pdo->lastInsertId();
        foreach ($items as $it) {
            nb_run($pdo, "INSERT INTO purchase_items (purchase_id, product_id, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [$newId, $it['product_id'], $it['quantity'], $it['unit'], (int) $it['rate'], $it['discount_rate'], (int) $it['taxable_amount'], $it['gst_rate'], (int) $it['cgst'], (int) $it['sgst'], (int) $it['igst'], (int) $it['cess'], (int) $it['total']]);
            nb_stock_move($pdo, $bid, (int) $it['product_id'], (float) $it['quantity'], 'Purchase Restored', 'purchase', $newId, $r['purchase_date'] ?? $trashRow['doc_date'], $no);
        }
    }

    nb_run($pdo, "DELETE FROM deleted_documents WHERE id = ? AND business_id = ?", [$trashRow['id'], $bid]);
}
