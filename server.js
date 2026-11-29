const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { URL } = require("node:url");
const { DatabaseSync } = require("node:sqlite");

const PORT = Number(process.env.PORT || 4173);
const ROOT = __dirname;
const PUBLIC = path.join(ROOT, "public");
const DATA = path.join(ROOT, "data");
const DB_FILE = path.join(DATA, "nest-books.sqlite");

fs.mkdirSync(DATA, { recursive: true });
const db = new DatabaseSync(DB_FILE);
db.exec("PRAGMA foreign_keys = ON");
db.exec("PRAGMA journal_mode = WAL");

const money = (value) => Math.round(Number(value || 0) * 100);
const amount = (paise) => Number(((paise || 0) / 100).toFixed(2));
const clean = (value) => value === undefined ? null : value;
const bind = (statement, method, params) => {
  if (Array.isArray(params)) return statement[method](...params.map(clean));
  const object = Object.fromEntries(Object.entries(params).map(([key, value]) => [key, clean(value)]));
  return statement[method](object);
};
const one = (sql, params = {}) => bind(db.prepare(sql), "get", params);
const all = (sql, params = {}) => bind(db.prepare(sql), "all", params);
const run = (sql, params = {}) => bind(db.prepare(sql), "run", params);

function tx(fn) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const result = fn();
    db.exec("COMMIT");
    return result;
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

