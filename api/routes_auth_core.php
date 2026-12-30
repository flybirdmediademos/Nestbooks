<?php
/**
 * Auth, Business, Uploads, Bootstrap, Dashboard, Reports, Masters Routes
 */

function handle_auth_and_core_routes(PDO $pdo, string $method, string $path, array $qs, array $ctx): bool {
    $bid = (int) $ctx['bid'];
    $session = $ctx['session'];

    if ($method === 'GET' && in_array($path, ['/api/health', '/api', '/api/'], true)) {
        nb_send(200, ['ok' => true, 'status' => 'ok', 'app' => 'Nest Books', 'version' => '1.0.0', 'environment' => APP_ENV, 'backend' => 'php-mysql']);
    }

    if ($method === 'POST' && $path === '/api/auth/login') {
        $b = nb_json_body();
        $identifier = trim((string) ($b['identifier'] ?? $b['email'] ?? $b['mobile'] ?? ''));
        $password = (string) ($b['password'] ?? '');
        if ($identifier === '' || $password === '') {
            nb_send(400, ['error' => 'Email or mobile and password are required.']);
        }
        $user = nb_one($pdo, "SELECT * FROM users WHERE lower(email)=lower(?) OR mobile=? LIMIT 1", [$identifier, $identifier]);
        if (!$user || !(int) $user['active'] || !nb_verify_password($password, (string) $user['password_hash'])) {
            nb_send(401, ['error' => 'Invalid credentials.']);
        }
        $token = bin2hex(random_bytes(32));
        $expiresAt = gmdate('c', time() + 30 * 86400);
        nb_run($pdo, "INSERT INTO auth_sessions (token, user_id, business_id, expires_at) VALUES (?, ?, ?, ?)", [$token, $user['id'], $user['business_id'], $expiresAt]);
        $biz = nb_one($pdo, "SELECT * FROM businesses WHERE id=?", [$user['business_id']]);
        nb_send(200, [
            'token' => $token,
            'expires_at' => $expiresAt,
            'user' => [
                'id' => (int) $user['id'], 'name' => $user['name'], 'email' => $user['email'],
                'mobile' => $user['mobile'], 'role' => $user['role'], 'business_id' => (int) $user['business_id']
            ],
            'business' => $biz
        ]);
    }

    if ($method === 'POST' && $path === '/api/auth/register') {
        $b = nb_json_body();
        $name = trim((string) ($b['name'] ?? ''));
        $email = trim((string) ($b['email'] ?? ''));
        $mobile = trim((string) ($b['mobile'] ?? ''));
        $pw = (string) ($b['password'] ?? '');
        if ($name === '' || ($email === '' && $mobile === '') || strlen($pw) < 6) {
            nb_send(400, ['error' => 'Name, email/mobile and password (min 6 chars) are required.']);
        }
        if ($email !== '' && nb_one($pdo, "SELECT id FROM users WHERE lower(email)=lower(?)", [$email])) {
            nb_send(400, ['error' => 'Email already registered.']);
        }
        if ($mobile !== '' && nb_one($pdo, "SELECT id FROM users WHERE mobile=?", [$mobile])) {
            nb_send(400, ['error' => 'Mobile already registered.']);
        }

        $pdo->beginTransaction();
        try {
            $bizName = trim((string) ($b['business_name'] ?? ''));
            $regBid = $bid;
            if ($bizName !== '') {
                nb_run($pdo, "INSERT INTO businesses (name, trade_name, state, phone, email) VALUES (?, ?, ?, ?, ?)", [$bizName, $bizName, trim((string) ($b['state'] ?? 'Maharashtra')), $mobile ?: null, $email ?: null]);
                $regBid = (int) $pdo->lastInsertId();
            }
            nb_run($pdo, "INSERT INTO users (business_id, name, email, mobile, password_hash, role, active) VALUES (?, ?, ?, ?, ?, 'Owner', 1)", [$regBid, $name, $email ?: null, $mobile ?: null, nb_hash_password($pw)]);
            $uid = (int) $pdo->lastInsertId();
            $token = bin2hex(random_bytes(32));
            $expiresAt = gmdate('c', time() + 30 * 86400);
            nb_run($pdo, "INSERT INTO auth_sessions (token, user_id, business_id, expires_at) VALUES (?, ?, ?, ?)", [$token, $uid, $regBid, $expiresAt]);
            $pdo->commit();
            nb_send(201, [
                'token' => $token,
                'expires_at' => $expiresAt,
                'user' => ['id' => $uid, 'name' => $name, 'email' => $email ?: null, 'mobile' => $mobile ?: null, 'role' => 'Owner', 'business_id' => $regBid],
                'business' => nb_one($pdo, "SELECT * FROM businesses WHERE id=?", [$regBid])
            ]);
        } catch (Throwable $e) {
            $pdo->rollBack();
            nb_send(400, ['error' => $e->getMessage()]);
        }
    }

    if ($method === 'GET' && $path === '/api/auth/me') {
        $u = $session ?: nb_one($pdo, "SELECT id user_id, name, email, mobile, role, business_id FROM users ORDER BY id LIMIT 1");
        nb_send(200, [
            'authenticated' => (bool) $session,
            'user' => $u ? ['id' => (int) ($u['user_id'] ?? $u['id']), 'name' => $u['name'], 'email' => $u['email'], 'mobile' => $u['mobile'], 'role' => $u['role'], 'business_id' => (int) ($u['business_id'] ?? $bid)] : null,
            'business' => nb_one($pdo, "SELECT * FROM businesses WHERE id=?", [$bid]),
            'businesses' => nb_all($pdo, "SELECT id, name, state, gstin, logo_url FROM businesses ORDER BY id")
        ]);
    }

    if ($method === 'POST' && $path === '/api/auth/change-password') {
        if (!$session) {
            nb_send(401, ['error' => 'Sign in to change password.']);
        }
        $b = nb_json_body();
        $cur = (string) ($b['current_password'] ?? '');
        $next = (string) ($b['new_password'] ?? '');
        if (strlen($next) < 6) {
            nb_send(400, ['error' => 'New password must be at least 6 characters.']);
        }
        $u = nb_one($pdo, "SELECT * FROM users WHERE id=?", [$session['user_id']]);
        if (!$u || !nb_verify_password($cur, (string) $u['password_hash'])) {
            nb_send(400, ['error' => 'Current password is incorrect.']);
        }
        nb_run($pdo, "UPDATE users SET password_hash=? WHERE id=?", [nb_hash_password($next), $u['id']]);
        nb_send(200, ['ok' => true]);
    }

    if ($method === 'POST' && $path === '/api/auth/logout') {
        if ($session) {
            nb_run($pdo, "DELETE FROM auth_sessions WHERE token=?", [$session['token']]);
        }
        nb_send(200, ['ok' => true]);
    }

    if ($method === 'POST' && $path === '/api/auth/switch-business') {
        $b = nb_json_body();
        $targetBid = (int) ($b['business_id'] ?? 0);
        $target = nb_one($pdo, "SELECT * FROM businesses WHERE id=?", [$targetBid]);
        if (!$target) {
            nb_send(404, ['error' => 'Business not found.']);
        }
        if ($session) {
            nb_run($pdo, "UPDATE auth_sessions SET business_id=? WHERE token=?", [$targetBid, $session['token']]);
        }
        nb_send(200, ['ok' => true, 'business' => $target]);
    }

    if ($method === 'POST' && $path === '/api/businesses') {
        $b = nb_json_body();
        $name = trim((string) ($b['name'] ?? ''));
        if ($name === '') {
            nb_send(400, ['error' => 'Business name is required.']);
        }
        nb_run($pdo, "INSERT INTO businesses (name, trade_name, gstin, pan, business_type, address, state, phone, email, website, bank_details, upi_id, invoice_prefix, financial_year) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [
            $name, $name, $b['gstin'] ?? null, $b['pan'] ?? null, $b['business_type'] ?? 'Proprietorship',
            $b['address'] ?? null, $b['state'] ?? 'Maharashtra', $b['phone'] ?? null, $b['email'] ?? null,
            $b['website'] ?? null, $b['bank_details'] ?? null, $b['upi_id'] ?? null,
            $b['invoice_prefix'] ?? 'INV', $b['financial_year'] ?? '2026-2027'
        ]);
        $newId = (int) $pdo->lastInsertId();
        nb_send(201, ['id' => $newId, 'business' => nb_one($pdo, "SELECT * FROM businesses WHERE id=?", [$newId])]);
    }

    if ($method === 'POST' && $path === '/api/uploads') {
        $b = nb_json_body();
        $dataUrl = (string) ($b['dataBase64'] ?? $b['data'] ?? '');
        if ($dataUrl === '') {
            nb_send(400, ['error' => 'Missing image/file data.']);
        }
        $ext = 'png';
        if (preg_match('/^data:image\/(png|jpe?g|webp|gif);base64,(.+)$/si', $dataUrl, $m)) {
            $ext = strtolower($m[1]) === 'jpeg' ? 'jpg' : strtolower($m[1]);
            $raw = base64_decode($m[2], true);
        } else {
            $raw = base64_decode($dataUrl, true);
        }
        if ($raw === false || strlen($raw) === 0 || strlen($raw) > 5 * 1024 * 1024) {
            nb_send(400, ['error' => 'Invalid file or exceeds 5MB limit.']);
        }
        $folder = preg_replace('/[^a-zA-Z0-9_-]/', '', (string) ($b['folder'] ?? 'misc')) ?: 'misc';
        $uploadRoot = dirname(__DIR__) . '/uploads';
        $dir = $uploadRoot . '/' . $folder;
        if (!is_dir($dir)) {
            @mkdir($dir, 0755, true);
        }
        $htFile = $uploadRoot . '/.htaccess';
        if (!is_file($htFile)) {
            @file_put_contents($htFile, "<FilesMatch \"\\.php$\">\n  Deny from all\n</FilesMatch>\nOptions -Indexes\n");
        }
        $fname = 'nb_' . time() . '_' . bin2hex(random_bytes(4)) . '.' . $ext;
        file_put_contents($dir . '/' . $fname, $raw);
        nb_send(201, ['url' => '/uploads/' . $folder . '/' . $fname]);
    }

    if ($method === 'GET' && $path === '/api/bootstrap') {
        $fmt = nb_one($pdo, "SELECT * FROM format_settings WHERE business_id=?", [$bid])
            ?: ['business_id' => $bid, 'comma_format' => '10,00,000', 'currency_format' => '₹', 'date_format' => 'DD-MM-YYYY'];
        nb_send(200, [
            'business' => nb_one($pdo, "SELECT * FROM businesses WHERE id=?", [$bid]),
            'businesses' => nb_all($pdo, "SELECT id, name, state, gstin, logo_url FROM businesses ORDER BY id"),
            'customers' => nb_all($pdo, "SELECT id, name, state, billing_state_code, pan, gstin, phone, email, city, pincode, billing_address, shipping_address, shipping_state, shipping_state_code, same_as_billing FROM customers WHERE business_id=? AND active=1 ORDER BY name", [$bid]),
            'suppliers' => nb_all($pdo, "SELECT id, name, state, gstin, phone, email, address FROM suppliers WHERE business_id=? AND active=1 ORDER BY name", [$bid]),
            'products' => nb_map_rows(nb_all($pdo, "SELECT id, name, sku, hsn_sac, gst_rate, sale_price, purchase_price, primary_unit, current_stock, minimum_stock FROM products WHERE business_id=? AND active=1 ORDER BY name", [$bid]), ['sale_price', 'purchase_price']),
            'categories' => nb_all($pdo, "SELECT * FROM categories WHERE business_id=? ORDER BY sort_order, name", [$bid]),
            'format_settings' => $fmt,
            'current_user' => $session ? ['id' => (int) $session['user_id'], 'name' => $session['name'], 'email' => $session['email'], 'mobile' => $session['mobile'], 'role' => $session['role']] : null
        ]);
    }

    if ($method === 'GET' && $path === '/api/search') {
        $qRaw = trim((string) ($qs['q'] ?? ''));
        if ($qRaw === '') {
            nb_send(200, []);
        }
        $like = '%' . $qRaw . '%';
        $res = array_merge(
            nb_all($pdo, "SELECT 'Invoice' type, number title, invoice_date date, grand_total amount, status FROM invoices WHERE business_id=? AND number LIKE ? ORDER BY id DESC LIMIT 15", [$bid, $like]),
            nb_all($pdo, "SELECT 'Purchase' type, number title, purchase_date date, grand_total amount, status FROM purchases WHERE business_id=? AND number LIKE ? ORDER BY id DESC LIMIT 15", [$bid, $like]),
            nb_all($pdo, "SELECT 'Customer' type, name title, created_at date, opening_balance amount, IF(active=1,'Active','Inactive') status FROM customers WHERE business_id=? AND name LIKE ? ORDER BY id DESC LIMIT 15", [$bid, $like]),
            nb_all($pdo, "SELECT 'Vendor' type, name title, created_at date, opening_balance amount, IF(active=1,'Active','Inactive') status FROM suppliers WHERE business_id=? AND name LIKE ? ORDER BY id DESC LIMIT 15", [$bid, $like]),
            nb_all($pdo, "SELECT 'Product' type, name title, created_at date, sale_price amount, IF(active=1,'Active','Inactive') status FROM products WHERE business_id=? AND name LIKE ? ORDER BY id DESC LIMIT 15", [$bid, $like])
        );
        nb_send(200, nb_map_rows($res, ['amount']));
    }

    if ($method === 'GET' && $path === '/api/dashboard') {
        $from = (string) ($qs['from'] ?? '1900-01-01');
        $to = (string) ($qs['to'] ?? '2999-12-31');
        $todayStr = nb_today();

        $sales = nb_amount((nb_one($pdo, "SELECT COALESCE(SUM(grand_total),0) v FROM invoices WHERE business_id=? AND invoice_date BETWEEN ? AND ?", [$bid, $from, $to])['v'] ?? 0));
        $purchases = nb_amount((nb_one($pdo, "SELECT COALESCE(SUM(grand_total),0) v FROM purchases WHERE business_id=? AND purchase_date BETWEEN ? AND ?", [$bid, $from, $to])['v'] ?? 0));
        $expenses = nb_amount((nb_one($pdo, "SELECT COALESCE(SUM(amount + gst_amount),0) v FROM expenses WHERE business_id=? AND expense_date BETWEEN ? AND ?", [$bid, $from, $to])['v'] ?? 0));
        $cashIn = nb_amount((nb_one($pdo, "SELECT COALESCE(SUM(amount),0) v FROM payments WHERE business_id=? AND party_type='customer' AND payment_date BETWEEN ? AND ?", [$bid, $from, $to])['v'] ?? 0));
        $cashOut = nb_amount((nb_one($pdo, "SELECT COALESCE(SUM(amount),0) v FROM payments WHERE business_id=? AND party_type='supplier' AND payment_date BETWEEN ? AND ?", [$bid, $from, $to])['v'] ?? 0));

        $receivables = nb_amount((nb_one($pdo, "SELECT COALESCE(SUM(grand_total - paid_amount),0) v FROM invoices WHERE business_id=?", [$bid])['v'] ?? 0));
        $receivablesOverdue = nb_amount((nb_one($pdo, "SELECT COALESCE(SUM(GREATEST(0, grand_total - paid_amount)),0) v FROM invoices WHERE business_id=? AND due_date IS NOT NULL AND due_date != '' AND due_date < ? AND grand_total > paid_amount", [$bid, $todayStr])['v'] ?? 0));
        $receivablesCurrent = max(0, round($receivables - $receivablesOverdue, 2));

        $payables = nb_amount((nb_one($pdo, "SELECT COALESCE(SUM(grand_total - paid_amount),0) v FROM purchases WHERE business_id=?", [$bid])['v'] ?? 0));
        $payablesOverdue = nb_amount((nb_one($pdo, "SELECT COALESCE(SUM(GREATEST(0, grand_total - paid_amount)),0) v FROM purchases WHERE business_id=? AND due_date IS NOT NULL AND due_date != '' AND due_date < ? AND grand_total > paid_amount", [$bid, $todayStr])['v'] ?? 0));
        $payablesCurrent = max(0, round($payables - $payablesOverdue, 2));

        $bankBalance = nb_amount((nb_one($pdo, "SELECT COALESCE(SUM(current_balance),0) v FROM bank_accounts WHERE business_id=? AND active=1 AND account_type='Bank'", [$bid])['v'] ?? 0));
        $cashBalance = nb_amount((nb_one($pdo, "SELECT COALESCE(SUM(current_balance),0) v FROM bank_accounts WHERE business_id=? AND active=1 AND account_type='Cash'", [$bid])['v'] ?? 0));
        $cashBankTotal = round($bankBalance + $cashBalance, 2);

        $gstOut = (int) (nb_one($pdo, "SELECT COALESCE(SUM(cgst_total+sgst_total+igst_total+cess_total),0) v FROM invoices WHERE business_id=? AND invoice_date BETWEEN ? AND ?", [$bid, $from, $to])['v'] ?? 0);
        $gstIn = (int) (nb_one($pdo, "SELECT COALESCE(SUM(cgst_total+sgst_total+igst_total+cess_total),0) v FROM purchases WHERE business_id=? AND purchase_date BETWEEN ? AND ?", [$bid, $from, $to])['v'] ?? 0);
        $gstCollected = nb_amount($gstOut);
        $gstPaid = nb_amount($gstIn);
        $gstToPay = max(0, round($gstCollected - $gstPaid, 2));

        $monthlyRaw = nb_all(
            $pdo,
            "SELECT ym, SUM(sales) sales, SUM(purchases) purchases, SUM(collections) collections, SUM(expenses) expenses FROM (
                SELECT LEFT(invoice_date,7) ym, grand_total sales, 0 purchases, 0 collections, 0 expenses FROM invoices WHERE business_id=? AND invoice_date BETWEEN ? AND ?
                UNION ALL SELECT LEFT(purchase_date,7), 0, grand_total, 0, 0 FROM purchases WHERE business_id=? AND purchase_date BETWEEN ? AND ?
                UNION ALL SELECT LEFT(payment_date,7), 0, 0, amount, 0 FROM payments WHERE business_id=? AND party_type='customer' AND payment_date BETWEEN ? AND ?
                UNION ALL SELECT LEFT(expense_date,7), 0, 0, 0, amount+gst_amount FROM expenses WHERE business_id=? AND expense_date BETWEEN ? AND ?
             ) t GROUP BY ym ORDER BY ym DESC LIMIT 12",
            [$bid, $from, $to, $bid, $from, $to, $bid, $from, $to, $bid, $from, $to]
        );
        $monthly = array_map(fn($r) => [
            'ym' => $r['ym'], 'sales' => nb_amount($r['sales']), 'purchases' => nb_amount($r['purchases']),
            'collections' => nb_amount($r['collections']), 'expenses' => nb_amount($r['expenses'])
        ], array_reverse($monthlyRaw));

        $outRec = array_map(function ($r) {
            $r['grand_total'] = nb_amount($r['grand_total']);
            $r['paid_amount'] = nb_amount($r['paid_amount']);
            $r['balance'] = max(0, round($r['grand_total'] - $r['paid_amount'], 2));
            return $r;
        }, nb_all($pdo, "SELECT i.id, i.number, i.due_date, i.grand_total, i.paid_amount, c.name customer_name FROM invoices i JOIN customers c ON c.id=i.customer_id WHERE i.business_id=? AND i.grand_total > i.paid_amount AND i.status != 'Cancelled' ORDER BY i.id DESC LIMIT 20", [$bid]));

        $outPay = array_map(function ($r) {
            $r['grand_total'] = nb_amount($r['grand_total']);
            $r['paid_amount'] = nb_amount($r['paid_amount']);
            $r['balance'] = max(0, round($r['grand_total'] - $r['paid_amount'], 2));
            return $r;
        }, nb_all($pdo, "SELECT p.id, p.number, p.purchase_date, p.grand_total, p.paid_amount, s.name supplier_name FROM purchases p JOIN suppliers s ON s.id=p.supplier_id WHERE p.business_id=? AND p.grand_total > p.paid_amount ORDER BY p.id DESC LIMIT 20", [$bid]));

        nb_send(200, [
            'cards' => [
                'totalSales' => $sales, 'totalPurchases' => $purchases, 'totalExpenses' => $expenses,
                'receivables' => $receivables, 'payables' => $payables, 'cashIn' => $cashIn, 'cashOut' => $cashOut,
                'receivablesCurrent' => $receivablesCurrent, 'receivablesOverdue' => $receivablesOverdue,
                'payablesCurrent' => $payablesCurrent, 'payablesOverdue' => $payablesOverdue,
                'bankBalance' => $bankBalance, 'cashBalance' => $cashBalance, 'cashBankTotal' => $cashBankTotal,
                'gstCollected' => $gstCollected, 'gstPaid' => $gstPaid, 'gstToPay' => $gstToPay, 'totalCollections' => $cashIn,
                'profit' => round($sales - $purchases - $expenses, 2), 'outstanding' => round($receivables + $payables, 2),
                'totalCustomers' => (int) nb_one($pdo, "SELECT COUNT(*) v FROM customers WHERE business_id=?", [$bid])['v'],
                'totalSuppliers' => (int) nb_one($pdo, "SELECT COUNT(*) v FROM suppliers WHERE business_id=?", [$bid])['v'],
                'totalProducts' => (int) nb_one($pdo, "SELECT COUNT(*) v FROM products WHERE business_id=?", [$bid])['v'],
                'lowStock' => (int) nb_one($pdo, "SELECT COUNT(*) v FROM products WHERE business_id=? AND current_stock <= minimum_stock", [$bid])['v'],
                'gstPayable' => nb_amount($gstOut - $gstIn)
            ],
            'kpis' => [
                'receivables' => $receivables, 'payables' => $payables, 'cash_bank' => $cashBankTotal,
                'gst_payable' => $gstToPay, 'sales' => $sales, 'purchases' => $purchases,
                'collections' => $cashIn, 'expenses' => $expenses
            ],
            'monthly' => $monthly,
            'trend' => $monthly,
            'outstanding_receivables' => $outRec,
            'outstanding_payables' => $outPay,
            'recent' => nb_map_rows(nb_all($pdo, "SELECT * FROM ledger_entries WHERE business_id=? ORDER BY id DESC LIMIT 10", [$bid]), ['debit', 'credit', 'balance'])
        ]);
    }

    if ($method === 'GET' && $path === '/api/reports/gst') {
        $from = (string) ($qs['from'] ?? '1900-01-01');
        $to = (string) ($qs['to'] ?? '2999-12-31');
        $out = nb_one($pdo, "SELECT COALESCE(SUM(cgst_total),0) cgst, COALESCE(SUM(sgst_total),0) sgst, COALESCE(SUM(igst_total),0) igst, COALESCE(SUM(cess_total),0) cess FROM invoices WHERE business_id=? AND invoice_date BETWEEN ? AND ?", [$bid, $from, $to]);
        $in = nb_one($pdo, "SELECT COALESCE(SUM(cgst_total),0) cgst, COALESCE(SUM(sgst_total),0) sgst, COALESCE(SUM(igst_total),0) igst, COALESCE(SUM(cess_total),0) cess FROM purchases WHERE business_id=? AND purchase_date BETWEEN ? AND ?", [$bid, $from, $to]);
        nb_send(200, ['outward' => nb_map_money($out, ['cgst', 'sgst', 'igst', 'cess']), 'inward' => nb_map_money($in, ['cgst', 'sgst', 'igst', 'cess'])]);
    }

    if ($method === 'GET' && preg_match('/^\/api\/reports\/(sales|purchases|stock|profit|outstanding)$/', $path, $rm)) {
        $rt = $rm[1];
        if ($rt === 'sales') {
            nb_send(200, nb_map_rows(nb_all($pdo, "SELECT i.*, c.name customer_name FROM invoices i JOIN customers c ON c.id=i.customer_id WHERE i.business_id=? ORDER BY i.id DESC", [$bid]), ['grand_total', 'taxable_total', 'paid_amount']));
        } elseif ($rt === 'purchases') {
            nb_send(200, nb_map_rows(nb_all($pdo, "SELECT p.*, s.name supplier_name FROM purchases p JOIN suppliers s ON s.id=p.supplier_id WHERE p.business_id=? ORDER BY p.id DESC", [$bid]), ['grand_total', 'taxable_total', 'paid_amount']));
        } elseif ($rt === 'stock') {
            $prods = nb_map_rows(nb_all($pdo, "SELECT id, name, hsn_sac, primary_unit, current_stock, purchase_price, sale_price FROM products WHERE business_id=? AND active=1 ORDER BY name", [$bid]), ['purchase_price', 'sale_price']);
            foreach ($prods as &$p) {
                $p['stock_value'] = round(((float) $p['current_stock']) * ((float) ($p['purchase_price'] ?: $p['sale_price'])), 2);
            }
            nb_send(200, $prods);
        } elseif ($rt === 'outstanding') {
            $recs = nb_map_rows(nb_all($pdo, "SELECT i.number, i.invoice_date, c.name customer_name, i.grand_total, i.paid_amount, (i.grand_total - i.paid_amount) balance, i.status FROM invoices i JOIN customers c ON c.id=i.customer_id WHERE i.business_id=? AND i.grand_total > i.paid_amount ORDER BY i.id DESC", [$bid]), ['grand_total', 'paid_amount', 'balance']);
            nb_send(200, $recs);
        } else {
            $s = nb_amount((nb_one($pdo, "SELECT COALESCE(SUM(grand_total),0) v FROM invoices WHERE business_id=?", [$bid])['v'] ?? 0));
            $p = nb_amount((nb_one($pdo, "SELECT COALESCE(SUM(grand_total),0) v FROM purchases WHERE business_id=?", [$bid])['v'] ?? 0));
            $e = nb_amount((nb_one($pdo, "SELECT COALESCE(SUM(amount+gst_amount),0) v FROM expenses WHERE business_id=?", [$bid])['v'] ?? 0));
            nb_send(200, [
                ['label' => 'Total Sales', 'profit' => $s],
                ['label' => 'Total Purchases', 'profit' => -$p],
                ['label' => 'Total Expenses', 'profit' => -$e],
                ['label' => 'Net Profit', 'profit' => round($s - $p - $e, 2)]
            ]);
        }
    }

    if ($method === 'GET' && $path === '/api/tax-settings') {
        nb_send(200, nb_one($pdo, "SELECT gstin, pan, invoice_autosync, tax_inclusive_default, terms_conditions FROM businesses WHERE id=?", [$bid]) ?: []);
    }
    if ($method === 'PUT' && $path === '/api/tax-settings') {
        $b = nb_json_body();
        $cur = nb_one($pdo, "SELECT * FROM businesses WHERE id=?", [$bid]);
        nb_run($pdo, "UPDATE businesses SET gstin=?, pan=?, invoice_autosync=?, tax_inclusive_default=?, terms_conditions=? WHERE id=?", [
            $b['gstin'] ?? $cur['gstin'], $b['pan'] ?? $cur['pan'],
            array_key_exists('invoice_autosync', $b) ? ((int) (bool) $b['invoice_autosync']) : $cur['invoice_autosync'],
            array_key_exists('tax_inclusive_default', $b) ? ((int) (bool) $b['tax_inclusive_default']) : $cur['tax_inclusive_default'],
            $b['terms_conditions'] ?? $cur['terms_conditions'], $bid
        ]);
        nb_send(200, ['ok' => true]);
    }
    if ($method === 'PUT' && $path === '/api/business') {
        $b = nb_json_body();
        $cur = nb_one($pdo, "SELECT * FROM businesses WHERE id=?", [$bid]);
        $holder = array_key_exists('bank_account_holder', $b) ? $b['bank_account_holder'] : ($cur['bank_account_holder'] ?? null);
        $accNo = array_key_exists('bank_account_number', $b) ? $b['bank_account_number'] : ($cur['bank_account_number'] ?? null);
        $ifsc = array_key_exists('bank_ifsc', $b) ? $b['bank_ifsc'] : ($cur['bank_ifsc'] ?? null);
        $bName = array_key_exists('bank_name', $b) ? $b['bank_name'] : ($cur['bank_name'] ?? null);
        $bBranch = array_key_exists('bank_branch', $b) ? $b['bank_branch'] : ($cur['bank_branch'] ?? null);
        $bankDetails = $b['bank_details'] ?? $cur['bank_details'];
        if (array_key_exists('bank_account_number', $b) || array_key_exists('bank_account_holder', $b) || array_key_exists('bank_ifsc', $b) || array_key_exists('bank_name', $b) || array_key_exists('bank_branch', $b)) {
            $parts = array_filter([
                $holder ? "Holder: {$holder}" : '',
                $accNo ? "Account: {$accNo}" : '',
                $ifsc ? "IFSC: " . strtoupper((string) $ifsc) : '',
                $bName ? "Bank: {$bName}" : '',
                $bBranch ? "Branch: {$bBranch}" : '',
            ]);
            if (!empty($parts)) {
                $bankDetails = implode("\n", $parts);
            }
        }
        nb_run($pdo, "UPDATE businesses SET name=?, gstin=?, pan=?, business_type=?, address=?, city=?, state=?, state_code=?, pincode=?, phone=?, email=?, website=?, bank_details=?, bank_account_holder=?, bank_account_number=?, bank_ifsc=?, bank_name=?, bank_branch=?, upi_id=?, invoice_prefix=?, financial_year=?, logo_url=?, terms_conditions=? WHERE id=?", [
            $b['name'] ?? $cur['name'], $b['gstin'] ?? $cur['gstin'], $b['pan'] ?? $cur['pan'], $b['business_type'] ?? $cur['business_type'],
            $b['address'] ?? $cur['address'], array_key_exists('city', $b) ? $b['city'] : ($cur['city'] ?? null),
            $b['state'] ?? $cur['state'], array_key_exists('state_code', $b) ? $b['state_code'] : ($cur['state_code'] ?? null),
            array_key_exists('pincode', $b) ? $b['pincode'] : ($cur['pincode'] ?? null),
            $b['phone'] ?? $cur['phone'], $b['email'] ?? $cur['email'],
            $b['website'] ?? $cur['website'], $bankDetails, $holder, $accNo, $ifsc ? strtoupper((string) $ifsc) : null, $bName, $bBranch,
            $b['upi_id'] ?? $cur['upi_id'], $b['invoice_prefix'] ?? $cur['invoice_prefix'], $b['financial_year'] ?? $cur['financial_year'],
            $b['logo_url'] ?? $cur['logo_url'], $b['terms_conditions'] ?? $cur['terms_conditions'], $bid
        ]);
        nb_send(200, ['ok' => true, 'business' => nb_one($pdo, "SELECT * FROM businesses WHERE id=?", [$bid])]);
    }

    // Customers, Suppliers, Categories, Products
    if (in_array($path, ['/api/customers', '/api/suppliers', '/api/categories', '/api/products'], true)) {
        $tbl = substr($path, 5);
        $mf = $tbl === 'products' ? ['sale_price', 'purchase_price', 'wholesale_price', 'mrp'] : ['opening_balance', 'credit_limit'];
        if ($method === 'GET') {
            nb_send(200, nb_map_rows(nb_all($pdo, "SELECT * FROM {$tbl} WHERE business_id=? ORDER BY id DESC", [$bid]), $mf));
        }
        if ($method === 'POST') {
            $b = nb_json_body();
            if ($tbl === 'customers') {
                $sameAs = array_key_exists('same_as_billing', $b) ? ($b['same_as_billing'] ? 1 : 0) : 1;
                $billAddr = $b['billing_address'] ?? null;
                $billState = $b['state'] ?? 'Maharashtra';
                $billCode = $b['billing_state_code'] ?? null;
                $shipAddr = $sameAs ? $billAddr : ($b['shipping_address'] ?? $billAddr);
                $shipState = $sameAs ? $billState : ($b['shipping_state'] ?? $billState);
                $shipCode = $sameAs ? $billCode : ($b['shipping_state_code'] ?? $billCode);
                nb_run($pdo, "INSERT INTO customers (business_id, name, company, phone, email, gstin, pan, billing_address, shipping_address, state, billing_state_code, shipping_state, shipping_state_code, same_as_billing, city, pincode, opening_balance, credit_limit, payment_terms) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [
                    $bid, $b['name'], $b['company'] ?? null, $b['phone'] ?? null, $b['email'] ?? null, $b['gstin'] ?? null, $b['pan'] ?? null,
                    $billAddr, $shipAddr, $billState, $billCode, $shipState, $shipCode, $sameAs, $b['city'] ?? null, $b['pincode'] ?? null,
                    nb_money($b['opening_balance'] ?? 0), nb_money($b['credit_limit'] ?? 0), (int) ($b['payment_terms'] ?? 0)
                ]);
            } elseif ($tbl === 'suppliers') {
                nb_run($pdo, "INSERT INTO suppliers (business_id, name, company, phone, email, gstin, pan, address, city, state, pincode, opening_balance, payment_terms) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [
                    $bid, $b['name'], $b['company'] ?? null, $b['phone'] ?? null, $b['email'] ?? null, $b['gstin'] ?? null, $b['pan'] ?? null,
                    $b['address'] ?? null, $b['city'] ?? null, $b['state'] ?? 'Maharashtra', $b['pincode'] ?? null, nb_money($b['opening_balance'] ?? 0), (int) ($b['payment_terms'] ?? 0)
                ]);
            } elseif ($tbl === 'categories') {
                nb_run($pdo, "INSERT INTO categories (business_id, parent_id, name, sort_order) VALUES (?, ?, ?, ?)", [$bid, $b['parent_id'] ?: null, $b['name'], (int) ($b['sort_order'] ?? 0)]);
            } else {
                $opStock = (float) ($b['opening_stock'] ?? 0);
                nb_run($pdo, "INSERT INTO products (business_id, category_id, name, sku, product_code, barcode, description, hsn_sac, gst_rate, cess_rate, sale_price, purchase_price, wholesale_price, mrp, discount, primary_unit, secondary_unit, conversion_rate, opening_stock, current_stock, minimum_stock) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)", [
                    $bid, $b['category_id'] ?: null, $b['name'], $b['sku'] ?? null, $b['product_code'] ?? null, $b['barcode'] ?? null,
                    $b['description'] ?? null, $b['hsn_sac'] ?? null, (float) ($b['gst_rate'] ?? 0), (float) ($b['cess_rate'] ?? 0),
                    nb_money($b['sale_price'] ?? 0), nb_money($b['purchase_price'] ?? 0), nb_money($b['wholesale_price'] ?? 0), nb_money($b['mrp'] ?? 0),
                    (float) ($b['discount'] ?? 0), $b['primary_unit'] ?? 'PCS', $b['secondary_unit'] ?? null, (float) ($b['conversion_rate'] ?? 1),
                    $opStock, $opStock, (float) ($b['minimum_stock'] ?? 0)
                ]);
            }
            nb_send(201, ['id' => (int) $pdo->lastInsertId()]);
        }
    }

    if (preg_match('/^\/api\/(customers|suppliers|categories|products)\/(\d+)$/', $path, $mm)) {
        $tbl = $mm[1];
        $id = (int) $mm[2];
        if ($method === 'PUT') {
            $b = nb_json_body();
            if ($tbl === 'customers') {
                $sameAs = array_key_exists('same_as_billing', $b) ? ($b['same_as_billing'] ? 1 : 0) : 1;
                $billAddr = $b['billing_address'] ?? null;
                $billState = $b['state'] ?? null;
                $billCode = $b['billing_state_code'] ?? null;
                $shipAddr = $sameAs ? $billAddr : ($b['shipping_address'] ?? $billAddr);
                $shipState = $sameAs ? $billState : ($b['shipping_state'] ?? $billState);
                $shipCode = $sameAs ? $billCode : ($b['shipping_state_code'] ?? $billCode);
                nb_run($pdo, "UPDATE customers SET name=?, company=?, phone=?, email=?, gstin=?, pan=?, billing_address=?, shipping_address=?, state=?, billing_state_code=?, shipping_state=?, shipping_state_code=?, same_as_billing=?, city=?, pincode=?, credit_limit=?, payment_terms=?, active=? WHERE id=? AND business_id=?", [
                    $b['name'], $b['company'] ?? null, $b['phone'] ?? null, $b['email'] ?? null, $b['gstin'] ?? null, $b['pan'] ?? null,
                    $billAddr, $shipAddr, $billState, $billCode, $shipState, $shipCode, $sameAs, $b['city'] ?? null, $b['pincode'] ?? null,
                    nb_money($b['credit_limit'] ?? 0), (int) ($b['payment_terms'] ?? 0), (int) ($b['active'] ?? 1), $id, $bid
                ]);
            } elseif ($tbl === 'suppliers') {
                nb_run($pdo, "UPDATE suppliers SET name=?, company=?, phone=?, email=?, gstin=?, pan=?, address=?, city=?, state=?, pincode=?, payment_terms=?, active=? WHERE id=? AND business_id=?", [
                    $b['name'], $b['company'] ?? null, $b['phone'] ?? null, $b['email'] ?? null, $b['gstin'] ?? null, $b['pan'] ?? null,
                    $b['address'] ?? null, $b['city'] ?? null, $b['state'] ?? null, $b['pincode'] ?? null, (int) ($b['payment_terms'] ?? 0), (int) ($b['active'] ?? 1), $id, $bid
                ]);
            } elseif ($tbl === 'categories') {
                nb_run($pdo, "UPDATE categories SET name=?, sort_order=? WHERE id=? AND business_id=?", [$b['name'], (int) ($b['sort_order'] ?? 0), $id, $bid]);
            } else {
                nb_run($pdo, "UPDATE products SET name=?, sku=?, hsn_sac=?, gst_rate=?, cess_rate=?, sale_price=?, purchase_price=?, wholesale_price=?, mrp=?, primary_unit=?, minimum_stock=?, active=? WHERE id=? AND business_id=?", [
                    $b['name'], $b['sku'] ?? null, $b['hsn_sac'] ?? null, (float) ($b['gst_rate'] ?? 0), (float) ($b['cess_rate'] ?? 0),
                    nb_money($b['sale_price'] ?? 0), nb_money($b['purchase_price'] ?? 0), nb_money($b['wholesale_price'] ?? 0), nb_money($b['mrp'] ?? 0),
                    $b['primary_unit'] ?? 'PCS', (float) ($b['minimum_stock'] ?? 0), (int) ($b['active'] ?? 1), $id, $bid
                ]);
            }
            nb_send(200, ['ok' => true]);
        }
        if ($method === 'DELETE') {
            nb_run($pdo, "DELETE FROM {$tbl} WHERE id=? AND business_id=?", [$id, $bid]);
            nb_send(200, ['ok' => true, 'id' => $id]);
        }
    }

    return false;
}