function init() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS businesses (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      gstin TEXT,
      pan TEXT,
      business_type TEXT,
      address TEXT,
      state TEXT NOT NULL DEFAULT 'Tamil Nadu',
      phone TEXT,
      email TEXT,
      website TEXT,
      bank_details TEXT,
      upi_id TEXT,
      invoice_prefix TEXT NOT NULL DEFAULT 'INV',
      financial_year TEXT NOT NULL DEFAULT '2026-2027',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS customers (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      company TEXT,
      phone TEXT,
      email TEXT,
      gstin TEXT,
      pan TEXT,
      billing_address TEXT,
      shipping_address TEXT,
      state TEXT,
      opening_balance INTEGER NOT NULL DEFAULT 0,
      credit_limit INTEGER NOT NULL DEFAULT 0,
      payment_terms INTEGER NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_customers_business ON customers(business_id, name);
    CREATE TABLE IF NOT EXISTS suppliers (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      company TEXT,
      phone TEXT,
      email TEXT,
      gstin TEXT,
      pan TEXT,
      address TEXT,
      state TEXT,
      opening_balance INTEGER NOT NULL DEFAULT 0,
      payment_terms INTEGER NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_suppliers_business ON suppliers(business_id, name);
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      parent_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
      name TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      UNIQUE(business_id, name)
    );
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
      name TEXT NOT NULL,
      sku TEXT,
      product_code TEXT,
      barcode TEXT,
      description TEXT,
      hsn_sac TEXT,
      gst_rate REAL NOT NULL DEFAULT 0,
      cess_rate REAL NOT NULL DEFAULT 0,
      sale_price INTEGER NOT NULL DEFAULT 0,
      purchase_price INTEGER NOT NULL DEFAULT 0,
      wholesale_price INTEGER NOT NULL DEFAULT 0,
      mrp INTEGER NOT NULL DEFAULT 0,
      discount REAL NOT NULL DEFAULT 0,
      primary_unit TEXT NOT NULL DEFAULT 'PCS',
      secondary_unit TEXT,
      conversion_rate REAL NOT NULL DEFAULT 1,
      opening_stock REAL NOT NULL DEFAULT 0,
      current_stock REAL NOT NULL DEFAULT 0,
      minimum_stock REAL NOT NULL DEFAULT 0,
      batch_tracking INTEGER NOT NULL DEFAULT 0,
      serial_tracking INTEGER NOT NULL DEFAULT 0,
      imei_tracking INTEGER NOT NULL DEFAULT 0,
      image_url TEXT,
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(business_id, sku)
    );
    CREATE INDEX IF NOT EXISTS idx_products_business ON products(business_id, name);
    CREATE TABLE IF NOT EXISTS document_counters (
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      document_type TEXT NOT NULL,
      prefix TEXT NOT NULL,
      next_number INTEGER NOT NULL DEFAULT 1,
      PRIMARY KEY (business_id, document_type)
    );
    CREATE TABLE IF NOT EXISTS invoices (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      customer_id INTEGER NOT NULL REFERENCES customers(id),
      number TEXT NOT NULL,
      invoice_date TEXT NOT NULL,
      due_date TEXT,
      payment_terms INTEGER NOT NULL DEFAULT 0,
      reference_number TEXT,
      salesperson TEXT,
      place_of_supply TEXT,
      status TEXT NOT NULL DEFAULT 'Unpaid',
      subtotal INTEGER NOT NULL,
      discount_total INTEGER NOT NULL,
      taxable_total INTEGER NOT NULL,
      cgst_total INTEGER NOT NULL,
      sgst_total INTEGER NOT NULL,
      igst_total INTEGER NOT NULL,
      cess_total INTEGER NOT NULL,
      grand_total INTEGER NOT NULL,
      paid_amount INTEGER NOT NULL DEFAULT 0,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(business_id, number)
    );
    CREATE INDEX IF NOT EXISTS idx_invoices_business ON invoices(business_id, invoice_date);
    CREATE TABLE IF NOT EXISTS invoice_items (
      id INTEGER PRIMARY KEY,
      invoice_id INTEGER NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,
      product_id INTEGER NOT NULL REFERENCES products(id),
      description TEXT,
      hsn_sac TEXT,
      quantity REAL NOT NULL,
      unit TEXT,
      rate INTEGER NOT NULL,
      discount_rate REAL NOT NULL DEFAULT 0,
      taxable_amount INTEGER NOT NULL,
      gst_rate REAL NOT NULL,
      cgst INTEGER NOT NULL,
      sgst INTEGER NOT NULL,
      igst INTEGER NOT NULL,
      cess INTEGER NOT NULL,
      total INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS purchases (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      supplier_id INTEGER NOT NULL REFERENCES suppliers(id),
      number TEXT NOT NULL,
      supplier_invoice_number TEXT,
      purchase_date TEXT NOT NULL,
      due_date TEXT,
      status TEXT NOT NULL DEFAULT 'Unpaid',
      taxable_total INTEGER NOT NULL,
      cgst_total INTEGER NOT NULL,
      sgst_total INTEGER NOT NULL,
      igst_total INTEGER NOT NULL,
      cess_total INTEGER NOT NULL,
      grand_total INTEGER NOT NULL,
      paid_amount INTEGER NOT NULL DEFAULT 0,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(business_id, number)
    );
    CREATE TABLE IF NOT EXISTS purchase_items (
      id INTEGER PRIMARY KEY,
      purchase_id INTEGER NOT NULL REFERENCES purchases(id) ON DELETE CASCADE,
      product_id INTEGER NOT NULL REFERENCES products(id),
      quantity REAL NOT NULL,
      unit TEXT,
      rate INTEGER NOT NULL,
      discount_rate REAL NOT NULL DEFAULT 0,
      taxable_amount INTEGER NOT NULL,
      gst_rate REAL NOT NULL,
      cgst INTEGER NOT NULL,
      sgst INTEGER NOT NULL,
      igst INTEGER NOT NULL,
      cess INTEGER NOT NULL,
      total INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS quotations (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      customer_id INTEGER NOT NULL REFERENCES customers(id),
      number TEXT NOT NULL,
      quotation_date TEXT NOT NULL,
      valid_until TEXT,
      status TEXT NOT NULL DEFAULT 'Draft',
      taxable_total INTEGER NOT NULL,
      cgst_total INTEGER NOT NULL,
      sgst_total INTEGER NOT NULL,
      igst_total INTEGER NOT NULL,
      cess_total INTEGER NOT NULL,
      grand_total INTEGER NOT NULL,
      converted_invoice_id INTEGER REFERENCES invoices(id),
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(business_id, number)
    );
    CREATE TABLE IF NOT EXISTS quotation_items (
      id INTEGER PRIMARY KEY,
      quotation_id INTEGER NOT NULL REFERENCES quotations(id) ON DELETE CASCADE,
      product_id INTEGER NOT NULL REFERENCES products(id),
      quantity REAL NOT NULL,
      unit TEXT,
      rate INTEGER NOT NULL,
      discount_rate REAL NOT NULL DEFAULT 0,
      taxable_amount INTEGER NOT NULL,
      gst_rate REAL NOT NULL,
      cgst INTEGER NOT NULL,
      sgst INTEGER NOT NULL,
      igst INTEGER NOT NULL,
      cess INTEGER NOT NULL,
      total INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS payments (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      party_type TEXT NOT NULL CHECK(party_type IN ('customer','supplier')),
      party_id INTEGER NOT NULL,
      document_type TEXT,
      document_id INTEGER,
      amount INTEGER NOT NULL,
      payment_date TEXT NOT NULL,
      payment_mode TEXT NOT NULL,
      reference TEXT,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      category TEXT NOT NULL,
      name TEXT NOT NULL,
      vendor TEXT,
      amount INTEGER NOT NULL,
      gst_amount INTEGER NOT NULL DEFAULT 0,
      payment_mode TEXT,
      expense_date TEXT NOT NULL,
      reference TEXT,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS inventory_transactions (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      product_id INTEGER NOT NULL REFERENCES products(id),
      transaction_date TEXT NOT NULL,
      type TEXT NOT NULL,
      reference_type TEXT,
      reference_id INTEGER,
      quantity_change REAL NOT NULL,
      stock_after REAL NOT NULL,
      reason TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS ledger_entries (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      party_type TEXT NOT NULL CHECK(party_type IN ('customer','supplier')),
      party_id INTEGER NOT NULL,
      entry_date TEXT NOT NULL,
      transaction_type TEXT NOT NULL,
      reference TEXT,
      debit INTEGER NOT NULL DEFAULT 0,
      credit INTEGER NOT NULL DEFAULT 0,
      balance INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS audit_logs (
      id INTEGER PRIMARY KEY,
      business_id INTEGER REFERENCES businesses(id),
      user_name TEXT NOT NULL DEFAULT 'System',
      action TEXT NOT NULL,
      module TEXT NOT NULL,
      record_id INTEGER,
      previous_value TEXT,
      new_value TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS module_records (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      module_key TEXT NOT NULL,
      title TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Active',
      amount INTEGER NOT NULL DEFAULT 0,
      record_date TEXT NOT NULL,
      notes TEXT,
      data TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_module_records_business ON module_records(business_id, module_key, record_date);
  `);

  try { db.exec("ALTER TABLE expenses ADD COLUMN tag TEXT"); } catch (e) {}
  try { db.exec("ALTER TABLE customers ADD COLUMN city TEXT"); } catch (e) {}
  try { db.exec("ALTER TABLE customers ADD COLUMN pincode TEXT"); } catch (e) {}
  try { db.exec("ALTER TABLE suppliers ADD COLUMN city TEXT"); } catch (e) {}
  try { db.exec("ALTER TABLE suppliers ADD COLUMN pincode TEXT"); } catch (e) {}

  if (!one("SELECT id FROM businesses LIMIT 1")) {
    const info = run(`INSERT INTO businesses (name, gstin, pan, address, state, phone, email, bank_details, upi_id)
      VALUES ('Nest Books Demo Business', '', '', 'Chennai', 'Tamil Nadu', '', '', '', '')`);
    const businessId = Number(info.lastInsertRowid);
    ["INV", "QUO", "PUR", "PO", "CN", "DN", "DC", "PRO"].forEach((prefix, index) => {
      const types = ["invoice", "quotation", "purchase", "purchase_order", "credit_note", "debit_note", "delivery_challan", "proforma"];
      run("INSERT INTO document_counters (business_id, document_type, prefix, next_number) VALUES (?, ?, ?, 1)", [businessId, types[index], prefix]);
    });
  }

  const bid = businessId();
  if (bid && !one("SELECT id FROM customers WHERE business_id = ? LIMIT 1", [bid])) {
    run(`INSERT INTO customers (business_id, name, company, phone, email, gstin, billing_address, city, state, pincode, opening_balance)
      VALUES (?, 'Cash Sale', 'Cash Sale', '', '', '', '', '', '', '', 0)`, [bid]);
    run(`INSERT INTO customers (business_id, name, company, phone, email, gstin, billing_address, city, state, pincode, opening_balance)
      VALUES (?, 'DEMO GST Register Party', 'DEMO GST Register Party', '', '', '22AAICGB226H1ZO', 'Second Floor 106/3 Avanti Vihar', 'Raipur', 'Chhattisgarh', '492001', 0)`, [bid]);
    run(`INSERT INTO customers (business_id, name, company, phone, email, gstin, billing_address, city, state, pincode, opening_balance)
      VALUES (?, 'Simhadri ice plant', 'Simhadri ice plant', '8185018777', '', 'URP', '', '', '', '', 11800)`, [bid]);
  } else if (bid) {
    try {
      run(`UPDATE customers SET gstin='', phone='', email='', billing_address='', city='', state='', pincode='' WHERE business_id=? AND name='Cash Sale'`, [bid]);
      run(`UPDATE customers SET gstin='22AAICGB226H1ZO', phone='', email='', billing_address='Second Floor 106/3 Avanti Vihar', city='Raipur', state='Chhattisgarh', pincode='492001' WHERE business_id=? AND name='DEMO GST Register Party'`, [bid]);
      run(`UPDATE customers SET gstin='URP', phone='8185018777', email='', billing_address='', city='', state='', pincode='' WHERE business_id=? AND name='Simhadri ice plant'`, [bid]);
    } catch (e) {}
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS chart_of_accounts (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      account_name TEXT NOT NULL,
      account_type TEXT NOT NULL,
      account_group TEXT NOT NULL,
      sub_accounts_count INTEGER NOT NULL DEFAULT 0,
      balance REAL NOT NULL DEFAULT 0,
      is_default INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_coa_business ON chart_of_accounts(business_id, account_type);
  `);

  if (bid && !one("SELECT id FROM chart_of_accounts WHERE business_id = ? LIMIT 1", [bid])) {
    const defaultAccounts = [
      { name: "Accounts Receivable (Sundry Debtors)", type: "Asset", group: "Current Asset", sub: 3 },
      { name: "Bank Accounts", type: "Asset", group: "Current Asset", sub: 0 },
      { name: "Cash In Hand", type: "Asset", group: "Current Asset", sub: 2 },
      { name: "Other Current Asset", type: "Asset", group: "Current Asset", sub: 0 },
      { name: "Stock in Hand", type: "Asset", group: "Current Asset", sub: 1 },
      { name: "TCS Receivable", type: "Asset", group: "Current Asset", sub: 0 },
      { name: "TDS Receivable", type: "Asset", group: "Current Asset", sub: 0 },
      { name: "Plant and Equipment", type: "Asset", group: "Fixed Asset", sub: 0 },
      { name: "Accounts Payable (Sundry Creditors)", type: "Liability", group: "Current Liability", sub: 2 },
      { name: "Duties and Taxes", type: "Liability", group: "Current Liability", sub: 0 },
      { name: "Other Current Liabilities", type: "Liability", group: "Current Liability", sub: 0 },
      { name: "Long Term Borrowings", type: "Liability", group: "Non-Current Liability", sub: 0 },
      { name: "Sales Account", type: "Income", group: "Direct Income", sub: 1 },
      { name: "Discount Received", type: "Income", group: "Indirect Income", sub: 0 },
      { name: "Cost of Goods Sold", type: "Expense", group: "Direct Expense", sub: 1 },
      { name: "Purchase Account", type: "Expense", group: "Direct Expense", sub: 1 },
      { name: "Office and Admin Expenses", type: "Expense", group: "Indirect Expense", sub: 0 },
      { name: "Rent Expense", type: "Expense", group: "Indirect Expense", sub: 0 },
      { name: "Capital Account", type: "Equity", group: "Capital", sub: 1 },
      { name: "Retained Earnings", type: "Equity", group: "Reserves & Surplus", sub: 0 }
    ];
    defaultAccounts.forEach(acc => {
      run(`INSERT INTO chart_of_accounts (business_id, account_name, account_type, account_group, sub_accounts_count, balance, is_default)
        VALUES (?, ?, ?, ?, ?, 0, 1)`, [bid, acc.name, acc.type, acc.group, acc.sub]);
    });
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS journal_entries (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      journal_no TEXT NOT NULL,
      entry_date TEXT NOT NULL,
      entry_name TEXT NOT NULL,
      debit_account_id INTEGER,
      credit_account_id INTEGER,
      amount REAL NOT NULL DEFAULT 0,
      narration TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(business_id, journal_no)
    );
    CREATE INDEX IF NOT EXISTS idx_journal_entries_business ON journal_entries(business_id, entry_date);

    CREATE TABLE IF NOT EXISTS accounting_reports (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      reference_no TEXT NOT NULL,
      date_range TEXT NOT NULL,
      report_name TEXT NOT NULL,
      created_on TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'Generated',
      data TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_accounting_reports_business ON accounting_reports(business_id, created_on);
  `);
}

function businessId() {
  return one("SELECT id FROM businesses ORDER BY id LIMIT 1").id;
}

function nextNumber(type) {
  const bid = businessId();
  let counter = one("SELECT * FROM document_counters WHERE business_id = ? AND document_type = ?", [bid, type]);
  if (!counter) {
    const prefix = type.toUpperCase().slice(0, 3);
    run("INSERT INTO document_counters (business_id, document_type, prefix, next_number) VALUES (?, ?, ?, 1)", [bid, type, prefix]);
    counter = one("SELECT * FROM document_counters WHERE business_id = ? AND document_type = ?", [bid, type]);
  }
  const number = `${counter.prefix}-2026-${String(counter.next_number).padStart(4, "0")}`;
  run("UPDATE document_counters SET next_number = next_number + 1 WHERE business_id = ? AND document_type = ?", [bid, type]);
  return number;
}

function ledgerBalance(partyType, partyId) {
  const row = one("SELECT balance FROM ledger_entries WHERE business_id = ? AND party_type = ? AND party_id = ? ORDER BY id DESC LIMIT 1", [businessId(), partyType, partyId]);
  if (row) return row.balance;
  const table = partyType === "customer" ? "customers" : "suppliers";
  const party = one(`SELECT opening_balance FROM ${table} WHERE id = ?`, [partyId]);
  return party ? party.opening_balance : 0;
}

function addLedger({ partyType, partyId, date, type, reference, debit = 0, credit = 0 }) {
  const balance = ledgerBalance(partyType, partyId) + debit - credit;
  run(`INSERT INTO ledger_entries (business_id, party_type, party_id, entry_date, transaction_type, reference, debit, credit, balance)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, [businessId(), partyType, partyId, date, type, reference, debit, credit, balance]);
}

function audit(action, module, recordId, value = null) {
  run("INSERT INTO audit_logs (business_id, action, module, record_id, new_value) VALUES (?, ?, ?, ?, ?)", [businessId(), action, module, recordId, value ? JSON.stringify(value) : null]);
}

function calcItems(items, counterpartyState) {
  const biz = one("SELECT state FROM businesses WHERE id = ?", [businessId()]);
  const intra = (biz.state || "").trim().toLowerCase() === (counterpartyState || "").trim().toLowerCase();
  const totals = { subtotal: 0, discount: 0, taxable: 0, cgst: 0, sgst: 0, igst: 0, cess: 0, grand: 0 };
  const rows = items.map((item) => {
    if (!item.product_id || Number(item.quantity) <= 0) throw new Error("Each line item needs a product and positive quantity.");
    const product = one("SELECT * FROM products WHERE id = ? AND business_id = ?", [item.product_id, businessId()]);
    if (!product) throw new Error("Invalid product selected.");
    const qty = Number(item.quantity);
    const rate = money(item.rate ?? amount(product.sale_price || product.purchase_price));
    const gross = Math.round(qty * rate);
    const discountRate = Number(item.discount_rate || 0);
    if (discountRate < 0 || discountRate > 100) throw new Error("Discount must be between 0 and 100.");
    const discount = Math.round(gross * discountRate / 100);
    const taxable = gross - discount;
    const gstRate = Number(item.gst_rate ?? product.gst_rate ?? 0);
    const cessRate = Number(item.cess_rate ?? product.cess_rate ?? 0);
    if (gstRate < 0 || gstRate > 40 || cessRate < 0 || cessRate > 100) throw new Error("Invalid GST or CESS rate.");
    const gstTotal = Math.round(taxable * gstRate / 100);
    const cgst = intra ? Math.round(gstTotal / 2) : 0;
    const sgst = intra ? gstTotal - cgst : 0;
    const igst = intra ? 0 : gstTotal;
    const cess = Math.round(taxable * cessRate / 100);
    const total = taxable + cgst + sgst + igst + cess;
    totals.subtotal += gross; totals.discount += discount; totals.taxable += taxable;
    totals.cgst += cgst; totals.sgst += sgst; totals.igst += igst; totals.cess += cess; totals.grand += total;
    return {
      product_id: item.product_id, description: item.description || product.description || "", hsn_sac: item.hsn_sac || product.hsn_sac || "",
      quantity: qty, unit: item.unit || product.primary_unit, rate, discount_rate: discountRate, taxable_amount: taxable,
      gst_rate: gstRate, cgst, sgst, igst, cess, total
    };
  });
  return { rows, totals };
}

function stockMove(productId, qtyChange, type, refType, refId, date, reason = "") {
  const p = one("SELECT current_stock FROM products WHERE id = ? AND business_id = ?", [productId, businessId()]);
  if (!p) throw new Error("Product not found.");
  const next = Number(p.current_stock) + Number(qtyChange);
  if (next < 0) throw new Error("Stock cannot go negative for this product.");
  run("UPDATE products SET current_stock = ? WHERE id = ?", [next, productId]);
  run(`INSERT INTO inventory_transactions (business_id, product_id, transaction_date, type, reference_type, reference_id, quantity_change, stock_after, reason)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, [businessId(), productId, date, type, refType, refId, qtyChange, next, reason]);
}

function parseJson(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => data += chunk);
    req.on("end", () => {
      try { resolve(data ? JSON.parse(data) : {}); } catch (error) { reject(new Error("Invalid JSON body.")); }
    });
  });
}

function send(res, code, payload) {
  res.writeHead(code, { "Content-Type": "application/json" });
  res.end(JSON.stringify(payload));
}

function mapMoney(row, fields) {
  const output = { ...row };
  fields.forEach((field) => { if (field in output) output[field] = amount(output[field]); });
  return output;
}

function api(req, res, url) {
  const method = req.method;
  const bid = businessId();
  const qs = Object.fromEntries(url.searchParams.entries());

  if (method === "GET" && url.pathname === "/api/bootstrap") {
    return send(res, 200, {
      business: one("SELECT * FROM businesses WHERE id = ?", [bid]),
      businesses: all("SELECT id, name, state, gstin FROM businesses ORDER BY id"),
      customers: all("SELECT id, name, state FROM customers WHERE business_id = ? AND active = 1 ORDER BY name", [bid]),
      suppliers: all("SELECT id, name, state FROM suppliers WHERE business_id = ? AND active = 1 ORDER BY name", [bid]),
      products: all("SELECT id, name, sku, hsn_sac, gst_rate, sale_price, purchase_price, primary_unit, current_stock, minimum_stock FROM products WHERE business_id = ? AND active = 1 ORDER BY name", [bid]).map(r => mapMoney(r, ["sale_price", "purchase_price"])),
      categories: all("SELECT * FROM categories WHERE business_id = ? ORDER BY sort_order, name", [bid])
    });
  }

  if (method === "GET" && url.pathname === "/api/search") {
    const q = `%${(qs.q || "").trim()}%`;
    if (q === "%%") return send(res, 200, []);
    const results = [
      ...all("SELECT 'Invoice' type, number title, invoice_date date, grand_total amount, status FROM invoices WHERE business_id=? AND number LIKE ? ORDER BY id DESC LIMIT 20", [bid, q]),
      ...all("SELECT 'Purchase' type, number title, purchase_date date, grand_total amount, status FROM purchases WHERE business_id=? AND number LIKE ? ORDER BY id DESC LIMIT 20", [bid, q]),
      ...all("SELECT 'Customer' type, name title, created_at date, opening_balance amount, CASE active WHEN 1 THEN 'Active' ELSE 'Inactive' END status FROM customers WHERE business_id=? AND name LIKE ? ORDER BY id DESC LIMIT 20", [bid, q]),
      ...all("SELECT 'Vendor' type, name title, created_at date, opening_balance amount, CASE active WHEN 1 THEN 'Active' ELSE 'Inactive' END status FROM suppliers WHERE business_id=? AND name LIKE ? ORDER BY id DESC LIMIT 20", [bid, q]),
      ...all("SELECT 'Product' type, name title, created_at date, sale_price amount, CASE active WHEN 1 THEN 'Active' ELSE 'Inactive' END status FROM products WHERE business_id=? AND name LIKE ? ORDER BY id DESC LIMIT 20", [bid, q]),
      ...all("SELECT 'Quotation' type, number title, quotation_date date, grand_total amount, status FROM quotations WHERE business_id=? AND number LIKE ? ORDER BY id DESC LIMIT 20", [bid, q])
    ];
    return send(res, 200, results.map(r => mapMoney(r, ["amount"])));
  }

  if (method === "GET" && url.pathname === "/api/dashboard") {
    const from = qs.from || "1900-01-01";
    const to = qs.to || "2999-12-31";
    const scalar = (sql) => amount((one(sql, [bid, from, to]) || { v: 0 }).v);
    const sales = scalar("SELECT COALESCE(SUM(grand_total),0) v FROM invoices WHERE business_id=? AND invoice_date BETWEEN ? AND ?");
    const purchases = scalar("SELECT COALESCE(SUM(grand_total),0) v FROM purchases WHERE business_id=? AND purchase_date BETWEEN ? AND ?");
    const expenses = scalar("SELECT COALESCE(SUM(amount + gst_amount),0) v FROM expenses WHERE business_id=? AND expense_date BETWEEN ? AND ?");
    const cashIn = amount((one("SELECT COALESCE(SUM(amount),0) v FROM payments WHERE business_id=? AND party_type='customer' AND payment_date BETWEEN ? AND ?", [bid, from, to]) || { v: 0 }).v);
    const cashOut = amount((one("SELECT COALESCE(SUM(amount),0) v FROM payments WHERE business_id=? AND party_type='supplier' AND payment_date BETWEEN ? AND ?", [bid, from, to]) || { v: 0 }).v);
    const receivables = amount((one("SELECT COALESCE(SUM(grand_total - paid_amount),0) v FROM invoices WHERE business_id=?", [bid]) || { v: 0 }).v);
    const payables = amount((one("SELECT COALESCE(SUM(grand_total - paid_amount),0) v FROM purchases WHERE business_id=?", [bid]) || { v: 0 }).v);
    const gstOut = one("SELECT COALESCE(SUM(cgst_total+sgst_total+igst_total+cess_total),0) v FROM invoices WHERE business_id=? AND invoice_date BETWEEN ? AND ?", [bid, from, to]).v;
    const gstIn = one("SELECT COALESCE(SUM(cgst_total+sgst_total+igst_total+cess_total),0) v FROM purchases WHERE business_id=? AND purchase_date BETWEEN ? AND ?", [bid, from, to]).v;
    const monthly = all(`
      SELECT ym, SUM(sales) sales, SUM(purchases) purchases, SUM(expenses) expenses FROM (
        SELECT substr(invoice_date,1,7) ym, grand_total sales, 0 purchases, 0 expenses FROM invoices WHERE business_id=?
        UNION ALL SELECT substr(purchase_date,1,7), 0, grand_total, 0 FROM purchases WHERE business_id=?
        UNION ALL SELECT substr(expense_date,1,7), 0, 0, amount+gst_amount FROM expenses WHERE business_id=?
      ) GROUP BY ym ORDER BY ym DESC LIMIT 12`, [bid, bid, bid]).reverse().map(r => ({ ym: r.ym, sales: amount(r.sales), purchases: amount(r.purchases), expenses: amount(r.expenses) }));
    return send(res, 200, {
      cards: {
        totalSales: sales, totalPurchases: purchases, totalExpenses: expenses, receivables, payables, cashIn, cashOut,
        profit: Number((sales - purchases - expenses).toFixed(2)), outstanding: Number((receivables + payables).toFixed(2)),
        totalCustomers: one("SELECT COUNT(*) v FROM customers WHERE business_id=?", [bid]).v,
        totalSuppliers: one("SELECT COUNT(*) v FROM suppliers WHERE business_id=?", [bid]).v,
        totalProducts: one("SELECT COUNT(*) v FROM products WHERE business_id=?", [bid]).v,
        lowStock: one("SELECT COUNT(*) v FROM products WHERE business_id=? AND current_stock <= minimum_stock", [bid]).v,
        gstPayable: amount(gstOut - gstIn)
      },
      monthly,
      recent: all("SELECT * FROM ledger_entries WHERE business_id=? ORDER BY id DESC LIMIT 10", [bid]).map(r => mapMoney(r, ["debit", "credit", "balance"]))
    });
  }

  if (method === "GET" && ["/api/customers", "/api/suppliers", "/api/categories", "/api/products", "/api/expenses"].includes(url.pathname)) {
    const table = url.pathname.slice(5);
    const moneyFields = table === "products" ? ["sale_price", "purchase_price", "wholesale_price", "mrp"] : table === "expenses" ? ["amount", "gst_amount"] : ["opening_balance", "credit_limit"];
    const rows = all(`SELECT * FROM ${table} WHERE business_id = ? ORDER BY id DESC`, [bid]).map(r => mapMoney(r, moneyFields));
    return send(res, 200, rows);
  }

  if (method === "POST" && ["/api/customers", "/api/suppliers", "/api/categories", "/api/products", "/api/expenses"].includes(url.pathname)) {
    return parseJson(req).then((body) => tx(() => {
      let id;
      if (url.pathname === "/api/customers") {
        id = run(`INSERT INTO customers (business_id, name, company, phone, email, gstin, pan, billing_address, shipping_address, state, city, pincode, opening_balance, credit_limit, payment_terms)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [bid, body.name, body.company, body.phone, body.email, body.gstin, body.pan, body.billing_address, body.shipping_address, body.state, body.city || null, body.pincode || null, money(body.opening_balance), money(body.credit_limit), Number(body.payment_terms || 0)]).lastInsertRowid;
      } else if (url.pathname === "/api/suppliers") {
        id = run(`INSERT INTO suppliers (business_id, name, company, phone, email, gstin, pan, address, city, state, pincode, opening_balance, payment_terms)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [bid, body.name, body.company, body.phone, body.email, body.gstin, body.pan, body.address, body.city || null, body.state, body.pincode || null, money(body.opening_balance), Number(body.payment_terms || 0)]).lastInsertRowid;
      } else if (url.pathname === "/api/categories") {
        id = run("INSERT INTO categories (business_id, parent_id, name, sort_order) VALUES (?, ?, ?, ?)", [bid, body.parent_id || null, body.name, Number(body.sort_order || 0)]).lastInsertRowid;
      } else if (url.pathname === "/api/products") {
        id = run(`INSERT INTO products (business_id, category_id, name, sku, product_code, barcode, description, hsn_sac, gst_rate, cess_rate, sale_price, purchase_price, wholesale_price, mrp, discount, primary_unit, secondary_unit, conversion_rate, opening_stock, current_stock, minimum_stock, batch_tracking, serial_tracking, imei_tracking, image_url)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [bid, body.category_id || null, body.name, body.sku || null, body.product_code, body.barcode, body.description, body.hsn_sac, Number(body.gst_rate || 0), Number(body.cess_rate || 0), money(body.sale_price), money(body.purchase_price), money(body.wholesale_price), money(body.mrp), Number(body.discount || 0), body.primary_unit || "PCS", body.secondary_unit, Number(body.conversion_rate || 1), Number(body.opening_stock || 0), Number(body.opening_stock || 0), Number(body.minimum_stock || 0), body.batch_tracking ? 1 : 0, body.serial_tracking ? 1 : 0, body.imei_tracking ? 1 : 0, body.image_url]).lastInsertRowid;
        if (Number(body.opening_stock || 0) > 0) stockMove(Number(id), 0, "Opening Stock", "product", Number(id), new Date().toISOString().slice(0, 10), "Opening stock captured");
      } else if (url.pathname === "/api/expenses") {
        id = run(`INSERT INTO expenses (business_id, category, name, vendor, amount, gst_amount, payment_mode, expense_date, reference, notes, tag)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [bid, body.category || "General", body.name, body.vendor || "", money(body.amount), money(body.gst_amount || 0), body.payment_mode || "Cash", body.expense_date || new Date().toISOString().slice(0, 10), body.reference || "", body.notes || "", body.tag || "Regular"]).lastInsertRowid;
      }
      audit("create", url.pathname.slice(5), Number(id), body);
      return send(res, 201, { id: Number(id) });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const customerIdMatch = url.pathname.match(/^\/api\/customers\/(\d+)$/);
  if (method === "PUT" && customerIdMatch) {
    const id = Number(customerIdMatch[1]);
    return parseJson(req).then((body) => tx(() => {
      run(`UPDATE customers SET
        name = ?, company = ?, phone = ?, email = ?, gstin = ?, pan = ?,
        billing_address = ?, shipping_address = ?, state = ?, city = ?, pincode = ?,
        opening_balance = ?, credit_limit = ?, payment_terms = ?
        WHERE id = ? AND business_id = ?`,
        [body.name, body.company, body.phone, body.email, body.gstin, body.pan,
         body.billing_address, body.shipping_address, body.state, body.city || null, body.pincode || null,
         money(body.opening_balance), money(body.credit_limit), Number(body.payment_terms || 0), id, bid]);
      audit("update", "customers", id, body);
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "DELETE" && customerIdMatch) {
    const id = Number(customerIdMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      const invCount = (one("SELECT COUNT(*) c FROM invoices WHERE customer_id=? AND business_id=?", [id, bid]) || { c: 0 }).c;
      if (invCount > 0) {
        throw new Error("Cannot delete customer as they have linked invoices.");
      }
      run("DELETE FROM customers WHERE id=? AND business_id=?", [id, bid]);
      audit("delete", "customers", id, { id });
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const supplierIdMatch = url.pathname.match(/^\/api\/suppliers\/(\d+)$/);
  if (method === "PUT" && supplierIdMatch) {
    const id = Number(supplierIdMatch[1]);
    return parseJson(req).then((body) => tx(() => {
      run(`UPDATE suppliers SET
        name = ?, company = ?, phone = ?, email = ?, gstin = ?, pan = ?,
        address = ?, city = ?, state = ?, pincode = ?,
        opening_balance = ?, payment_terms = ?
        WHERE id = ? AND business_id = ?`,
        [body.name, body.company, body.phone, body.email, body.gstin, body.pan,
         body.address, body.city || null, body.state, body.pincode || null,
         money(body.opening_balance), Number(body.payment_terms || 0), id, bid]);
      audit("update", "suppliers", id, body);
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "DELETE" && supplierIdMatch) {
    const id = Number(supplierIdMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      const purCount = (one("SELECT COUNT(*) c FROM purchases WHERE supplier_id=? AND business_id=?", [id, bid]) || { c: 0 }).c;
      if (purCount > 0) {
        throw new Error("Cannot delete vendor as they have linked purchases.");
      }
      run("DELETE FROM suppliers WHERE id=? AND business_id=?", [id, bid]);
      audit("delete", "suppliers", id, { id });
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const productIdMatch = url.pathname.match(/^\/api\/products\/(\d+)$/);
  if (method === "PUT" && productIdMatch) {
    const id = Number(productIdMatch[1]);
    return parseJson(req).then((body) => tx(() => {
      run(`UPDATE products SET
        category_id = ?, name = ?, sku = ?, product_code = ?, barcode = ?, description = ?,
        hsn_sac = ?, gst_rate = ?, cess_rate = ?, sale_price = ?, purchase_price = ?,
        wholesale_price = ?, mrp = ?, discount = ?, primary_unit = ?, secondary_unit = ?,
        conversion_rate = ?, opening_stock = ?, minimum_stock = ?,
        batch_tracking = ?, serial_tracking = ?, imei_tracking = ?, image_url = ?
        WHERE id = ? AND business_id = ?`,
        [body.category_id || null, body.name, body.sku || null, body.product_code || null, body.barcode || null, body.description || null,
         body.hsn_sac || null, Number(body.gst_rate || 0), Number(body.cess_rate || 0), money(body.sale_price), money(body.purchase_price),
         money(body.wholesale_price), money(body.mrp), Number(body.discount || 0), body.primary_unit || "PCS", body.secondary_unit || null,
         Number(body.conversion_rate || 1), Number(body.opening_stock || 0), Number(body.minimum_stock || 0),
         body.batch_tracking ? 1 : 0, body.serial_tracking ? 1 : 0, body.imei_tracking ? 1 : 0, body.image_url || null, id, bid]);
      audit("update", "products", id, body);
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const deleteProductMatch = url.pathname.match(/^\/api\/products\/(\d+)$/);
  if (method === "DELETE" && deleteProductMatch) {
    const id = Number(deleteProductMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      const invCount = (one("SELECT COUNT(*) c FROM invoice_items WHERE product_id=?", [id]) || { c: 0 }).c;
      const purCount = (one("SELECT COUNT(*) c FROM purchase_items WHERE product_id=?", [id]) || { c: 0 }).c;
      if (invCount > 0 || purCount > 0) {
        throw new Error("Cannot delete product as it is referenced in existing invoices or purchases.");
      }
      run("DELETE FROM inventory_transactions WHERE product_id=?", [id]);
      run("DELETE FROM products WHERE id=? AND business_id=?", [id, bid]);
      audit("delete", "products", id, { id });
      return send(res, 200, { ok: true, id });
    })).then(r => send(res, 200, r)).catch(e => send(res, 400, { error: e.message }));
  }

  const deleteExpenseMatch = url.pathname.match(/^\/api\/expenses\/(\d+)$/);
  if (method === "DELETE" && deleteExpenseMatch) {
    const id = Number(deleteExpenseMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      run("DELETE FROM expenses WHERE id=? AND business_id=?", [id, bid]);
      audit("delete", "expenses", id, { id });
      return send(res, 200, { ok: true, id });
    })).then(r => send(res, 200, r)).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/invoices") {
    const rows = all(`SELECT i.*, c.name customer_name FROM invoices i JOIN customers c ON c.id=i.customer_id WHERE i.business_id=? ORDER BY i.id DESC`, [bid]).map(r => mapMoney(r, ["subtotal","discount_total","taxable_total","cgst_total","sgst_total","igst_total","cess_total","grand_total","paid_amount"]));
    return send(res, 200, rows);
  }

  if (method === "POST" && url.pathname === "/api/invoices") {
    return parseJson(req).then((body) => tx(() => {
      const customer = one("SELECT * FROM customers WHERE id=? AND business_id=?", [body.customer_id, bid]);
      if (!customer) throw new Error("Select a valid customer.");
      const { rows, totals } = calcItems(body.items || [], body.place_of_supply || customer.state);
      for (const item of rows) {
        const p = one("SELECT current_stock FROM products WHERE id=?", [item.product_id]);
        if (Number(p.current_stock) < Number(item.quantity)) throw new Error(`Insufficient stock for product #${item.product_id}.`);
      }
      const number = body.number || nextNumber("invoice");
      const info = run(`INSERT INTO invoices (business_id, customer_id, number, invoice_date, due_date, payment_terms, reference_number, salesperson, place_of_supply, subtotal, discount_total, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [bid, body.customer_id, number, body.invoice_date, body.due_date, Number(body.payment_terms || 0), body.reference_number, body.salesperson, body.place_of_supply || customer.state, totals.subtotal, totals.discount, totals.taxable, totals.cgst, totals.sgst, totals.igst, totals.cess, totals.grand, body.notes]).lastInsertRowid;
      rows.forEach(item => {
        run(`INSERT INTO invoice_items (invoice_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [info, item.product_id, item.description, item.hsn_sac, item.quantity, item.unit, item.rate, item.discount_rate, item.taxable_amount, item.gst_rate, item.cgst, item.sgst, item.igst, item.cess, item.total]);
        stockMove(item.product_id, -item.quantity, "Sale", "invoice", Number(info), body.invoice_date, number);
      });
      addLedger({ partyType: "customer", partyId: body.customer_id, date: body.invoice_date, type: "Sales Invoice", reference: number, debit: totals.grand });
      audit("create", "invoice", Number(info), body);
      return send(res, 201, { id: Number(info), number });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/purchases") {
    const rows = all(`SELECT p.*, s.name supplier_name FROM purchases p JOIN suppliers s ON s.id=p.supplier_id WHERE p.business_id=? ORDER BY p.id DESC`, [bid]).map(r => mapMoney(r, ["taxable_total","cgst_total","sgst_total","igst_total","cess_total","grand_total","paid_amount"]));
    return send(res, 200, rows);
  }

  if (method === "POST" && url.pathname === "/api/purchases") {
    return parseJson(req).then((body) => tx(() => {
      const supplier = one("SELECT * FROM suppliers WHERE id=? AND business_id=?", [body.supplier_id, bid]);
      if (!supplier) throw new Error("Select a valid supplier.");
      const { rows, totals } = calcItems(body.items || [], supplier.state);
      const number = body.number || nextNumber("purchase");
      const info = run(`INSERT INTO purchases (business_id, supplier_id, number, supplier_invoice_number, purchase_date, due_date, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [bid, body.supplier_id, number, body.supplier_invoice_number, body.purchase_date, body.due_date, totals.taxable, totals.cgst, totals.sgst, totals.igst, totals.cess, totals.grand, body.notes]).lastInsertRowid;
      rows.forEach(item => {
        run(`INSERT INTO purchase_items (purchase_id, product_id, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [info, item.product_id, item.quantity, item.unit, item.rate, item.discount_rate, item.taxable_amount, item.gst_rate, item.cgst, item.sgst, item.igst, item.cess, item.total]);
        stockMove(item.product_id, item.quantity, "Purchase", "purchase", Number(info), body.purchase_date, number);
      });
      addLedger({ partyType: "supplier", partyId: body.supplier_id, date: body.purchase_date, type: "Purchase Bill", reference: number, debit: totals.grand });
      audit("create", "purchase", Number(info), body);
      return send(res, 201, { id: Number(info), number });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/quotations") {
    const rows = all(`SELECT q.*, c.name customer_name FROM quotations q JOIN customers c ON c.id=q.customer_id WHERE q.business_id=? ORDER BY q.id DESC`, [bid]).map(r => mapMoney(r, ["taxable_total","cgst_total","sgst_total","igst_total","cess_total","grand_total"]));
    return send(res, 200, rows);
  }

  if (method === "POST" && url.pathname === "/api/quotations") {
    return parseJson(req).then((body) => tx(() => {
      const customer = one("SELECT * FROM customers WHERE id=? AND business_id=?", [body.customer_id, bid]);
      if (!customer) throw new Error("Select a valid customer.");
      const { rows, totals } = calcItems(body.items || [], body.place_of_supply || customer.state);
      const number = body.number || nextNumber("quotation");
      const id = run(`INSERT INTO quotations (business_id, customer_id, number, quotation_date, valid_until, status, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [bid, body.customer_id, number, body.quotation_date, body.valid_until, body.status || "Draft", totals.taxable, totals.cgst, totals.sgst, totals.igst, totals.cess, totals.grand, body.notes]).lastInsertRowid;
      rows.forEach(item => run(`INSERT INTO quotation_items (quotation_id, product_id, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [id, item.product_id, item.quantity, item.unit, item.rate, item.discount_rate, item.taxable_amount, item.gst_rate, item.cgst, item.sgst, item.igst, item.cess, item.total]));
      audit("create", "quotation", Number(id), body);
      return send(res, 201, { id: Number(id), number });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const convertMatch = url.pathname.match(/^\/api\/quotations\/(\d+)\/convert$/);
  if (method === "POST" && convertMatch) {
    return parseJson(req).then((body) => tx(() => {
      const q = one("SELECT * FROM quotations WHERE id=? AND business_id=?", [Number(convertMatch[1]), bid]);
      if (!q) throw new Error("Quotation not found.");
      if (q.converted_invoice_id) throw new Error("Quotation already converted.");
      const items = all("SELECT product_id, quantity, unit, rate, discount_rate, gst_rate FROM quotation_items WHERE quotation_id=?", [q.id]).map(i => ({ ...i, rate: amount(i.rate) }));
      const customer = one("SELECT state FROM customers WHERE id=?", [q.customer_id]);
      const { rows, totals } = calcItems(items, customer.state);
      for (const item of rows) {
        const p = one("SELECT current_stock FROM products WHERE id=?", [item.product_id]);
        if (Number(p.current_stock) < Number(item.quantity)) throw new Error(`Insufficient stock for product #${item.product_id}.`);
      }
      const number = nextNumber("invoice");
      const id = run(`INSERT INTO invoices (business_id, customer_id, number, invoice_date, due_date, place_of_supply, subtotal, discount_total, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [bid, q.customer_id, number, body.invoice_date || new Date().toISOString().slice(0,10), body.due_date || q.valid_until, customer.state, totals.subtotal, totals.discount, totals.taxable, totals.cgst, totals.sgst, totals.igst, totals.cess, totals.grand, `Converted from ${q.number}`]).lastInsertRowid;
      rows.forEach(item => {
        run(`INSERT INTO invoice_items (invoice_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [id, item.product_id, item.description, item.hsn_sac, item.quantity, item.unit, item.rate, item.discount_rate, item.taxable_amount, item.gst_rate, item.cgst, item.sgst, item.igst, item.cess, item.total]);
        stockMove(item.product_id, -item.quantity, "Sale", "invoice", Number(id), body.invoice_date || new Date().toISOString().slice(0,10), number);
      });
      run("UPDATE quotations SET status='Accepted', converted_invoice_id=? WHERE id=?", [id, q.id]);
      addLedger({ partyType: "customer", partyId: q.customer_id, date: body.invoice_date || new Date().toISOString().slice(0,10), type: "Sales Invoice", reference: number, debit: totals.grand });
      return send(res, 201, { id: Number(id), number });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/payments") {
    const params = [bid];
    let where = "p.business_id=?";
    if (qs.party_type) {
      where += " AND p.party_type=?";
      params.push(qs.party_type);
    }
    const rows = all(`SELECT p.*,
        CASE WHEN p.party_type='customer' THEN c.name ELSE s.name END party_name
      FROM payments p
      LEFT JOIN customers c ON c.id=p.party_id AND p.party_type='customer'
      LEFT JOIN suppliers s ON s.id=p.party_id AND p.party_type='supplier'
      WHERE ${where}
      ORDER BY p.id DESC`, params).map(r => mapMoney(r, ["amount"]));
    return send(res, 200, rows);
  }

  if (method === "POST" && url.pathname === "/api/payments") {
    return parseJson(req).then((body) => tx(() => {
      const partyType = body.party_type;
      if (!["customer", "supplier"].includes(partyType)) throw new Error("Invalid party type.");
      const amt = money(body.amount);
      if (amt <= 0) throw new Error("Payment amount must be positive.");
      if (partyType === "customer" && body.document_id) {
        const inv = one("SELECT grand_total, paid_amount, number FROM invoices WHERE id=? AND business_id=?", [body.document_id, bid]);
        if (!inv) throw new Error("Invoice not found.");
        if (inv.paid_amount + amt > inv.grand_total) throw new Error("Payment exceeds outstanding amount.");
        const paid = inv.paid_amount + amt;
        run("UPDATE invoices SET paid_amount=?, status=? WHERE id=?", [paid, paid >= inv.grand_total ? "Paid" : "Partially Paid", body.document_id]);
      }
      if (partyType === "supplier" && body.document_id) {
        const pur = one("SELECT grand_total, paid_amount FROM purchases WHERE id=? AND business_id=?", [body.document_id, bid]);
        if (!pur) throw new Error("Purchase not found.");
        if (pur.paid_amount + amt > pur.grand_total) throw new Error("Payment exceeds payable amount.");
        const paid = pur.paid_amount + amt;
        run("UPDATE purchases SET paid_amount=?, status=? WHERE id=?", [paid, paid >= pur.grand_total ? "Paid" : "Partially Paid", body.document_id]);
      }
      const id = run(`INSERT INTO payments (business_id, party_type, party_id, document_type, document_id, amount, payment_date, payment_mode, reference, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [bid, partyType, body.party_id, body.document_type, body.document_id || null, amt, body.payment_date, body.payment_mode, body.reference, body.notes]).lastInsertRowid;
      addLedger({ partyType, partyId: body.party_id, date: body.payment_date, type: partyType === "customer" ? "Payment Received" : "Payment Made", reference: body.reference || `PAY-${id}`, credit: amt });
      audit("create", "payment", Number(id), body);
      return send(res, 201, { id: Number(id) });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/ledger/summary") {
    const partyType = qs.type || "customer";
    let parties = [];
    if (partyType === "customer" || partyType === "both") {
      const customers = all("SELECT id, name, company, phone, email, gstin, state, billing_address, opening_balance FROM customers WHERE business_id=? AND active=1 ORDER BY id ASC", [bid]);
      customers.forEach(c => {
        const bal = ledgerBalance("customer", c.id);
        const amt = amount(bal);
        parties.push({
          id: c.id,
          party_type: "customer",
          company_name: c.company || c.name,
          name: c.name,
          phone: c.phone || "",
          city: c.billing_address || "N/A",
          gst_type: "N/A",
          gstin: c.gstin || "",
          balance: Math.abs(amt).toFixed(2),
          balance_type: amt >= 0 ? "Receivable" : "Payable"
        });
      });
    }
    if (partyType === "supplier" || partyType === "both") {
      const suppliers = all("SELECT id, name, company, phone, email, gstin, state, address, opening_balance FROM suppliers WHERE business_id=? AND active=1 ORDER BY id ASC", [bid]);
      suppliers.forEach(s => {
        const bal = ledgerBalance("supplier", s.id);
        const amt = amount(bal);
        parties.push({
          id: s.id,
          party_type: "supplier",
          company_name: s.company || s.name,
          name: s.name,
          phone: s.phone || "",
          city: (s.address && s.address !== "N/A") ? s.address : (s.state && s.state !== "Tamil Nadu" ? s.state : "N/A"),
          gst_type: "N/A",
          gstin: s.gstin || "",
          balance: Math.abs(amt).toFixed(2),
          balance_type: amt >= 0 ? "Payable" : "Receivable"
        });
      });
    }
    return send(res, 200, parties);
  }

  if (method === "GET" && url.pathname === "/api/ledger") {
    const params = [bid];
    let where = "business_id=?";
    if (qs.party_type) { where += " AND party_type=?"; params.push(qs.party_type); }
    if (qs.party_id) { where += " AND party_id=?"; params.push(Number(qs.party_id)); }
    const rows = all(`SELECT * FROM ledger_entries WHERE ${where} ORDER BY entry_date DESC, id DESC`, params).map(r => mapMoney(r, ["debit","credit","balance"]));
    return send(res, 200, rows);
  }

  if (method === "GET" && url.pathname === "/api/inventory") {
    const rows = all(`SELECT it.*, p.name product_name FROM inventory_transactions it JOIN products p ON p.id=it.product_id WHERE it.business_id=? ORDER BY it.id DESC`, [bid]);
    return send(res, 200, rows);
  }

  if (method === "GET" && url.pathname === "/api/reports/gst") {
    const from = qs.from || "1900-01-01";
    const to = qs.to || "2999-12-31";
    const outward = one("SELECT COALESCE(SUM(cgst_total),0) cgst, COALESCE(SUM(sgst_total),0) sgst, COALESCE(SUM(igst_total),0) igst, COALESCE(SUM(cess_total),0) cess FROM invoices WHERE business_id=? AND invoice_date BETWEEN ? AND ?", [bid, from, to]);
    const inward = one("SELECT COALESCE(SUM(cgst_total),0) cgst, COALESCE(SUM(sgst_total),0) sgst, COALESCE(SUM(igst_total),0) igst, COALESCE(SUM(cess_total),0) cess FROM purchases WHERE business_id=? AND purchase_date BETWEEN ? AND ?", [bid, from, to]);
    return send(res, 200, { outward: mapMoney(outward, ["cgst","sgst","igst","cess"]), inward: mapMoney(inward, ["cgst","sgst","igst","cess"]) });
  }

  if (method === "GET" && url.pathname === "/api/module-records") {
    if (!qs.module) return send(res, 400, { error: "Module is required." });
    const rows = all("SELECT * FROM module_records WHERE business_id=? AND module_key=? ORDER BY id DESC", [bid, qs.module])
      .map(r => mapMoney(r, ["amount"]));
    return send(res, 200, rows.map(r => ({ ...r, data: r.data ? JSON.parse(r.data) : {} })));
  }

  if (method === "POST" && url.pathname === "/api/module-records") {
    return parseJson(req).then((body) => tx(() => {
      if (!body.module_key || !body.title) throw new Error("Module and title are required.");
      const id = run(`INSERT INTO module_records (business_id, module_key, title, status, amount, record_date, notes, data)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, [bid, body.module_key, body.title, body.status || "Active", money(body.amount), body.record_date || new Date().toISOString().slice(0, 10), body.notes, JSON.stringify(body.data || {})]).lastInsertRowid;
      audit("create", body.module_key, Number(id), body);
      return send(res, 201, { id: Number(id) });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/chart-of-accounts") {
    let query = "SELECT * FROM chart_of_accounts WHERE business_id = ?";
    const params = [bid];
    if (qs.type && qs.type !== "All Accounts" && qs.type !== "all") {
      query += " AND account_type = ?";
      params.push(qs.type);
    }
    query += " ORDER BY id ASC";
    const rows = all(query, params);
    return send(res, 200, rows);
  }

  if (method === "POST" && url.pathname === "/api/chart-of-accounts") {
    return parseJson(req).then((body) => tx(() => {
      if (!body.account_name || !body.account_type) throw new Error("Account name and type are required.");
      const id = run(`INSERT INTO chart_of_accounts (business_id, account_name, account_type, account_group, sub_accounts_count, balance, is_default)
        VALUES (?, ?, ?, ?, ?, ?, 0)`, [bid, body.account_name, body.account_type, body.account_group || body.account_type, Number(body.sub_accounts_count || 0), Number(body.balance || 0)]).lastInsertRowid;
      return send(res, 201, { id: Number(id) });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const coaMatch = url.pathname.match(/^\/api\/chart-of-accounts\/(\d+)$/);
  if (method === "DELETE" && coaMatch) {
    return tx(() => {
      const id = Number(coaMatch[1]);
      run("DELETE FROM chart_of_accounts WHERE id = ? AND business_id = ?", [id, bid]);
      return send(res, 200, { ok: true });
    });
  }

  if (method === "GET" && url.pathname === "/api/journal-entries") {
    const rows = all("SELECT * FROM journal_entries WHERE business_id = ? ORDER BY id DESC", [bid]);
    return send(res, 200, rows);
  }

  if (method === "POST" && url.pathname === "/api/journal-entries") {
    return parseJson(req).then((body) => tx(() => {
      if (!body.entry_name) throw new Error("Journal entry name is required.");
      const journalNo = body.journal_no || nextNumber("journal");
      const id = run(`INSERT INTO journal_entries (business_id, journal_no, entry_date, entry_name, debit_account_id, credit_account_id, amount, narration)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, [
        bid,
        journalNo,
        body.entry_date || new Date().toISOString().slice(0, 10),
        body.entry_name,
        body.debit_account_id || null,
        body.credit_account_id || null,
        Number(body.amount || 0),
        body.narration || ""
      ]).lastInsertRowid;
      return send(res, 201, { id: Number(id), journal_no: journalNo });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const jrnMatch = url.pathname.match(/^\/api\/journal-entries\/(\d+)$/);
  if (method === "DELETE" && jrnMatch) {
    return tx(() => {
      const id = Number(jrnMatch[1]);
      run("DELETE FROM journal_entries WHERE id = ? AND business_id = ?", [id, bid]);
      return send(res, 200, { ok: true });
    });
  }

  if (method === "GET" && url.pathname === "/api/accounting-reports") {
    const rows = all("SELECT * FROM accounting_reports WHERE business_id = ? ORDER BY id DESC", [bid]);
    return send(res, 200, rows);
  }

  if (method === "POST" && url.pathname === "/api/accounting-reports") {
    return parseJson(req).then((body) => tx(() => {
      const refNo = body.reference_no || `REP-${Date.now().toString().slice(-6)}`;
      const id = run(`INSERT INTO accounting_reports (business_id, reference_no, date_range, report_name, created_on, status, data)
        VALUES (?, ?, ?, ?, ?, ?, ?)`, [
        bid,
        refNo,
        body.date_range || "01/04/2026 - 12/09/2026",
        body.report_name || "Financial Report",
        body.created_on || new Date().toISOString().slice(0, 10),
        body.status || "Generated",
        body.data ? JSON.stringify(body.data) : ""
      ]).lastInsertRowid;
      return send(res, 201, { id: Number(id), reference_no: refNo });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const arMatch = url.pathname.match(/^\/api\/accounting-reports\/(\d+)$/);
  if (method === "DELETE" && arMatch) {
    return tx(() => {
      const id = Number(arMatch[1]);
      run("DELETE FROM accounting_reports WHERE id = ? AND business_id = ?", [id, bid]);
      return send(res, 200, { ok: true });
    });
  }

  if (method === "PUT" && url.pathname === "/api/business") {
    return parseJson(req).then((body) => tx(() => {
      run(`UPDATE businesses SET name=?, gstin=?, pan=?, business_type=?, address=?, state=?, phone=?, email=?, website=?, bank_details=?, upi_id=?, invoice_prefix=?, financial_year=? WHERE id=?`,
        [body.name, body.gstin, body.pan, body.business_type, body.address, body.state, body.phone, body.email, body.website, body.bank_details, body.upi_id, body.invoice_prefix || "INV", body.financial_year || "2026-2027", bid]);
      audit("update", "business", bid, body);
      return send(res, 200, { ok: true });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  return send(res, 404, { error: "Route not found." });
}

function staticFile(req, res, url) {
  const safe = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
  const file = path.normalize(path.join(PUBLIC, safe));
  if (!file.startsWith(PUBLIC)) {
    res.writeHead(403); res.end("Forbidden"); return;
  }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end("Not found"); return; }
    const ext = path.extname(file);
    const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png" };
    res.writeHead(200, {
      "Content-Type": types[ext] || "application/octet-stream",
      "Cache-Control": "no-cache, no-store, must-revalidate"
    });
    res.end(data);
  });
}

init();

http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (url.pathname.startsWith("/api/")) {
    Promise.resolve(api(req, res, url)).catch((error) => send(res, 500, { error: error.message }));
  } else {
    staticFile(req, res, url);
  }
}).listen(PORT, () => {
  console.log(`Nest Books running at http://localhost:${PORT}`);
});
