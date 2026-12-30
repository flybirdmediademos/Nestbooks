const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { URL } = require("node:url");

let DatabaseSync;
let usingWasmSqlite = false;
try {
  ({ DatabaseSync } = require("node:sqlite"));
} catch {
  DatabaseSync = require("node-sqlite3-wasm").Database;
  usingWasmSqlite = true;
}

const PORT = Number(process.env.PORT || 4173);
const ROOT = __dirname;
const PUBLIC = path.join(ROOT, "public");
const DATA = path.join(ROOT, "data");
const UPLOADS = path.join(ROOT, "uploads");
const DB_FILE = path.join(DATA, "nest-books.sqlite");

fs.mkdirSync(DATA, { recursive: true });
fs.mkdirSync(UPLOADS, { recursive: true });
const db = new DatabaseSync(DB_FILE);
db.exec("PRAGMA foreign_keys = ON");
db.exec("PRAGMA journal_mode = WAL");

const money = (value) => Math.round(Number(value || 0) * 100);
const amount = (paise) => Number(((paise || 0) / 100).toFixed(2));
const clean = (value) => value === undefined ? null : value;
const bind = (statement, method, params) => {
  try {
    if (Array.isArray(params)) {
      const args = params.map(clean);
      return usingWasmSqlite ? statement[method](args) : statement[method](...args);
    }
    const entries = Object.entries(params);
    if (entries.length === 0) return statement[method]();
    const object = Object.fromEntries(entries.map(([key, value]) => [key, clean(value)]));
    return statement[method](object);
  } finally {
    if (usingWasmSqlite && typeof statement.finalize === "function") {
      statement.finalize();
    }
  }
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

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(String(password || ""), salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

function verifyPassword(password, stored) {
  if (!stored || !String(stored).includes(":")) return false;
  const [salt, hex] = String(stored).split(":");
  const hashBuf = Buffer.from(hex, "hex");
  const testBuf = crypto.scryptSync(String(password || ""), salt, 64);
  if (hashBuf.length !== testBuf.length) return false;
  return crypto.timingSafeEqual(hashBuf, testBuf);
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
  try { db.exec("ALTER TABLE expenses ADD COLUMN expense_number TEXT"); } catch (e) {}
  try { db.exec("ALTER TABLE expenses ADD COLUMN expense_type TEXT DEFAULT 'Indirect'"); } catch (e) {}
  try { db.exec("ALTER TABLE expenses ADD COLUMN supplier_id INTEGER"); } catch (e) {}
  try { db.exec("ALTER TABLE expenses ADD COLUMN status TEXT DEFAULT 'Paid'"); } catch (e) {}
  try { db.exec("ALTER TABLE customers ADD COLUMN city TEXT"); } catch (e) {}
  try { db.exec("ALTER TABLE customers ADD COLUMN pincode TEXT"); } catch (e) {}
  try { db.exec("ALTER TABLE suppliers ADD COLUMN city TEXT"); } catch (e) {}
  try { db.exec("ALTER TABLE suppliers ADD COLUMN pincode TEXT"); } catch (e) {}
  try { db.exec("ALTER TABLE businesses ADD COLUMN logo_url TEXT"); } catch (e) {}
  try { db.exec("ALTER TABLE businesses ADD COLUMN terms_conditions TEXT"); } catch (e) {}
  try { db.exec("ALTER TABLE businesses ADD COLUMN invoice_autosync INTEGER DEFAULT 0"); } catch (e) {}
  try { db.exec("ALTER TABLE businesses ADD COLUMN tax_inclusive_default INTEGER DEFAULT 0"); } catch (e) {}
  try { db.exec("ALTER TABLE invoices ADD COLUMN invoice_type TEXT DEFAULT 'Tax'"); } catch (e) {}
  try { db.exec("ALTER TABLE invoices ADD COLUMN billing_address TEXT"); } catch (e) {}
  try { db.exec("ALTER TABLE invoices ADD COLUMN shipping_address TEXT"); } catch (e) {}
  try { db.exec("ALTER TABLE invoices ADD COLUMN customer_gstin TEXT"); } catch (e) {}
  try { db.exec("ALTER TABLE invoices ADD COLUMN cash_discount INTEGER DEFAULT 0"); } catch (e) {}
  try { db.exec("ALTER TABLE invoices ADD COLUMN additional_charges INTEGER DEFAULT 0"); } catch (e) {}
  try { db.exec("ALTER TABLE invoices ADD COLUMN round_off INTEGER DEFAULT 0"); } catch (e) {}
  try { db.exec("ALTER TABLE invoices ADD COLUMN terms_conditions TEXT"); } catch (e) {}
  try { db.exec("ALTER TABLE invoices ADD COLUMN attachment_url TEXT"); } catch (e) {}
  try { db.exec("ALTER TABLE invoices ADD COLUMN include_signature INTEGER DEFAULT 1"); } catch (e) {}
  try { db.exec("ALTER TABLE invoices ADD COLUMN client_request_id TEXT"); } catch (e) {}
[
  "ALTER TABLE businesses ADD COLUMN city TEXT",
  "ALTER TABLE businesses ADD COLUMN state_code TEXT",
  "ALTER TABLE businesses ADD COLUMN pincode TEXT",
  "ALTER TABLE businesses ADD COLUMN bank_account_holder TEXT",
  "ALTER TABLE businesses ADD COLUMN bank_account_number TEXT",
  "ALTER TABLE businesses ADD COLUMN bank_ifsc TEXT",
  "ALTER TABLE businesses ADD COLUMN bank_name TEXT",
  "ALTER TABLE businesses ADD COLUMN bank_branch TEXT",
  "ALTER TABLE customers ADD COLUMN billing_state_code TEXT",
  "ALTER TABLE customers ADD COLUMN shipping_state TEXT",
  "ALTER TABLE customers ADD COLUMN shipping_state_code TEXT",
  "ALTER TABLE customers ADD COLUMN same_as_billing INTEGER DEFAULT 1",
  "ALTER TABLE invoices ADD COLUMN supply_date TEXT",
  "ALTER TABLE invoices ADD COLUMN reverse_charge TEXT DEFAULT 'No'",
  "ALTER TABLE invoices ADD COLUMN seller_state TEXT",
  "ALTER TABLE invoices ADD COLUMN seller_state_code TEXT",
  "ALTER TABLE invoices ADD COLUMN place_of_supply_code TEXT",
  "ALTER TABLE invoices ADD COLUMN challan_no TEXT",
  "ALTER TABLE invoices ADD COLUMN vehicle_no TEXT",
  "ALTER TABLE invoices ADD COLUMN consignee_name TEXT",
  "ALTER TABLE invoices ADD COLUMN consignee_gstin TEXT",
  "ALTER TABLE invoices ADD COLUMN consignee_state TEXT",
  "ALTER TABLE invoices ADD COLUMN consignee_state_code TEXT",
  "ALTER TABLE invoices ADD COLUMN billing_state TEXT",
  "ALTER TABLE invoices ADD COLUMN billing_state_code TEXT",
  "ALTER TABLE invoices ADD COLUMN same_as_billing INTEGER DEFAULT 1",
  "ALTER TABLE invoices ADD COLUMN bank_account_holder TEXT",
  "ALTER TABLE invoices ADD COLUMN bank_account_number TEXT",
  "ALTER TABLE invoices ADD COLUMN bank_ifsc TEXT",
  "ALTER TABLE invoices ADD COLUMN bank_name TEXT",
  "ALTER TABLE invoices ADD COLUMN bank_branch TEXT",
  "ALTER TABLE invoices ADD COLUMN extra_details TEXT"
].forEach(sql => { try { db.exec(sql); } catch (e) {} });

  if (!one("SELECT id FROM businesses LIMIT 1")) {
    const info = run(`INSERT INTO businesses (name, gstin, pan, address, state, phone, email, bank_details, upi_id)
      VALUES ('Nest Books', '', '', 'Chennai', 'Tamil Nadu', '', '', '', '')`);
    const businessId = Number(info.lastInsertRowid);
    ["INV", "QUO", "PUR", "PO", "CN", "DN", "DC", "PRO"].forEach((prefix, index) => {
      const types = ["invoice", "quotation", "purchase", "purchase_order", "credit_note", "debit_note", "delivery_challan", "proforma"];
      run("INSERT INTO document_counters (business_id, document_type, prefix, next_number) VALUES (?, ?, ?, 1)", [businessId, types[index], prefix]);
    });
  } else {
    run("UPDATE businesses SET name = 'Nest Books' WHERE name = 'Nest Books Demo Business'");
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
      { name: "Investment", type: "Asset", group: "Investment", sub: 0 },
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
  } else if (bid && !one("SELECT id FROM chart_of_accounts WHERE business_id = ? AND account_name = 'Investment' LIMIT 1", [bid])) {
    run(`INSERT INTO chart_of_accounts (business_id, account_name, account_type, account_group, sub_accounts_count, balance, is_default)
      VALUES (?, 'Investment', 'Asset', 'Investment', 0, 0, 1)`, [bid]);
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

    CREATE TABLE IF NOT EXISTS tds_vouchers (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      voucher_number TEXT NOT NULL,
      voucher_date TEXT NOT NULL,
      party_id INTEGER REFERENCES customers(id) ON DELETE SET NULL,
      party_name TEXT NOT NULL,
      pan TEXT,
      section TEXT NOT NULL DEFAULT '194C',
      invoice_number TEXT,
      gross_amount INTEGER NOT NULL DEFAULT 0,
      tds_rate REAL NOT NULL DEFAULT 2,
      tds_amount INTEGER NOT NULL DEFAULT 0,
      certificate_no TEXT,
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(business_id, voucher_number)
    );
    CREATE INDEX IF NOT EXISTS idx_tds_vouchers_business ON tds_vouchers(business_id, voucher_date);

    CREATE TABLE IF NOT EXISTS sales_orders (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      customer_id INTEGER NOT NULL REFERENCES customers(id),
      number TEXT NOT NULL,
      order_date TEXT NOT NULL,
      due_date TEXT,
      reference_number TEXT,
      place_of_supply TEXT,
      status TEXT NOT NULL DEFAULT 'Open',
      subtotal INTEGER NOT NULL DEFAULT 0,
      discount_total INTEGER NOT NULL DEFAULT 0,
      taxable_total INTEGER NOT NULL DEFAULT 0,
      cgst_total INTEGER NOT NULL DEFAULT 0,
      sgst_total INTEGER NOT NULL DEFAULT 0,
      igst_total INTEGER NOT NULL DEFAULT 0,
      cess_total INTEGER NOT NULL DEFAULT 0,
      grand_total INTEGER NOT NULL DEFAULT 0,
      converted_invoice_id INTEGER REFERENCES invoices(id),
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(business_id, number)
    );
    CREATE INDEX IF NOT EXISTS idx_sales_orders_business ON sales_orders(business_id, order_date);

    CREATE TABLE IF NOT EXISTS sales_order_items (
      id INTEGER PRIMARY KEY,
      sales_order_id INTEGER NOT NULL REFERENCES sales_orders(id) ON DELETE CASCADE,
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

    CREATE TABLE IF NOT EXISTS vendor_refund_vouchers (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      voucher_number TEXT NOT NULL,
      refund_date TEXT NOT NULL,
      supplier_id INTEGER REFERENCES suppliers(id) ON DELETE SET NULL,
      supplier_name TEXT NOT NULL,
      payment_mode TEXT NOT NULL DEFAULT 'Bank Transfer',
      reference_number TEXT,
      amount INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'Refunded',
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(business_id, voucher_number)
    );
    CREATE INDEX IF NOT EXISTS idx_vendor_refund_business ON vendor_refund_vouchers(business_id, refund_date);

    CREATE TABLE IF NOT EXISTS purchase_orders (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      supplier_id INTEGER NOT NULL REFERENCES suppliers(id),
      number TEXT NOT NULL,
      order_date TEXT NOT NULL,
      due_date TEXT,
      reference_number TEXT,
      status TEXT NOT NULL DEFAULT 'Open',
      subtotal INTEGER NOT NULL DEFAULT 0,
      discount_total INTEGER NOT NULL DEFAULT 0,
      taxable_total INTEGER NOT NULL DEFAULT 0,
      cgst_total INTEGER NOT NULL DEFAULT 0,
      sgst_total INTEGER NOT NULL DEFAULT 0,
      igst_total INTEGER NOT NULL DEFAULT 0,
      cess_total INTEGER NOT NULL DEFAULT 0,
      grand_total INTEGER NOT NULL DEFAULT 0,
      converted_purchase_id INTEGER REFERENCES purchases(id),
      notes TEXT,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(business_id, number)
    );
    CREATE INDEX IF NOT EXISTS idx_purchase_orders_business ON purchase_orders(business_id, order_date);

    CREATE TABLE IF NOT EXISTS purchase_order_items (
      id INTEGER PRIMARY KEY,
      purchase_order_id INTEGER NOT NULL REFERENCES purchase_orders(id) ON DELETE CASCADE,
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

    CREATE TABLE IF NOT EXISTS digital_signature_profiles (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL UNIQUE REFERENCES businesses(id) ON DELETE CASCADE,
      signer_name TEXT NOT NULL,
      designation TEXT,
      id_type TEXT NOT NULL DEFAULT 'Aadhaar eSign',
      masked_id TEXT NOT NULL,
      credits_remaining INTEGER NOT NULL DEFAULT 3,
      verified INTEGER NOT NULL DEFAULT 1,
      verified_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS bank_accounts (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      account_type TEXT NOT NULL CHECK(account_type IN ('Cash','Bank')),
      account_name TEXT NOT NULL,
      bank_name TEXT,
      account_number TEXT,
      ifsc TEXT,
      upi_id TEXT,
      opening_balance INTEGER NOT NULL DEFAULT 0,
      current_balance INTEGER NOT NULL DEFAULT 0,
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_bank_accounts_business ON bank_accounts(business_id, account_type);

    CREATE TABLE IF NOT EXISTS bank_transactions (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      account_id INTEGER NOT NULL REFERENCES bank_accounts(id) ON DELETE CASCADE,
      txn_date TEXT NOT NULL,
      txn_type TEXT NOT NULL CHECK(txn_type IN ('Credit','Debit')),
      amount INTEGER NOT NULL DEFAULT 0,
      category TEXT,
      description TEXT,
      reference TEXT,
      categorized INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_bank_txns_business ON bank_transactions(business_id, txn_date);

    CREATE TABLE IF NOT EXISTS staff_members (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      mobile TEXT NOT NULL,
      email TEXT,
      role TEXT NOT NULL DEFAULT 'Staff',
      role_description TEXT,
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_staff_business ON staff_members(business_id, active);

    CREATE TABLE IF NOT EXISTS gst_portal_sessions (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL UNIQUE REFERENCES businesses(id) ON DELETE CASCADE,
      gstin TEXT NOT NULL,
      username TEXT NOT NULL,
      connected INTEGER NOT NULL DEFAULT 1,
      connected_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS gst_portal_records (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      return_type TEXT NOT NULL CHECK(return_type IN ('GSTR2A','GSTR2B')),
      period TEXT NOT NULL DEFAULT '2026-11',
      supplier_gstin TEXT,
      supplier_name TEXT NOT NULL,
      invoice_number TEXT NOT NULL,
      invoice_date TEXT NOT NULL,
      taxable_amount INTEGER NOT NULL DEFAULT 0,
      igst INTEGER NOT NULL DEFAULT 0,
      cgst INTEGER NOT NULL DEFAULT 0,
      sgst INTEGER NOT NULL DEFAULT 0,
      total_tax INTEGER NOT NULL DEFAULT 0,
      invoice_total INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'Pending',
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_gst_portal_records ON gst_portal_records(business_id, return_type, period);

    CREATE TABLE IF NOT EXISTS template_settings (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      doc_type TEXT NOT NULL CHECK(doc_type IN ('invoice','quotation','purchase')),
      template_key TEXT NOT NULL DEFAULT 'classic',
      accent_color TEXT NOT NULL DEFAULT '#1d4ed8',
      font_family TEXT NOT NULL DEFAULT 'Inter',
      header_label TEXT NOT NULL DEFAULT '',
      show_logo INTEGER NOT NULL DEFAULT 1,
      show_hsn INTEGER NOT NULL DEFAULT 1,
      show_gst_breakup INTEGER NOT NULL DEFAULT 1,
      show_bank_details INTEGER NOT NULL DEFAULT 1,
      show_signature INTEGER NOT NULL DEFAULT 1,
      show_terms INTEGER NOT NULL DEFAULT 1,
      footer_note TEXT DEFAULT '',
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(business_id, doc_type)
    );

    CREATE TABLE IF NOT EXISTS format_settings (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL UNIQUE REFERENCES businesses(id) ON DELETE CASCADE,
      comma_format TEXT NOT NULL DEFAULT '10,00,000',
      currency_format TEXT NOT NULL DEFAULT '₹',
      date_format TEXT NOT NULL DEFAULT 'DD-MM-YYYY',
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS document_settings (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      doc_type TEXT NOT NULL,
      settings_json TEXT NOT NULL DEFAULT '{}',
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(business_id, doc_type)
    );

    CREATE TABLE IF NOT EXISTS expense_categories (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      color TEXT NOT NULL DEFAULT '#0d9488',
      icon_key TEXT NOT NULL DEFAULT 'other',
      is_default INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(business_id, name)
    );

    CREATE TABLE IF NOT EXISTS inventory_settings (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL UNIQUE REFERENCES businesses(id) ON DELETE CASCADE,
      stock_value TEXT NOT NULL DEFAULT 'gst_exclusive',
      price_setting TEXT NOT NULL DEFAULT 'last_transaction',
      stock_calc TEXT NOT NULL DEFAULT 'purchase_price',
      wholesale_price INTEGER NOT NULL DEFAULT 1,
      scan_barcode INTEGER NOT NULL DEFAULT 0,
      secondary_units INTEGER NOT NULL DEFAULT 0,
      item_description INTEGER NOT NULL DEFAULT 1,
      mrp INTEGER NOT NULL DEFAULT 1,
      negative_stock INTEGER NOT NULL DEFAULT 0,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS prefix_settings (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      doc_key TEXT NOT NULL,
      prefix_value TEXT NOT NULL DEFAULT 'Without Prefix',
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(business_id, doc_key)
    );

    CREATE TABLE IF NOT EXISTS auto_payment_reminders (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL UNIQUE REFERENCES businesses(id) ON DELETE CASCADE,
      enabled INTEGER NOT NULL DEFAULT 0,
      send_whatsapp INTEGER NOT NULL DEFAULT 1,
      send_email INTEGER NOT NULL DEFAULT 1,
      send_sms INTEGER NOT NULL DEFAULT 0,
      before_due_days INTEGER NOT NULL DEFAULT 3,
      on_due_date INTEGER NOT NULL DEFAULT 1,
      after_due_days INTEGER NOT NULL DEFAULT 7,
      reminder_time TEXT NOT NULL DEFAULT '10:00',
      message_template TEXT DEFAULT 'Hello {party}, this is a gentle reminder for invoice {invoice_no} of {amount} due on {due_date}.',
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS deleted_documents (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      doc_type TEXT NOT NULL,
      doc_number TEXT NOT NULL,
      party_name TEXT DEFAULT '-',
      amount INTEGER NOT NULL DEFAULT 0,
      doc_date TEXT,
      deleted_date TEXT NOT NULL,
      payload_json TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_deleted_docs_business ON deleted_documents(business_id, deleted_date);

    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      name TEXT NOT NULL,
      email TEXT,
      mobile TEXT,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'Owner',
      staff_id INTEGER REFERENCES staff_members(id) ON DELETE SET NULL,
      active INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email ON users(lower(email)) WHERE email IS NOT NULL AND email != '';
    CREATE UNIQUE INDEX IF NOT EXISTS idx_users_mobile ON users(mobile) WHERE mobile IS NOT NULL AND mobile != '';

    CREATE TABLE IF NOT EXISTS auth_sessions (
      token TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      business_id INTEGER NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  if (bid && !one("SELECT id FROM users WHERE business_id = ? LIMIT 1", [bid])) {
    const pwdHash = hashPassword("NestBooks@2026");
    run(`INSERT INTO users (business_id, name, email, mobile, password_hash, role, active)
      VALUES (?, 'Owner', 'admin@nestbooks.in', '9876543210', ?, 'Owner', 1)`, [bid, pwdHash]);
  }

  if (bid && !one("SELECT id FROM bank_accounts WHERE business_id = ? LIMIT 1", [bid])) {
    run(`INSERT INTO bank_accounts (business_id, account_type, account_name, opening_balance, current_balance, active)
      VALUES (?, 'Cash', 'Cash in Hand', 0, 0, 1)`, [bid]);
  }

  if (bid && !one("SELECT 1 FROM document_counters WHERE business_id = ? AND document_type = 'tds_voucher'", [bid])) {
    run("INSERT INTO document_counters (business_id, document_type, prefix, next_number) VALUES (?, 'tds_voucher', 'TDS', 1)", [bid]);
  }
  if (bid && !one("SELECT 1 FROM document_counters WHERE business_id = ? AND document_type = 'sales_order'", [bid])) {
    run("INSERT INTO document_counters (business_id, document_type, prefix, next_number) VALUES (?, 'sales_order', 'SO', 1)", [bid]);
  }
  if (bid && !one("SELECT 1 FROM document_counters WHERE business_id = ? AND document_type = 'vendor_refund'", [bid])) {
    run("INSERT INTO document_counters (business_id, document_type, prefix, next_number) VALUES (?, 'vendor_refund', 'VRV', 1)", [bid]);
  }
  if (bid && !one("SELECT 1 FROM document_counters WHERE business_id = ? AND document_type = 'purchase_order'", [bid])) {
    run("INSERT INTO document_counters (business_id, document_type, prefix, next_number) VALUES (?, 'purchase_order', 'PO', 1)", [bid]);
  }
  if (bid && !one("SELECT 1 FROM document_counters WHERE business_id = ? AND document_type = 'expense'", [bid])) {
    run("INSERT INTO document_counters (business_id, document_type, prefix, next_number) VALUES (?, 'expense', 'EXP', 1)", [bid]);
  }
}

let activeRequestBid = null;
function businessId() {
  return activeRequestBid || one("SELECT id FROM businesses ORDER BY id LIMIT 1").id;
}

function getFormatSettings(bid) {
  let row = one("SELECT comma_format, currency_format, date_format FROM format_settings WHERE business_id = ?", [bid]);
  if (!row) {
    run("INSERT INTO format_settings (business_id, comma_format, currency_format, date_format) VALUES (?, '10,00,000', '₹', 'DD-MM-YYYY')", [bid]);
    row = one("SELECT comma_format, currency_format, date_format FROM format_settings WHERE business_id = ?", [bid]);
  }
  return row;
}

const DEFAULT_DOCUMENT_SETTINGS = {
  invoice: { receive_payment: true, cash_discount: true, additional_charges: true, round_off: true, party_balance: false, party_limit: false, show_signature: true },
  quotation: { cash_discount: true, additional_charges: true, round_off: true, show_valid_until: true, show_signature: true },
  "sales-order": { cash_discount: true, additional_charges: true, round_off: true, show_delivery_date: true, show_signature: true },
  "delivery-challan": { additional_charges: false, round_off: true, show_transport: true, show_signature: true },
  "job-work": { additional_charges: true, round_off: true, show_due_date: true, show_signature: true },
  "credit-note": { cash_discount: true, additional_charges: false, round_off: true, party_balance: false, show_signature: true },
  purchase: { receive_payment: true, cash_discount: true, additional_charges: true, round_off: true, party_balance: false, show_signature: true },
  "debit-note": { cash_discount: true, additional_charges: false, round_off: true, party_balance: false, show_signature: true },
  "purchase-order": { cash_discount: true, additional_charges: true, round_off: true, show_delivery_date: true, show_signature: true },
  einvoice: { cash_discount: true, additional_charges: true, round_off: true, show_signature: true },
  ewaybill: { additional_charges: true, round_off: true, show_transport: true, show_signature: true },
  "payment-receipt": { receive_payment: true, round_off: false, show_signature: true }
};

function getDocumentSettings(bid) {
  const rows = all("SELECT doc_type, settings_json FROM document_settings WHERE business_id = ?", [bid]);
  const byType = {};
  rows.forEach(r => {
    try { byType[r.doc_type] = JSON.parse(r.settings_json || "{}"); } catch { byType[r.doc_type] = {}; }
  });
  const result = {};
  Object.entries(DEFAULT_DOCUMENT_SETTINGS).forEach(([docType, defs]) => {
    result[docType] = { ...defs, ...(byType[docType] || {}) };
  });
  return result;
}

const DEFAULT_EXPENSE_CATEGORIES = [
  { name: "Bill & Utilities", color: "#795548", icon_key: "bill" },
  { name: "Food & Dining", color: "#d50000", icon_key: "food" },
  { name: "Gifts & Decorations", color: "#e91e63", icon_key: "gift" },
  { name: "Health & Fitness", color: "#29b6f6", icon_key: "health" },
  { name: "Other", color: "#009688", icon_key: "other" },
  { name: "Personal Care", color: "#3949ab", icon_key: "personal" },
  { name: "Recharge", color: "#fbc02d", icon_key: "recharge" },
  { name: "Shopping", color: "#9c27b0", icon_key: "shopping" },
  { name: "Travel", color: "#ffe100", icon_key: "travel" }
];

function getExpenseCategories(bid) {
  let rows = all("SELECT * FROM expense_categories WHERE business_id = ? ORDER BY id ASC", [bid]);
  if (!rows.length) {
    DEFAULT_EXPENSE_CATEGORIES.forEach(c => {
      run("INSERT INTO expense_categories (business_id, name, color, icon_key, is_default) VALUES (?, ?, ?, ?, 1)",
        [bid, c.name, c.color, c.icon_key]);
    });
    rows = all("SELECT * FROM expense_categories WHERE business_id = ? ORDER BY id ASC", [bid]);
  }
  return rows;
}

function getInventorySettings(bid) {
  let row = one("SELECT * FROM inventory_settings WHERE business_id = ?", [bid]);
  if (!row) {
    run(`INSERT INTO inventory_settings (business_id, stock_value, price_setting, stock_calc, wholesale_price, scan_barcode, secondary_units, item_description, mrp, negative_stock)
      VALUES (?, 'gst_exclusive', 'last_transaction', 'purchase_price', 1, 0, 0, 1, 1, 0)`, [bid]);
    row = one("SELECT * FROM inventory_settings WHERE business_id = ?", [bid]);
  }
  return row;
}

function getAutoPaymentReminder(bid) {
  let row = one("SELECT * FROM auto_payment_reminders WHERE business_id = ?", [bid]);
  if (!row) {
    run("INSERT INTO auto_payment_reminders (business_id, enabled) VALUES (?, 0)", [bid]);
    row = one("SELECT * FROM auto_payment_reminders WHERE business_id = ?", [bid]);
  }
  return row;
}

function nextNumber(type) {
  const bid = businessId();
  let counter = one("SELECT * FROM document_counters WHERE business_id = ? AND document_type = ?", [bid, type]);
  if (!counter) {
    const prefix = type.toUpperCase().slice(0, 3);
    run("INSERT INTO document_counters (business_id, document_type, prefix, next_number) VALUES (?, ?, ?, 1)", [bid, type, prefix]);
    counter = one("SELECT * FROM document_counters WHERE business_id = ? AND document_type = ?", [bid, type]);
  }
  const biz = one("SELECT financial_year FROM businesses WHERE id = ?", [bid]);
  const fyYear = String(biz?.financial_year || "2026-2027").split("-")[0] || "2026";
  const number = `${counter.prefix}-${fyYear}-${String(counter.next_number).padStart(4, "0")}`;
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

function archiveDeletedDoc(bid, { docType, docNumber, partyName = "-", amountVal = 0, docDate = "", payload = {} }) {
  const deletedDate = new Date().toISOString().slice(0, 10);
  run(`INSERT INTO deleted_documents (business_id, doc_type, doc_number, party_name, amount, doc_date, deleted_date, payload_json)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [bid, docType, String(docNumber || "-"), String(partyName || "-"), Number(amountVal || 0), String(docDate || deletedDate), deletedDate, JSON.stringify(payload)]);
}

function restoreDeletedDocRow(bid, trashRow) {
  const data = JSON.parse(trashRow.payload_json || "{}");
  const r = data.row || {};
  const src = data.source;
  if (src === "expense") {
    const expNo = r.expense_number && !one("SELECT id FROM expenses WHERE business_id=? AND expense_number=?", [bid, r.expense_number])
      ? r.expense_number : nextNumber("expense");
    run(`INSERT INTO expenses (business_id, expense_number, category, expense_type, name, supplier_id, vendor, amount, gst_amount, payment_mode, expense_date, reference, status, notes, tag)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
      bid, expNo, r.category || "General", r.expense_type || "Indirect", r.name || "", r.supplier_id || null, r.vendor || "",
      Number(r.amount || 0), Number(r.gst_amount || 0), r.payment_mode || "Cash", r.expense_date || trashRow.doc_date,
      r.reference || null, r.status || "Paid", r.notes || "", r.tag || null
    ]);
  } else if (src === "module_record") {
    run(`INSERT INTO module_records (business_id, module_key, title, record_date, status, amount, party_name, doc_number, notes, meta_json)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
      bid, r.module_key, r.title || "", r.record_date || trashRow.doc_date, r.status || "Draft",
      Number(r.amount || 0), r.party_name || "", r.doc_number || "", r.notes || "", r.meta_json || null
    ]);
  } else if (src === "tds_voucher") {
    const vNo = r.voucher_number && !one("SELECT id FROM tds_vouchers WHERE business_id=? AND voucher_number=?", [bid, r.voucher_number])
      ? r.voucher_number : nextNumber("tds_voucher");
    run(`INSERT INTO tds_vouchers (business_id, voucher_number, voucher_date, party_id, party_name, pan, section, invoice_number, gross_amount, tds_rate, tds_amount, certificate_no, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
      bid, vNo, r.voucher_date || trashRow.doc_date, r.party_id || null, r.party_name || "", r.pan || null,
      r.section || "194C", r.invoice_number || null, Number(r.gross_amount || 0), Number(r.tds_rate || 0),
      Number(r.tds_amount || 0), r.certificate_no || null, r.notes || ""
    ]);
  } else if (src === "vendor_refund") {
    const vNo = r.voucher_number && !one("SELECT id FROM vendor_refund_vouchers WHERE business_id=? AND voucher_number=?", [bid, r.voucher_number])
      ? r.voucher_number : nextNumber("vendor_refund");
    run(`INSERT INTO vendor_refund_vouchers (business_id, voucher_number, refund_date, supplier_id, supplier_name, payment_mode, reference_number, amount, status, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
      bid, vNo, r.refund_date || trashRow.doc_date, r.supplier_id || null, r.supplier_name || "",
      r.payment_mode || "Bank Transfer", r.reference_number || null, Number(r.amount || 0), r.status || "Refunded", r.notes || ""
    ]);
  } else if (src === "purchase") {
    const num = r.number && !one("SELECT id FROM purchases WHERE business_id=? AND number=?", [bid, r.number])
      ? r.number : nextNumber("purchase");
    const newId = run(`INSERT INTO purchases (business_id, supplier_id, number, supplier_invoice_number, purchase_date, due_date, status, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, paid_amount, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
      bid, r.supplier_id, num, r.supplier_invoice_number || null, r.purchase_date || trashRow.doc_date, r.due_date || null,
      r.status || "Unpaid", Number(r.taxable_total || 0), Number(r.cgst_total || 0), Number(r.sgst_total || 0),
      Number(r.igst_total || 0), Number(r.cess_total || 0), Number(r.grand_total || 0), Number(r.paid_amount || 0), r.notes || ""
    ]).lastInsertRowid;
    (data.items || []).forEach(it => {
      run(`INSERT INTO purchase_items (purchase_id, product_id, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
        newId, it.product_id, it.quantity, it.unit, Number(it.rate || 0), Number(it.discount_rate || 0),
        Number(it.taxable_amount || 0), Number(it.gst_rate || 0), Number(it.cgst || 0), Number(it.sgst || 0),
        Number(it.igst || 0), Number(it.cess || 0), Number(it.total || 0)
      ]);
      stockMove(it.product_id, it.quantity, "Purchase Restored", "purchase", Number(newId), r.purchase_date || trashRow.doc_date, num);
    });
  } else if (src === "sales_order") {
    const num = r.number && !one("SELECT id FROM sales_orders WHERE business_id=? AND number=?", [bid, r.number])
      ? r.number : nextNumber("sales_order");
    const newId = run(`INSERT INTO sales_orders (business_id, customer_id, number, order_date, due_date, reference_number, place_of_supply, status, subtotal, discount_total, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
      bid, r.customer_id, num, r.order_date || trashRow.doc_date, r.due_date || null, r.reference_number || null, r.place_of_supply || null,
      r.status || "Open", Number(r.subtotal || 0), Number(r.discount_total || 0), Number(r.taxable_total || 0),
      Number(r.cgst_total || 0), Number(r.sgst_total || 0), Number(r.igst_total || 0), Number(r.cess_total || 0), Number(r.grand_total || 0), r.notes || ""
    ]).lastInsertRowid;
    (data.items || []).forEach(it => run(`INSERT INTO sales_order_items (sales_order_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
      newId, it.product_id, it.description || "", it.hsn_sac || "", it.quantity, it.unit, Number(it.rate || 0),
      Number(it.discount_rate || 0), Number(it.taxable_amount || 0), Number(it.gst_rate || 0),
      Number(it.cgst || 0), Number(it.sgst || 0), Number(it.igst || 0), Number(it.cess || 0), Number(it.total || 0)
    ]));
  } else if (src === "purchase_order") {
    const num = r.number && !one("SELECT id FROM purchase_orders WHERE business_id=? AND number=?", [bid, r.number])
      ? r.number : nextNumber("purchase_order");
    const newId = run(`INSERT INTO purchase_orders (business_id, supplier_id, number, order_date, due_date, reference_number, status, subtotal, discount_total, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
      bid, r.supplier_id, num, r.order_date || trashRow.doc_date, r.due_date || null, r.reference_number || null,
      r.status || "Open", Number(r.subtotal || 0), Number(r.discount_total || 0), Number(r.taxable_total || 0),
      Number(r.cgst_total || 0), Number(r.sgst_total || 0), Number(r.igst_total || 0), Number(r.cess_total || 0), Number(r.grand_total || 0), r.notes || ""
    ]).lastInsertRowid;
    (data.items || []).forEach(it => run(`INSERT INTO purchase_order_items (purchase_order_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
      newId, it.product_id, it.description || "", it.hsn_sac || "", it.quantity, it.unit, Number(it.rate || 0),
      Number(it.discount_rate || 0), Number(it.taxable_amount || 0), Number(it.gst_rate || 0),
      Number(it.cgst || 0), Number(it.sgst || 0), Number(it.igst || 0), Number(it.cess || 0), Number(it.total || 0)
    ]));
  } else if (src === "invoice") {
    const num = r.number && !one("SELECT id FROM invoices WHERE business_id=? AND number=?", [bid, r.number])
      ? r.number : nextNumber("invoice");
    const newId = run(`INSERT INTO invoices (business_id, customer_id, number, invoice_date, due_date, payment_terms, reference_number, salesperson, place_of_supply, status, subtotal, discount_total, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, paid_amount, notes, invoice_type, billing_address, shipping_address, customer_gstin, cash_discount, additional_charges, round_off, terms_conditions, attachment_url, include_signature)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
      bid, r.customer_id, num, r.invoice_date || trashRow.doc_date, r.due_date || null, Number(r.payment_terms || 0),
      r.reference_number || null, r.salesperson || null, r.place_of_supply || null, r.status || "Unpaid",
      Number(r.subtotal || 0), Number(r.discount_total || 0), Number(r.taxable_total || 0), Number(r.cgst_total || 0),
      Number(r.sgst_total || 0), Number(r.igst_total || 0), Number(r.cess_total || 0), Number(r.grand_total || 0),
      Number(r.paid_amount || 0), r.notes || "", r.invoice_type || "Tax", r.billing_address || null,
      r.shipping_address || null, r.customer_gstin || null, Number(r.cash_discount || 0), Number(r.additional_charges || 0),
      Number(r.round_off || 0), r.terms_conditions || null, r.attachment_url || null, r.include_signature ?? 1
    ]).lastInsertRowid;
    (data.items || []).forEach(it => run(`INSERT INTO invoice_items (invoice_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
      newId, it.product_id, it.description || "", it.hsn_sac || "", it.quantity, it.unit, Number(it.rate || 0),
      Number(it.discount_rate || 0), Number(it.taxable_amount || 0), Number(it.gst_rate || 0),
      Number(it.cgst || 0), Number(it.sgst || 0), Number(it.igst || 0), Number(it.cess || 0), Number(it.total || 0)
    ]));
  } else if (src === "quotation") {
    const num = r.number && !one("SELECT id FROM quotations WHERE business_id=? AND number=?", [bid, r.number])
      ? r.number : nextNumber("quotation");
    const newId = run(`INSERT INTO quotations (business_id, customer_id, number, quotation_date, valid_until, status, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
      bid, r.customer_id, num, r.quotation_date || trashRow.doc_date, r.valid_until || null, r.status || "Draft",
      Number(r.taxable_total || 0), Number(r.cgst_total || 0), Number(r.sgst_total || 0), Number(r.igst_total || 0),
      Number(r.cess_total || 0), Number(r.grand_total || 0), r.notes || ""
    ]).lastInsertRowid;
    (data.items || []).forEach(it => run(`INSERT INTO quotation_items (quotation_id, product_id, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
      newId, it.product_id, it.quantity, it.unit, Number(it.rate || 0), Number(it.discount_rate || 0),
      Number(it.taxable_amount || 0), Number(it.gst_rate || 0), Number(it.cgst || 0), Number(it.sgst || 0),
      Number(it.igst || 0), Number(it.cess || 0), Number(it.total || 0)
    ]));
  }
  run("DELETE FROM deleted_documents WHERE id = ? AND business_id = ?", [trashRow.id, bid]);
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
  res.writeHead(code, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Business-Id, X-Client-Platform",
    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS"
  });
  res.end(JSON.stringify(payload));
}

function getAuthSession(req) {
  const auth = String(req.headers.authorization || "");
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : String(req.headers["x-auth-token"] || "").trim();
  if (!token) return null;
  const row = one(`SELECT s.token, s.user_id, s.business_id, s.expires_at, u.name, u.email, u.mobile, u.role, u.active
    FROM auth_sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ?`, [token]);
  if (!row || !row.active) return null;
  if (row.expires_at && row.expires_at < new Date().toISOString()) {
    run("DELETE FROM auth_sessions WHERE token = ?", [token]);
    return null;
  }
  return row;
}

function mapMoney(row, fields) {
  const output = { ...row };
  fields.forEach((field) => { if (field in output) output[field] = amount(output[field]); });
  return output;
}

function createInvoiceFromItems(bid, {
  customerId, number, invoiceDate, dueDate, paymentTerms = 0, referenceNumber = null, salesperson = null,
  placeOfSupply = null, items = [], notes = null, invoiceType = "Tax", billingAddress = null, shippingAddress = null,
  customerGstin = null, cashDiscount = 0, additionalCharges = 0, roundOff = 0, termsConditions = null,
  attachmentUrl = null, includeSignature = 1, clientRequestId = null, recordPaymentAmount = 0, paymentMode = "Cash",
  extraDetails = null, supplyDate = null, reverseCharge = "No", sellerState = null, sellerStateCode = null,
  placeOfSupplyCode = null, challanNo = null, vehicleNo = null, consigneeName = null, consigneeGstin = null,
  consigneeState = null, consigneeStateCode = null, billingState = null, billingStateCode = null,
  sameAsBilling = 1, bankAccountHolder = null, bankAccountNumber = null, bankIfsc = null, bankName = null, bankBranch = null
}) {
  if (clientRequestId) {
    const dup = one("SELECT id, number FROM invoices WHERE business_id = ? AND client_request_id = ?", [bid, String(clientRequestId)]);
    if (dup) return { id: Number(dup.id), number: dup.number, deduplicated: true };
  }
  const customer = one("SELECT * FROM customers WHERE id=? AND business_id=?", [customerId, bid]);
  if (!customer) throw new Error("Select a valid customer.");
  const bizRow = one("SELECT state, state_code, bank_account_holder, bank_account_number, bank_ifsc, bank_name, bank_branch FROM businesses WHERE id=?", [bid]) || {};
  const pos = placeOfSupply || customer.state;
  const { rows, totals } = calcItems(items, pos);
  for (const item of rows) {
    const p = one("SELECT current_stock FROM products WHERE id=?", [item.product_id]);
    if (Number(p.current_stock) < Number(item.quantity)) throw new Error(`Insufficient stock for product #${item.product_id}.`);
  }
  const cashDiscPaise = money(cashDiscount);
  const addChgPaise = money(additionalCharges);
  const roundPaise = money(roundOff);
  const finalGrand = Math.max(0, totals.grand - cashDiscPaise + addChgPaise + roundPaise);
  const invoiceNumber = number || nextNumber("invoice");
  const effSame = sameAsBilling ? 1 : 0;
  const effBillAddr = billingAddress || customer.billing_address || null;
  const effBillState = billingState || pos || customer.state || null;
  const effBillCode = billingStateCode || customer.billing_state_code || placeOfSupplyCode || null;
  const effShipAddr = effSame ? effBillAddr : (shippingAddress || customer.shipping_address || effBillAddr);
  const effConsName = effSame ? customer.name : (consigneeName || customer.name);
  const effConsGstin = effSame ? (customerGstin || customer.gstin || null) : (consigneeGstin || customerGstin || customer.gstin || null);
  const effConsState = effSame ? effBillState : (consigneeState || effBillState);
  const effConsCode = effSame ? effBillCode : (consigneeStateCode || effBillCode);
  const extraJson = extraDetails ? (typeof extraDetails === "string" ? extraDetails : JSON.stringify(extraDetails)) : null;

  const info = run(`INSERT INTO invoices (business_id, customer_id, number, invoice_date, due_date, supply_date, reverse_charge, seller_state, seller_state_code, payment_terms, reference_number, salesperson, place_of_supply, place_of_supply_code, challan_no, vehicle_no, subtotal, discount_total, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes, invoice_type, billing_address, billing_state, billing_state_code, shipping_address, consignee_name, consignee_gstin, consignee_state, consignee_state_code, same_as_billing, customer_gstin, cash_discount, additional_charges, round_off, terms_conditions, bank_account_holder, bank_account_number, bank_ifsc, bank_name, bank_branch, extra_details, attachment_url, include_signature, client_request_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
    bid, customerId, invoiceNumber, invoiceDate, dueDate, supplyDate || invoiceDate, reverseCharge || "No", sellerState || bizRow.state || null, sellerStateCode || bizRow.state_code || null, Number(paymentTerms || 0), referenceNumber, salesperson, pos, placeOfSupplyCode || null, challanNo || null, vehicleNo || null,
    totals.subtotal, totals.discount + cashDiscPaise, totals.taxable, totals.cgst, totals.sgst, totals.igst, totals.cess, finalGrand, notes,
    invoiceType || "Tax", effBillAddr, effBillState, effBillCode, effShipAddr, effConsName, effConsGstin, effConsState, effConsCode, effSame,
    customerGstin || customer.gstin || null, cashDiscPaise, addChgPaise, roundPaise, termsConditions || null,
    bankAccountHolder || bizRow.bank_account_holder || null, bankAccountNumber || bizRow.bank_account_number || null, bankIfsc || bizRow.bank_ifsc || null, bankName || bizRow.bank_name || null, bankBranch || bizRow.bank_branch || null,
    extraJson, attachmentUrl || null,
    includeSignature ? 1 : 0, clientRequestId || null
  ]).lastInsertRowid;
  rows.forEach(item => {
    run(`INSERT INTO invoice_items (invoice_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
      info, item.product_id, item.description, item.hsn_sac, item.quantity, item.unit, item.rate, item.discount_rate,
      item.taxable_amount, item.gst_rate, item.cgst, item.sgst, item.igst, item.cess, item.total
    ]);
    stockMove(item.product_id, -item.quantity, "Sale", "invoice", Number(info), invoiceDate, invoiceNumber);
  });
  addLedger({ partyType: "customer", partyId: customerId, date: invoiceDate, type: "Sales Invoice", reference: invoiceNumber, debit: finalGrand });
  const initPay = money(recordPaymentAmount);
  if (initPay > 0) {
    const applied = Math.min(initPay, finalGrand);
    const status = applied >= finalGrand ? "Paid" : "Partial";
    run("INSERT INTO payments (business_id, party_type, party_id, document_type, document_id, amount, payment_date, payment_mode, reference, notes) VALUES (?, 'customer', ?, 'invoice', ?, ?, ?, ?, ?, 'Paid during invoice creation')", [bid, customerId, Number(info), applied, invoiceDate, paymentMode || "Cash", invoiceNumber]);
    run("UPDATE invoices SET paid_amount = ?, status = ? WHERE id = ?", [applied, status, Number(info)]);
    addLedger({ partyType: "customer", partyId: customerId, date: invoiceDate, type: "Payment Received", reference: invoiceNumber, credit: applied });
  }
  return { id: Number(info), number: invoiceNumber };
}

function createPurchaseFromItems(bid, { supplierId, number = null, supplierInvoiceNumber = null, purchaseDate, dueDate = null, items = [], notes = null }) {
  const supplier = one("SELECT * FROM suppliers WHERE id=? AND business_id=?", [supplierId, bid]);
  if (!supplier) throw new Error("Select a valid supplier.");
  const { rows, totals } = calcItems(items, supplier.state);
  const purchaseNumber = (number || "").trim() || nextNumber("purchase");
  const info = run(`INSERT INTO purchases (business_id, supplier_id, number, supplier_invoice_number, purchase_date, due_date, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [bid, supplierId, purchaseNumber, supplierInvoiceNumber, purchaseDate, dueDate, totals.taxable, totals.cgst, totals.sgst, totals.igst, totals.cess, totals.grand, notes]).lastInsertRowid;
  rows.forEach(item => {
    run(`INSERT INTO purchase_items (purchase_id, product_id, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [info, item.product_id, item.quantity, item.unit, item.rate, item.discount_rate, item.taxable_amount, item.gst_rate, item.cgst, item.sgst, item.igst, item.cess, item.total]);
    stockMove(item.product_id, item.quantity, "Purchase", "purchase", Number(info), purchaseDate, purchaseNumber);
  });
  addLedger({ partyType: "supplier", partyId: supplierId, date: purchaseDate, type: "Purchase Bill", reference: purchaseNumber, debit: totals.grand });
  return { id: Number(info), number: purchaseNumber };
}

function api(req, res, url) {
  const method = req.method;
  const qs = Object.fromEntries(url.searchParams.entries());
  const session = getAuthSession(req);
  const reqBizHeader = req.headers["x-business-id"] ? Number(req.headers["x-business-id"]) : null;
  let bid = session?.business_id || one("SELECT id FROM businesses ORDER BY id LIMIT 1").id;
  if (reqBizHeader && one("SELECT id FROM businesses WHERE id = ?", [reqBizHeader])) {
    bid = reqBizHeader;
  }
  activeRequestBid = bid;

  const isPublicRoute = url.pathname === "/api/health" || url.pathname === "/api/auth/login" || url.pathname === "/api/auth/register" || url.pathname === "/api/app-release" || url.pathname === "/api/app-release/download" || url.pathname === "/api/mobile-ota/manifest";
  const enforceAuth = String(req.headers["x-client-platform"] || "").toLowerCase() === "android" || process.env.REQUIRE_AUTH === "true";
  if (enforceAuth && !isPublicRoute && !session) {
    return send(res, 401, { error: "Authentication required. Please log in again." });
  }
  if (session && session.role === "Viewer" && method !== "GET" && url.pathname !== "/api/auth/logout") {
    return send(res, 403, { error: "Read-only role cannot modify business data." });
  }

  if (method === "GET" && url.pathname === "/api/health") {
    return send(res, 200, { ok: true, app: "Nest Books", version: "1.0.0", time: new Date().toISOString() });
  }

  function getApkReleaseInfo() {
    const rootDir = __dirname;
    const relPath = path.join(rootDir, "NestBooks-release.apk");
    const dbgPath = path.join(rootDir, "NestBooks-debug.apk");
    const apkPath = fs.existsSync(relPath) ? relPath : dbgPath;
    const apkFile = path.basename(apkPath);
    const gradlePath = path.join(rootDir, "mobile", "android", "app", "build.gradle");
    let version = "1.0.0";
    let versionCode = 1;
    try {
      const gradle = fs.readFileSync(gradlePath, "utf8");
      const vm = gradle.match(/versionName\s+"([^"]+)"/);
      const cm = gradle.match(/versionCode\s+(\d+)/);
      if (vm) version = vm[1];
      if (cm) versionCode = Number(cm[1]);
    } catch {}
    if (!fs.existsSync(apkPath)) {
      return { available: false, appName: "Nest Books Android App", packageId: "com.nestbooks.app", version, versionCode };
    }
    const st = fs.statSync(apkPath);
    const sizeMB = `${(st.size / (1024 * 1024)).toFixed(2)} MB`;
    const mtime = Math.floor(st.mtimeMs);
    return {
      available: true,
      appName: "Nest Books Android App",
      packageId: "com.nestbooks.app",
      buildType: apkFile.includes("release") ? "release" : "debug",
      version,
      versionCode,
      filename: `NestBooks-v${version}.apk`,
      sizeBytes: st.size,
      sizeMB,
      updatedAt: st.mtime.toISOString(),
      downloadUrl: `/api/app-release/download?v=${encodeURIComponent(version)}&t=${mtime}`,
      directUrl: `/${apkFile}?v=${encodeURIComponent(version)}&t=${mtime}`
    };
  }

  if (method === "GET" && url.pathname === "/api/app-release") {
    return send(res, 200, getApkReleaseInfo());
  }

  if (method === "GET" && url.pathname === "/api/mobile-ota/manifest") {
    const manifestPath = path.join(__dirname, "mobile-ota", "manifest.json");
    if (!fs.existsSync(manifestPath)) {
      return send(res, 404, { error: "OTA manifest not found." });
    }
    try {
      const raw = fs.readFileSync(manifestPath, "utf8");
      res.writeHead(200, {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        "Pragma": "no-cache",
        "Access-Control-Allow-Origin": "*"
      });
      return res.end(raw);
    } catch (err) {
      return send(res, 500, { error: err.message });
    }
  }

  if (method === "GET" && url.pathname === "/api/app-release/download") {
    const info = getApkReleaseInfo();
    const relPath = path.join(__dirname, "NestBooks-release.apk");
    const dbgPath = path.join(__dirname, "NestBooks-debug.apk");
    const apkPath = fs.existsSync(relPath) ? relPath : dbgPath;
    if (!info.available || !fs.existsSync(apkPath)) {
      return send(res, 404, { error: "APK build not found on server." });
    }
    res.writeHead(200, {
      "Content-Type": "application/vnd.android.package-archive",
      "Content-Length": info.sizeBytes,
      "Content-Disposition": `attachment; filename="${info.filename}"`,
      "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
      "Pragma": "no-cache",
      "Access-Control-Allow-Origin": "*"
    });
    fs.createReadStream(apkPath).pipe(res);
    return;
  }

  if (method === "POST" && url.pathname === "/api/auth/login") {
    return parseJson(req).then((body) => {
      const identifier = String(body.identifier || body.email || body.mobile || "").trim();
      const password = String(body.password || "");
      if (!identifier || !password) return send(res, 400, { error: "Email/mobile and password are required." });
      const user = one(`SELECT * FROM users WHERE active = 1 AND (lower(email) = lower(?) OR mobile = ?) LIMIT 1`, [identifier, identifier]);
      if (!user || !verifyPassword(password, user.password_hash)) {
        return send(res, 401, { error: "Invalid login credentials." });
      }
      const token = crypto.randomBytes(32).toString("hex");
      const expires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
      run("INSERT INTO auth_sessions (token, user_id, business_id, expires_at) VALUES (?, ?, ?, ?)", [token, user.id, user.business_id, expires]);
      const businesses = all("SELECT id, name, state, gstin, logo_url FROM businesses ORDER BY id");
      const business = one("SELECT * FROM businesses WHERE id = ?", [user.business_id]);
      return send(res, 200, {
        token,
        user: { id: user.id, name: user.name, email: user.email, mobile: user.mobile, role: user.role, business_id: user.business_id },
        business,
        businesses
      });
    }).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "POST" && url.pathname === "/api/auth/register") {
    return parseJson(req).then((body) => tx(() => {
      const name = String(body.name || "").trim();
      const email = String(body.email || "").trim().toLowerCase();
      const mobile = String(body.mobile || "").trim();
      const password = String(body.password || "");
      if (!name || (!email && !mobile) || password.length < 6) {
        return send(res, 400, { error: "Name, email or mobile, and password (6+ chars) are required." });
      }
      if (email && one("SELECT id FROM users WHERE lower(email) = ?", [email])) {
        return send(res, 400, { error: "An account with this email already exists." });
      }
      if (mobile && one("SELECT id FROM users WHERE mobile = ?", [mobile])) {
        return send(res, 400, { error: "An account with this mobile already exists." });
      }
      let targetBid = bid;
      if (body.company_name && String(body.company_name).trim()) {
        const bInfo = run("INSERT INTO businesses (name, state) VALUES (?, ?)", [String(body.company_name).trim(), body.state || "Tamil Nadu"]);
        targetBid = Number(bInfo.lastInsertRowid);
      }
      const pwdHash = hashPassword(password);
      const uInfo = run("INSERT INTO users (business_id, name, email, mobile, password_hash, role, active) VALUES (?, ?, ?, ?, ?, ?, 1)",
        [targetBid, name, email || null, mobile || null, pwdHash, body.role || "Owner"]);
      const token = crypto.randomBytes(32).toString("hex");
      const expires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
      run("INSERT INTO auth_sessions (token, user_id, business_id, expires_at) VALUES (?, ?, ?, ?)", [token, Number(uInfo.lastInsertRowid), targetBid, expires]);
      const user = one("SELECT id, name, email, mobile, role, business_id FROM users WHERE id = ?", [Number(uInfo.lastInsertRowid)]);
      return send(res, 201, {
        token,
        user,
        business: one("SELECT * FROM businesses WHERE id = ?", [targetBid]),
        businesses: all("SELECT id, name, state, gstin, logo_url FROM businesses ORDER BY id")
      });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/auth/me") {
    const businesses = all("SELECT id, name, state, gstin, logo_url FROM businesses ORDER BY id");
    const business = one("SELECT * FROM businesses WHERE id = ?", [bid]);
    if (!session) {
      return send(res, 200, { authenticated: false, user: null, business, businesses });
    }
    return send(res, 200, {
      authenticated: true,
      user: { id: session.user_id, name: session.name, email: session.email, mobile: session.mobile, role: session.role, business_id: bid },
      business,
      businesses
    });
  }

  if (method === "POST" && url.pathname === "/api/auth/change-password") {
    return parseJson(req).then((body) => tx(() => {
      const targetUser = session ? one("SELECT * FROM users WHERE id = ?", [session.user_id]) : one("SELECT * FROM users WHERE business_id = ? ORDER BY id LIMIT 1", [bid]);
      if (!targetUser) return send(res, 404, { error: "User account not found." });
      if (!verifyPassword(body.current_password || "", targetUser.password_hash)) {
        return send(res, 400, { error: "Current password is incorrect." });
      }
      const nextPwd = String(body.new_password || "");
      if (nextPwd.length < 6) return send(res, 400, { error: "New password must be at least 6 characters." });
      run("UPDATE users SET password_hash = ? WHERE id = ?", [hashPassword(nextPwd), targetUser.id]);
      return send(res, 200, { ok: true });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "POST" && url.pathname === "/api/auth/logout") {
    if (session) run("DELETE FROM auth_sessions WHERE token = ?", [session.token]);
    return send(res, 200, { ok: true });
  }

  if (method === "POST" && url.pathname === "/api/auth/switch-business") {
    return parseJson(req).then((body) => {
      const targetId = Number(body.business_id);
      const biz = one("SELECT * FROM businesses WHERE id = ?", [targetId]);
      if (!biz) return send(res, 404, { error: "Company not found." });
      if (session) run("UPDATE auth_sessions SET business_id = ? WHERE token = ?", [targetId, session.token]);
      return send(res, 200, { ok: true, business: biz });
    }).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "POST" && url.pathname === "/api/businesses") {
    return parseJson(req).then((body) => tx(() => {
      const name = String(body.name || "").trim();
      if (!name) return send(res, 400, { error: "Company name is required." });
      const info = run(`INSERT INTO businesses (name, gstin, pan, business_type, address, state, phone, email, website, bank_details, upi_id)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
        name, body.gstin || "", body.pan || "", body.business_type || "", body.address || "",
        body.state || "Tamil Nadu", body.phone || "", body.email || "", body.website || "",
        body.bank_details || "", body.upi_id || ""
      ]);
      const newBid = Number(info.lastInsertRowid);
      ["INV", "QUO", "PUR", "PO", "CN", "DN", "DC", "PRO"].forEach((prefix, idx) => {
        const types = ["invoice", "quotation", "purchase", "purchase_order", "credit_note", "debit_note", "delivery_challan", "proforma"];
        run("INSERT INTO document_counters (business_id, document_type, prefix, next_number) VALUES (?, ?, ?, 1)", [newBid, types[idx], prefix]);
      });
      run("INSERT INTO bank_accounts (business_id, account_type, account_name, opening_balance, current_balance, active) VALUES (?, 'Cash', 'Cash in Hand', 0, 0, 1)", [newBid]);
      return send(res, 201, one("SELECT * FROM businesses WHERE id = ?", [newBid]));
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "POST" && url.pathname === "/api/uploads") {
    return parseJson(req).then((body) => {
      const rawData = String(body.dataBase64 || "");
      const m = rawData.match(/^data:([^;]+);base64,(.+)$/s);
      const mime = m ? m[1] : String(body.mimeType || "image/png");
      const b64 = m ? m[2] : rawData;
      if (!b64) return send(res, 400, { error: "No file content provided." });
      const extMap = { "image/png": ".png", "image/jpeg": ".jpg", "image/jpg": ".jpg", "image/webp": ".webp", "application/pdf": ".pdf" };
      const ext = extMap[mime] || path.extname(String(body.filename || "file.png")) || ".png";
      const folder = String(body.folder || "general").replace(/[^a-z0-9_-]/gi, "");
      const dir = path.join(UPLOADS, folder);
      fs.mkdirSync(dir, { recursive: true });
      const fname = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
      const abs = path.join(dir, fname);
      fs.writeFileSync(abs, Buffer.from(b64, "base64"));
      return send(res, 201, { url: `/uploads/${folder}/${fname}` });
    }).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/bootstrap") {
    return send(res, 200, {
      business: one("SELECT * FROM businesses WHERE id = ?", [bid]),
      businesses: all("SELECT id, name, state, gstin, logo_url FROM businesses ORDER BY id"),
      customers: all("SELECT id, name, state, pan, gstin, phone, email, billing_address, shipping_address FROM customers WHERE business_id = ? AND active = 1 ORDER BY name", [bid]),
      suppliers: all("SELECT id, name, state, gstin, phone, email, address FROM suppliers WHERE business_id = ? AND active = 1 ORDER BY name", [bid]),
      products: all("SELECT id, name, sku, hsn_sac, gst_rate, sale_price, purchase_price, primary_unit, current_stock, minimum_stock FROM products WHERE business_id = ? AND active = 1 ORDER BY name", [bid]).map(r => mapMoney(r, ["sale_price", "purchase_price"])),
      categories: all("SELECT * FROM categories WHERE business_id = ? ORDER BY sort_order, name", [bid]),
      format_settings: getFormatSettings(bid),
      current_user: session ? { id: session.user_id, name: session.name, email: session.email, mobile: session.mobile, role: session.role } : null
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
      ...all("SELECT 'Quotation' type, number title, quotation_date date, grand_total amount, status FROM quotations WHERE business_id=? AND number LIKE ? ORDER BY id DESC LIMIT 20", [bid, q]),
      ...all("SELECT 'Sales Order' type, number title, order_date date, grand_total amount, status FROM sales_orders WHERE business_id=? AND number LIKE ? ORDER BY id DESC LIMIT 20", [bid, q]),
      ...all("SELECT 'Purchase Order' type, number title, order_date date, grand_total amount, status FROM purchase_orders WHERE business_id=? AND number LIKE ? ORDER BY id DESC LIMIT 20", [bid, q]),
      ...all("SELECT 'Vendor Refund' type, voucher_number title, refund_date date, amount, status FROM vendor_refund_vouchers WHERE business_id=? AND (voucher_number LIKE ? OR supplier_name LIKE ?) ORDER BY id DESC LIMIT 20", [bid, q, q]),
      ...all("SELECT 'Expense' type, COALESCE(expense_number, name) title, expense_date date, amount, COALESCE(status, 'Paid') status FROM expenses WHERE business_id=? AND (name LIKE ? OR vendor LIKE ? OR category LIKE ? OR expense_number LIKE ?) ORDER BY id DESC LIMIT 20", [bid, q, q, q, q]),
      ...all("SELECT 'TDS Voucher' type, voucher_number title, voucher_date date, tds_amount amount, section status FROM tds_vouchers WHERE business_id=? AND (voucher_number LIKE ? OR party_name LIKE ?) ORDER BY id DESC LIMIT 20", [bid, q, q])
    ];
    return send(res, 200, results.map(r => mapMoney(r, ["amount"])));
  }

  if (method === "GET" && url.pathname === "/api/dashboard") {
    const from = qs.from || "1900-01-01";
    const to = qs.to || "2999-12-31";
    const todayStr = new Date().toISOString().slice(0, 10);
    const scalar = (sql) => amount((one(sql, [bid, from, to]) || { v: 0 }).v);
    const sales = scalar("SELECT COALESCE(SUM(grand_total),0) v FROM invoices WHERE business_id=? AND invoice_date BETWEEN ? AND ?");
    const purchases = scalar("SELECT COALESCE(SUM(grand_total),0) v FROM purchases WHERE business_id=? AND purchase_date BETWEEN ? AND ?");
    const expenses = scalar("SELECT COALESCE(SUM(amount + gst_amount),0) v FROM expenses WHERE business_id=? AND expense_date BETWEEN ? AND ?");
    const cashIn = amount((one("SELECT COALESCE(SUM(amount),0) v FROM payments WHERE business_id=? AND party_type='customer' AND payment_date BETWEEN ? AND ?", [bid, from, to]) || { v: 0 }).v);
    const cashOut = amount((one("SELECT COALESCE(SUM(amount),0) v FROM payments WHERE business_id=? AND party_type='supplier' AND payment_date BETWEEN ? AND ?", [bid, from, to]) || { v: 0 }).v);
    const receivables = amount((one("SELECT COALESCE(SUM(grand_total - paid_amount),0) v FROM invoices WHERE business_id=?", [bid]) || { v: 0 }).v);
    const receivablesOverdue = amount((one("SELECT COALESCE(SUM(MAX(0, grand_total - paid_amount)),0) v FROM invoices WHERE business_id=? AND due_date IS NOT NULL AND due_date != '' AND due_date < ? AND grand_total > paid_amount", [bid, todayStr]) || { v: 0 }).v);
    const receivablesCurrent = Number(Math.max(0, receivables - receivablesOverdue).toFixed(2));
    const payables = amount((one("SELECT COALESCE(SUM(grand_total - paid_amount),0) v FROM purchases WHERE business_id=?", [bid]) || { v: 0 }).v);
    const payablesOverdue = amount((one("SELECT COALESCE(SUM(MAX(0, grand_total - paid_amount)),0) v FROM purchases WHERE business_id=? AND due_date IS NOT NULL AND due_date != '' AND due_date < ? AND grand_total > paid_amount", [bid, todayStr]) || { v: 0 }).v);
    const payablesCurrent = Number(Math.max(0, payables - payablesOverdue).toFixed(2));
    const bankBalance = amount((one("SELECT COALESCE(SUM(current_balance),0) v FROM bank_accounts WHERE business_id=? AND active=1 AND account_type='Bank'", [bid]) || { v: 0 }).v);
    const cashBalance = amount((one("SELECT COALESCE(SUM(current_balance),0) v FROM bank_accounts WHERE business_id=? AND active=1 AND account_type='Cash'", [bid]) || { v: 0 }).v);
    const cashBankTotal = Number((bankBalance + cashBalance).toFixed(2));
    const gstOut = one("SELECT COALESCE(SUM(cgst_total+sgst_total+igst_total+cess_total),0) v FROM invoices WHERE business_id=? AND invoice_date BETWEEN ? AND ?", [bid, from, to]).v;
    const gstIn = one("SELECT COALESCE(SUM(cgst_total+sgst_total+igst_total+cess_total),0) v FROM purchases WHERE business_id=? AND purchase_date BETWEEN ? AND ?", [bid, from, to]).v;
    const gstCollected = amount(gstOut);
    const gstPaid = amount(gstIn);
    const gstToPay = Number(Math.max(0, gstCollected - gstPaid).toFixed(2));
    const monthly = all(`
      SELECT ym, SUM(sales) sales, SUM(purchases) purchases, SUM(collections) collections, SUM(expenses) expenses FROM (
        SELECT substr(invoice_date,1,7) ym, grand_total sales, 0 purchases, 0 collections, 0 expenses FROM invoices WHERE business_id=? AND invoice_date BETWEEN ? AND ?
        UNION ALL SELECT substr(purchase_date,1,7), 0, grand_total, 0, 0 FROM purchases WHERE business_id=? AND purchase_date BETWEEN ? AND ?
        UNION ALL SELECT substr(payment_date,1,7), 0, 0, amount, 0 FROM payments WHERE business_id=? AND party_type='customer' AND payment_date BETWEEN ? AND ?
        UNION ALL SELECT substr(expense_date,1,7), 0, 0, 0, amount+gst_amount FROM expenses WHERE business_id=? AND expense_date BETWEEN ? AND ?
      ) GROUP BY ym ORDER BY ym DESC LIMIT 12`, [bid, from, to, bid, from, to, bid, from, to, bid, from, to])
      .reverse()
      .map(r => ({ ym: r.ym, sales: amount(r.sales), purchases: amount(r.purchases), collections: amount(r.collections), expenses: amount(r.expenses) }));
    return send(res, 200, {
      cards: {
        totalSales: sales, totalPurchases: purchases, totalExpenses: expenses, receivables, payables, cashIn, cashOut,
        receivablesCurrent, receivablesOverdue, payablesCurrent, payablesOverdue,
        bankBalance, cashBalance, cashBankTotal, gstCollected, gstPaid, gstToPay, totalCollections: cashIn,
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
        const sameAs = body.same_as_billing !== undefined ? (body.same_as_billing ? 1 : 0) : 1;
        const shipAddr = sameAs ? body.billing_address : (body.shipping_address || body.billing_address);
        const shipState = sameAs ? body.state : (body.shipping_state || body.state);
        const shipCode = sameAs ? (body.billing_state_code || null) : (body.shipping_state_code || body.billing_state_code || null);
        id = run(`INSERT INTO customers (business_id, name, company, phone, email, gstin, pan, billing_address, shipping_address, state, billing_state_code, shipping_state, shipping_state_code, same_as_billing, city, pincode, opening_balance, credit_limit, payment_terms)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [bid, body.name, body.company, body.phone, body.email, body.gstin, body.pan, body.billing_address, shipAddr, body.state, body.billing_state_code || null, shipState, shipCode, sameAs, body.city || null, body.pincode || null, money(body.opening_balance), money(body.credit_limit), Number(body.payment_terms || 0)]).lastInsertRowid;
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
        const expNo = (body.expense_number || "").trim() || nextNumber("expense");
        const supplierId = body.supplier_id ? Number(body.supplier_id) : null;
        let vendorName = (body.vendor || "").trim();
        if (supplierId && !vendorName) {
          const sup = one("SELECT name FROM suppliers WHERE id=? AND business_id=?", [supplierId, bid]);
          if (sup) vendorName = sup.name;
        }
        id = run(`INSERT INTO expenses (business_id, expense_number, category, expense_type, name, supplier_id, vendor, amount, gst_amount, payment_mode, expense_date, reference, status, notes, tag)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
          bid, expNo, body.category || "General", body.expense_type || "Indirect", body.name, supplierId, vendorName,
          money(body.amount), money(body.gst_amount || 0), body.payment_mode || "Cash",
          body.expense_date || new Date().toISOString().slice(0, 10), body.reference || "", body.status || "Paid",
          body.notes || "", body.tag || "Regular"
        ]).lastInsertRowid;
      }
      audit("create", url.pathname.slice(5), Number(id), body);
      return send(res, 201, { id: Number(id) });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const customerIdMatch = url.pathname.match(/^\/api\/customers\/(\d+)$/);
  if (method === "PUT" && customerIdMatch) {
    const id = Number(customerIdMatch[1]);
    return parseJson(req).then((body) => tx(() => {
      const sameAs = body.same_as_billing !== undefined ? (body.same_as_billing ? 1 : 0) : 1;
      const shipAddr = sameAs ? body.billing_address : (body.shipping_address || body.billing_address);
      const shipState = sameAs ? body.state : (body.shipping_state || body.state);
      const shipCode = sameAs ? (body.billing_state_code || null) : (body.shipping_state_code || body.billing_state_code || null);
      run(`UPDATE customers SET
        name = ?, company = ?, phone = ?, email = ?, gstin = ?, pan = ?,
        billing_address = ?, shipping_address = ?, state = ?, billing_state_code = ?, shipping_state = ?, shipping_state_code = ?, same_as_billing = ?, city = ?, pincode = ?,
        opening_balance = ?, credit_limit = ?, payment_terms = ?
        WHERE id = ? AND business_id = ?`,
        [body.name, body.company, body.phone, body.email, body.gstin, body.pan,
         body.billing_address, shipAddr, body.state, body.billing_state_code || null, shipState, shipCode, sameAs, body.city || null, body.pincode || null,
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
      return { ok: true, id };
    })).then(r => send(res, 200, r)).catch(e => send(res, 400, { error: e.message }));
  }

  const expenseIdMatch = url.pathname.match(/^\/api\/expenses\/(\d+)$/);
  if (method === "PUT" && expenseIdMatch) {
    const id = Number(expenseIdMatch[1]);
    return parseJson(req).then((body) => tx(() => {
      const existing = one("SELECT * FROM expenses WHERE id=? AND business_id=?", [id, bid]);
      if (!existing) throw new Error("Expense not found.");
      const supplierId = body.supplier_id ? Number(body.supplier_id) : null;
      let vendorName = (body.vendor || "").trim();
      if (supplierId && !vendorName) {
        const sup = one("SELECT name FROM suppliers WHERE id=? AND business_id=?", [supplierId, bid]);
        if (sup) vendorName = sup.name;
      }
      run(`UPDATE expenses SET expense_number=?, category=?, expense_type=?, name=?, supplier_id=?, vendor=?, amount=?, gst_amount=?, payment_mode=?, expense_date=?, reference=?, status=?, notes=?, tag=?
        WHERE id=? AND business_id=?`, [
        (body.expense_number || existing.expense_number || "").trim() || nextNumber("expense"),
        body.category || "General", body.expense_type || "Indirect", body.name, supplierId, vendorName,
        money(body.amount), money(body.gst_amount || 0), body.payment_mode || "Cash",
        body.expense_date || existing.expense_date, body.reference || "", body.status || "Paid",
        body.notes || "", body.tag || "Regular", id, bid
      ]);
      audit("update", "expenses", id, body);
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "DELETE" && expenseIdMatch) {
    const id = Number(expenseIdMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      const exp = one("SELECT * FROM expenses WHERE id=? AND business_id=?", [id, bid]);
      if (exp) {
        archiveDeletedDoc(bid, {
          docType: "Expense",
          docNumber: exp.expense_number || `EXP-${id}`,
          partyName: exp.vendor || exp.name || "-",
          amountVal: Number(exp.amount || 0) + Number(exp.gst_amount || 0),
          docDate: exp.expense_date,
          payload: { source: "expense", row: exp }
        });
      }
      run("DELETE FROM expenses WHERE id=? AND business_id=?", [id, bid]);
      audit("delete", "expenses", id, { id });
      return { ok: true, id };
    })).then(r => send(res, 200, r)).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/invoices") {
    const params = [bid];
    let where = "i.business_id=?";
    if (qs.type) {
      where += " AND COALESCE(i.invoice_type, 'Tax')=?";
      params.push(qs.type);
    }
    const rows = all(`SELECT i.*, c.name customer_name FROM invoices i JOIN customers c ON c.id=i.customer_id WHERE ${where} ORDER BY i.id DESC`, params)
      .map(r => mapMoney(r, ["subtotal","discount_total","taxable_total","cgst_total","sgst_total","igst_total","cess_total","grand_total","paid_amount","cash_discount","additional_charges","round_off"]));
    return send(res, 200, rows);
  }

  const invoiceIdMatch = url.pathname.match(/^\/api\/invoices\/(\d+)$/);
  if (method === "GET" && invoiceIdMatch) {
    const inv = one(`SELECT i.*, c.name customer_name, c.phone customer_phone, c.email customer_email, c.billing_address customer_billing_address, c.shipping_address customer_shipping_address, c.state customer_state, c.gstin customer_gstin_default
      FROM invoices i JOIN customers c ON c.id = i.customer_id WHERE i.id = ? AND i.business_id = ?`, [Number(invoiceIdMatch[1]), bid]);
    if (!inv) return send(res, 404, { error: "Invoice not found." });
    const items = all(`SELECT ii.*, p.name product_name FROM invoice_items ii JOIN products p ON p.id = ii.product_id WHERE ii.invoice_id = ?`, [inv.id])
      .map(i => mapMoney(i, ["rate", "taxable_amount", "cgst", "sgst", "igst", "cess", "total"]));
    const invPayments = all(`SELECT * FROM payments WHERE business_id = ? AND document_type = 'invoice' AND document_id = ? ORDER BY id DESC`, [bid, inv.id])
      .map(p => mapMoney(p, ["amount"]));
    return send(res, 200, {
      ...mapMoney(inv, ["subtotal","discount_total","taxable_total","cgst_total","sgst_total","igst_total","cess_total","grand_total","paid_amount","cash_discount","additional_charges","round_off"]),
      extra_details: (() => { try { return typeof inv.extra_details === "string" && inv.extra_details ? JSON.parse(inv.extra_details) : inv.extra_details; } catch { return null; } })(),
      items,
      payments: invPayments
    });
  }

  if (method === "POST" && url.pathname === "/api/invoices") {
    return parseJson(req).then((body) => tx(() => {
      const created = createInvoiceFromItems(bid, {
        customerId: body.customer_id,
        number: body.number,
        invoiceDate: body.invoice_date,
        dueDate: body.due_date,
        supplyDate: body.supply_date,
        reverseCharge: body.reverse_charge,
        sellerState: body.seller_state,
        sellerStateCode: body.seller_state_code,
        paymentTerms: body.payment_terms,
        referenceNumber: body.reference_number,
        salesperson: body.salesperson,
        placeOfSupply: body.place_of_supply,
        placeOfSupplyCode: body.place_of_supply_code,
        challanNo: body.challan_no,
        vehicleNo: body.vehicle_no,
        items: body.items || [],
        notes: body.notes,
        invoiceType: body.invoice_type,
        billingAddress: body.billing_address,
        billingState: body.billing_state,
        billingStateCode: body.billing_state_code,
        shippingAddress: body.shipping_address,
        consigneeName: body.consignee_name,
        consigneeGstin: body.consignee_gstin,
        consigneeState: body.consignee_state,
        consigneeStateCode: body.consignee_state_code,
        sameAsBilling: body.same_as_billing !== undefined ? (body.same_as_billing ? 1 : 0) : 1,
        customerGstin: body.customer_gstin,
        cashDiscount: body.cash_discount,
        additionalCharges: body.additional_charges,
        roundOff: body.round_off,
        termsConditions: body.terms_conditions,
        bankAccountHolder: body.bank_account_holder,
        bankAccountNumber: body.bank_account_number,
        bankIfsc: body.bank_ifsc,
        bankName: body.bank_name,
        bankBranch: body.bank_branch,
        extraDetails: body.extra_details,
        attachmentUrl: body.attachment_url,
        includeSignature: body.include_signature !== undefined ? body.include_signature : 1,
        clientRequestId: body.client_request_id,
        recordPaymentAmount: body.record_payment_amount,
        paymentMode: body.payment_mode
      });
      audit("create", "invoice", created.id, body);
      return send(res, 201, created);
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "PUT" && invoiceIdMatch) {
    const id = Number(invoiceIdMatch[1]);
    return parseJson(req).then((body) => tx(() => {
      const existing = one("SELECT * FROM invoices WHERE id = ? AND business_id = ?", [id, bid]);
      if (!existing) throw new Error("Invoice not found.");
      const customerId = Number(body.customer_id || existing.customer_id);
      const customer = one("SELECT * FROM customers WHERE id = ? AND business_id = ?", [customerId, bid]);
      if (!customer) throw new Error("Select a valid customer.");
      const pos = body.place_of_supply || existing.place_of_supply || customer.state;
      const oldItems = all("SELECT product_id, quantity FROM invoice_items WHERE invoice_id = ?", [id]);
      oldItems.forEach(it => stockMove(it.product_id, it.quantity, "Invoice Edit Reversal", "invoice", id, existing.invoice_date, existing.number));
      const { rows, totals } = calcItems(body.items || [], pos);
      for (const item of rows) {
        const p = one("SELECT current_stock FROM products WHERE id=?", [item.product_id]);
        if (Number(p.current_stock) < Number(item.quantity)) throw new Error(`Insufficient stock for product #${item.product_id}.`);
      }
      const cashDiscPaise = money(body.cash_discount ?? amount(existing.cash_discount));
      const addChgPaise = money(body.additional_charges ?? amount(existing.additional_charges));
      const roundPaise = money(body.round_off ?? amount(existing.round_off));
      const finalGrand = Math.max(0, totals.grand - cashDiscPaise + addChgPaise + roundPaise);
      const status = Number(existing.paid_amount || 0) >= finalGrand ? "Paid" : Number(existing.paid_amount || 0) > 0 ? "Partial" : (body.status || "Unpaid");
      const effSame = body.same_as_billing !== undefined ? (body.same_as_billing ? 1 : 0) : (existing.same_as_billing ?? 1);
      const effBillAddr = body.billing_address ?? existing.billing_address;
      const effBillState = body.billing_state ?? body.place_of_supply ?? existing.billing_state ?? pos;
      const effBillCode = body.billing_state_code ?? existing.billing_state_code ?? null;
      const effShipAddr = effSame ? effBillAddr : (body.shipping_address ?? existing.shipping_address ?? effBillAddr);
      const effConsName = effSame ? customer.name : (body.consignee_name ?? existing.consignee_name ?? customer.name);
      const effConsGstin = effSame ? (body.customer_gstin ?? existing.customer_gstin) : (body.consignee_gstin ?? existing.consignee_gstin ?? body.customer_gstin);
      const effConsState = effSame ? effBillState : (body.consignee_state ?? existing.consignee_state ?? effBillState);
      const effConsCode = effSame ? effBillCode : (body.consignee_state_code ?? existing.consignee_state_code ?? effBillCode);
      const extraJson = body.extra_details !== undefined ? (typeof body.extra_details === "string" ? body.extra_details : JSON.stringify(body.extra_details)) : (existing.extra_details ?? null);
      run(`UPDATE invoices SET customer_id=?, number=?, invoice_date=?, due_date=?, supply_date=?, reverse_charge=?, seller_state=?, seller_state_code=?, payment_terms=?, reference_number=?, salesperson=?, place_of_supply=?, place_of_supply_code=?, challan_no=?, vehicle_no=?, status=?, subtotal=?, discount_total=?, taxable_total=?, cgst_total=?, sgst_total=?, igst_total=?, cess_total=?, grand_total=?, notes=?, invoice_type=?, billing_address=?, billing_state=?, billing_state_code=?, shipping_address=?, consignee_name=?, consignee_gstin=?, consignee_state=?, consignee_state_code=?, same_as_billing=?, customer_gstin=?, cash_discount=?, additional_charges=?, round_off=?, terms_conditions=?, bank_account_holder=?, bank_account_number=?, bank_ifsc=?, bank_name=?, bank_branch=?, extra_details=?, attachment_url=?, include_signature=? WHERE id=? AND business_id=?`, [
        customerId, body.number || existing.number, body.invoice_date || existing.invoice_date, body.due_date ?? existing.due_date,
        body.supply_date ?? existing.supply_date ?? body.invoice_date ?? existing.invoice_date, body.reverse_charge ?? existing.reverse_charge ?? "No",
        body.seller_state ?? existing.seller_state ?? null, body.seller_state_code ?? existing.seller_state_code ?? null,
        Number(body.payment_terms ?? existing.payment_terms), body.reference_number ?? existing.reference_number, body.salesperson ?? existing.salesperson,
        pos, body.place_of_supply_code ?? existing.place_of_supply_code ?? null, body.challan_no ?? existing.challan_no ?? null, body.vehicle_no ?? existing.vehicle_no ?? null, status,
        totals.subtotal, totals.discount + cashDiscPaise, totals.taxable, totals.cgst, totals.sgst, totals.igst, totals.cess, finalGrand,
        body.notes ?? existing.notes, body.invoice_type || existing.invoice_type || "Tax", effBillAddr, effBillState, effBillCode,
        effShipAddr, effConsName, effConsGstin, effConsState, effConsCode, effSame, body.customer_gstin ?? existing.customer_gstin,
        cashDiscPaise, addChgPaise, roundPaise, body.terms_conditions ?? existing.terms_conditions,
        body.bank_account_holder ?? existing.bank_account_holder ?? null, body.bank_account_number ?? existing.bank_account_number ?? null,
        body.bank_ifsc ?? existing.bank_ifsc ?? null, body.bank_name ?? existing.bank_name ?? null, body.bank_branch ?? existing.bank_branch ?? null,
        extraJson, body.attachment_url ?? existing.attachment_url,
        body.include_signature !== undefined ? (body.include_signature ? 1 : 0) : existing.include_signature, id, bid
      ]);
      run("DELETE FROM invoice_items WHERE invoice_id = ?", [id]);
      rows.forEach(item => {
        run(`INSERT INTO invoice_items (invoice_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
          id, item.product_id, item.description, item.hsn_sac, item.quantity, item.unit, item.rate, item.discount_rate,
          item.taxable_amount, item.gst_rate, item.cgst, item.sgst, item.igst, item.cess, item.total
        ]);
        stockMove(item.product_id, -item.quantity, "Sale", "invoice", id, body.invoice_date || existing.invoice_date, existing.number);
      });
      audit("update", "invoice", id, body);
      return send(res, 200, { ok: true, id, number: existing.number });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const invDuplicateMatch = url.pathname.match(/^\/api\/invoices\/(\d+)\/duplicate$/);
  if (method === "POST" && invDuplicateMatch) {
    return Promise.resolve().then(() => tx(() => {
      const id = Number(invDuplicateMatch[1]);
      const inv = one("SELECT * FROM invoices WHERE id = ? AND business_id = ?", [id, bid]);
      if (!inv) throw new Error("Invoice not found.");
      const items = all("SELECT product_id, description, hsn_sac, quantity, unit, rate, discount_rate, gst_rate FROM invoice_items WHERE invoice_id = ?", [id])
        .map(it => ({ ...it, rate: amount(it.rate) }));
      const created = createInvoiceFromItems(bid, {
        customerId: inv.customer_id,
        invoiceDate: new Date().toISOString().slice(0, 10),
        dueDate: inv.due_date,
        paymentTerms: inv.payment_terms,
        placeOfSupply: inv.place_of_supply,
        items,
        notes: inv.notes,
        invoiceType: inv.invoice_type || "Tax",
        billingAddress: inv.billing_address,
        shippingAddress: inv.shipping_address,
        customerGstin: inv.customer_gstin,
        cashDiscount: amount(inv.cash_discount || 0),
        additionalCharges: amount(inv.additional_charges || 0),
        roundOff: amount(inv.round_off || 0),
        termsConditions: inv.terms_conditions,
        includeSignature: inv.include_signature
      });
      return send(res, 201, created);
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const invCancelMatch = url.pathname.match(/^\/api\/invoices\/(\d+)\/cancel$/);
  if (method === "POST" && invCancelMatch) {
    const id = Number(invCancelMatch[1]);
    run("UPDATE invoices SET status = 'Cancelled' WHERE id = ? AND business_id = ?", [id, bid]);
    audit("cancel", "invoice", id, { id });
    return send(res, 200, { ok: true, id });
  }

  if (method === "DELETE" && invoiceIdMatch) {
    const id = Number(invoiceIdMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      const inv = one("SELECT * FROM invoices WHERE id = ? AND business_id = ?", [id, bid]);
      if (!inv) throw new Error("Invoice not found.");
      if (Number(inv.paid_amount || 0) > 0) throw new Error("Cannot delete an invoice with recorded payments. Cancel it instead.");
      const items = all("SELECT * FROM invoice_items WHERE invoice_id = ?", [id]);
      const cust = one("SELECT name FROM customers WHERE id = ?", [inv.customer_id]);
      archiveDeletedDoc(bid, {
        docType: inv.invoice_type === "Retail" ? "Retail Invoice" : "Tax Invoice",
        docNumber: inv.number,
        partyName: cust?.name || "-",
        amountVal: Number(inv.grand_total || 0),
        docDate: inv.invoice_date,
        payload: { source: "invoice", row: inv, items }
      });
      items.forEach(it => stockMove(it.product_id, it.quantity, "Invoice Delete Reversal", "invoice", id, inv.invoice_date, inv.number));
      run("UPDATE quotations SET converted_invoice_id = NULL WHERE converted_invoice_id = ? AND business_id = ?", [id, bid]);
      run("UPDATE sales_orders SET converted_invoice_id = NULL WHERE converted_invoice_id = ? AND business_id = ?", [id, bid]);
      run("DELETE FROM invoices WHERE id = ? AND business_id = ?", [id, bid]);
      audit("delete", "invoice", id, { id });
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/purchases") {
    const rows = all(`SELECT p.*, s.name supplier_name FROM purchases p JOIN suppliers s ON s.id=p.supplier_id WHERE p.business_id=? ORDER BY p.purchase_date DESC, p.id DESC`, [bid]).map(r => mapMoney(r, ["taxable_total","cgst_total","sgst_total","igst_total","cess_total","grand_total","paid_amount"]));
    return send(res, 200, rows);
  }

  const purchaseIdMatch = url.pathname.match(/^\/api\/purchases\/(\d+)$/);
  if (method === "GET" && purchaseIdMatch) {
    const p = one(`SELECT p.*, s.name supplier_name FROM purchases p JOIN suppliers s ON s.id=p.supplier_id WHERE p.id=? AND p.business_id=?`, [Number(purchaseIdMatch[1]), bid]);
    if (!p) return send(res, 404, { error: "Purchase not found." });
    const items = all(`SELECT pi.*, pr.name product_name FROM purchase_items pi JOIN products pr ON pr.id=pi.product_id WHERE pi.purchase_id=?`, [p.id])
      .map(i => mapMoney(i, ["rate", "taxable_amount", "cgst", "sgst", "igst", "cess", "total"]));
    return send(res, 200, { ...mapMoney(p, ["taxable_total","cgst_total","sgst_total","igst_total","cess_total","grand_total","paid_amount"]), items });
  }

  if (method === "POST" && url.pathname === "/api/purchases") {
    return parseJson(req).then((body) => tx(() => {
      const created = createPurchaseFromItems(bid, {
        supplierId: body.supplier_id,
        number: body.number,
        supplierInvoiceNumber: body.supplier_invoice_number,
        purchaseDate: body.purchase_date,
        dueDate: body.due_date,
        items: body.items || [],
        notes: body.notes
      });
      audit("create", "purchase", created.id, body);
      return send(res, 201, created);
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "DELETE" && purchaseIdMatch) {
    const id = Number(purchaseIdMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      const p = one("SELECT * FROM purchases WHERE id=? AND business_id=?", [id, bid]);
      if (!p) throw new Error("Purchase not found.");
      if (Number(p.paid_amount || 0) > 0) throw new Error("Cannot delete a purchase with recorded payments.");
      const items = all("SELECT * FROM purchase_items WHERE purchase_id=?", [id]);
      const sup = one("SELECT name FROM suppliers WHERE id=?", [p.supplier_id]);
      archiveDeletedDoc(bid, {
        docType: "Purchase",
        docNumber: p.number,
        partyName: sup?.name || "-",
        amountVal: Number(p.grand_total || 0),
        docDate: p.purchase_date,
        payload: { source: "purchase", row: p, items }
      });
      items.forEach(item => stockMove(item.product_id, -item.quantity, "Purchase Reversal", "purchase", id, p.purchase_date, p.number));
      run("DELETE FROM purchases WHERE id=? AND business_id=?", [id, bid]);
      audit("delete", "purchase", id, { id });
      return send(res, 200, { ok: true, id });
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

  const quotationMatch = url.pathname.match(/^\/api\/quotations\/(\d+)$/);
  if (method === "GET" && quotationMatch) {
    const qId = Number(quotationMatch[1]);
    const q = one(`SELECT q.*, c.name customer_name, c.gstin customer_gstin, c.phone customer_phone, c.state customer_state, c.billing_address customer_address, c.shipping_address
      FROM quotations q JOIN customers c ON c.id=q.customer_id WHERE q.id=? AND q.business_id=?`, [qId, bid]);
    if (!q) return send(res, 404, { error: "Quotation not found" });
    const items = all(`SELECT qi.*, p.name product_name, p.hsn_sac FROM quotation_items qi JOIN products p ON p.id=qi.product_id WHERE qi.quotation_id=?`, [q.id])
      .map(i => mapMoney(i, ["rate", "taxable_amount", "cgst", "sgst", "igst", "cess", "total"]));
    return send(res, 200, {
      ...mapMoney(q, ["taxable_total", "cgst_total", "sgst_total", "igst_total", "cess_total", "grand_total"]),
      items
    });
  }

  if (method === "PUT" && quotationMatch) {
    const qId = Number(quotationMatch[1]);
    return parseJson(req).then((body) => tx(() => {
      const existing = one("SELECT * FROM quotations WHERE id=? AND business_id=?", [qId, bid]);
      if (!existing) throw new Error("Quotation not found.");
      const customer = one("SELECT * FROM customers WHERE id=? AND business_id=?", [body.customer_id || existing.customer_id, bid]);
      if (!customer) throw new Error("Select a valid customer.");
      const { rows, totals } = calcItems(body.items || [], body.place_of_supply || customer.state);
      run(`UPDATE quotations SET customer_id=?, number=?, quotation_date=?, valid_until=?, status=?, taxable_total=?, cgst_total=?, sgst_total=?, igst_total=?, cess_total=?, grand_total=?, notes=?
        WHERE id=? AND business_id=?`, [
        customer.id, body.number || existing.number, body.quotation_date || existing.quotation_date,
        body.valid_until !== undefined ? body.valid_until : existing.valid_until,
        body.status || existing.status, totals.taxable, totals.cgst, totals.sgst, totals.igst, totals.cess, totals.grand,
        body.notes !== undefined ? body.notes : existing.notes, qId, bid
      ]);
      run("DELETE FROM quotation_items WHERE quotation_id=?", [qId]);
      rows.forEach(item => run(`INSERT INTO quotation_items (quotation_id, product_id, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [qId, item.product_id, item.quantity, item.unit, item.rate, item.discount_rate, item.taxable_amount, item.gst_rate, item.cgst, item.sgst, item.igst, item.cess, item.total]));
      audit("update", "quotation", qId, body);
      return send(res, 200, { ok: true, id: qId, number: body.number || existing.number });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "DELETE" && quotationMatch) {
    const qId = Number(quotationMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      const q = one("SELECT q.*, c.name customer_name FROM quotations q LEFT JOIN customers c ON c.id=q.customer_id WHERE q.id=? AND q.business_id=?", [qId, bid]);
      if (!q) throw new Error("Quotation not found.");
      const items = all("SELECT * FROM quotation_items WHERE quotation_id=?", [qId]);
      archiveDeletedDoc(bid, {
        docType: "Quotation",
        docNumber: q.number,
        partyName: q.customer_name || "-",
        amountVal: amount(q.grand_total),
        docDate: q.quotation_date,
        payload: { source: "quotation", row: q, items }
      });
      run("DELETE FROM quotation_items WHERE quotation_id=?", [qId]);
      run("DELETE FROM quotations WHERE id=? AND business_id=?", [qId, bid]);
      audit("delete", "quotation", qId, { id: qId, number: q.number });
      return send(res, 200, { ok: true, id: qId });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const convertMatch = url.pathname.match(/^\/api\/quotations\/(\d+)\/convert$/);
  if (method === "POST" && convertMatch) {
    return parseJson(req).then((body) => tx(() => {
      const q = one("SELECT * FROM quotations WHERE id=? AND business_id=?", [Number(convertMatch[1]), bid]);
      if (!q) throw new Error("Quotation not found.");
      if (q.converted_invoice_id) throw new Error("Quotation already converted.");
      const items = all("SELECT product_id, quantity, unit, rate, discount_rate, gst_rate FROM quotation_items WHERE quotation_id=?", [q.id]).map(i => ({ ...i, rate: amount(i.rate) }));
      const created = createInvoiceFromItems(bid, {
        customerId: q.customer_id,
        invoiceDate: body.invoice_date || new Date().toISOString().slice(0, 10),
        dueDate: body.due_date || q.valid_until,
        items,
        notes: `Converted from ${q.number}`
      });
      run("UPDATE quotations SET status='Accepted', converted_invoice_id=? WHERE id=?", [created.id, q.id]);
      return send(res, 201, created);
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

  const repMatch = url.pathname.match(/^\/api\/reports\/(sales|purchases|stock|profit|outstanding)$/);
  if (method === "GET" && repMatch) {
    const rt = repMatch[1];
    if (rt === "sales") return send(res, 200, all("SELECT i.*, c.name customer_name FROM invoices i JOIN customers c ON c.id=i.customer_id WHERE i.business_id=? ORDER BY i.id DESC", [bid]).map(r => mapMoney(r, ["grand_total", "taxable_total", "paid_amount"])));
    if (rt === "purchases") return send(res, 200, all("SELECT p.*, s.name supplier_name FROM purchases p JOIN suppliers s ON s.id=p.supplier_id WHERE p.business_id=? ORDER BY p.id DESC", [bid]).map(r => mapMoney(r, ["grand_total", "taxable_total", "paid_amount"])));
    if (rt === "stock") {
      const prods = all("SELECT id, name, hsn_sac, primary_unit, current_stock, purchase_price, sale_price FROM products WHERE business_id=? AND active=1 ORDER BY name", [bid]).map(r => mapMoney(r, ["purchase_price", "sale_price"]));
      return send(res, 200, prods.map(p => ({ ...p, stock_value: Number((Number(p.current_stock || 0) * Number(p.purchase_price || p.sale_price || 0)).toFixed(2)) })));
    }
    if (rt === "outstanding") return send(res, 200, all("SELECT i.number, i.invoice_date, c.name customer_name, i.grand_total, i.paid_amount, (i.grand_total - i.paid_amount) balance, i.status FROM invoices i JOIN customers c ON c.id=i.customer_id WHERE i.business_id=? AND i.grand_total > i.paid_amount ORDER BY i.id DESC", [bid]).map(r => mapMoney(r, ["grand_total", "paid_amount", "balance"])));
    const s = amount((one("SELECT COALESCE(SUM(grand_total),0) v FROM invoices WHERE business_id=?", [bid]) || { v: 0 }).v);
    const p = amount((one("SELECT COALESCE(SUM(grand_total),0) v FROM purchases WHERE business_id=?", [bid]) || { v: 0 }).v);
    const e = amount((one("SELECT COALESCE(SUM(amount+gst_amount),0) v FROM expenses WHERE business_id=?", [bid]) || { v: 0 }).v);
    return send(res, 200, [{ label: "Total Sales", profit: s }, { label: "Total Purchases", profit: -p }, { label: "Total Expenses", profit: -e }, { label: "Net Profit", profit: Number((s - p - e).toFixed(2)) }]);
  }

  if (method === "GET" && url.pathname === "/api/module-records") {
    if (!qs.module) return send(res, 400, { error: "Module is required." });
    const rows = all("SELECT * FROM module_records WHERE business_id=? AND module_key=? ORDER BY id DESC", [bid, qs.module])
      .map(r => mapMoney(r, ["amount"]));
    return send(res, 200, rows.map(r => {
      const parsed = r.data ? JSON.parse(r.data) : {};
      return {
        ...r,
        doc_number: parsed.doc_number || "",
        party_name: parsed.party_name || parsed.party || "",
        data: parsed
      };
    }));
  }

  if (method === "POST" && url.pathname === "/api/module-records") {
    return parseJson(req).then((body) => tx(() => {
      if (!body.module_key || !body.title) throw new Error("Module and title are required.");
      const mergedData = { ...(body.data || {}), doc_number: body.doc_number || body.data?.doc_number || "", party_name: body.party_name || body.data?.party_name || "" };
      const id = run(`INSERT INTO module_records (business_id, module_key, title, status, amount, record_date, notes, data)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, [bid, body.module_key, body.title, body.status || "Active", money(body.amount), body.record_date || new Date().toISOString().slice(0, 10), body.notes || "", JSON.stringify(mergedData)]).lastInsertRowid;
      audit("create", body.module_key, Number(id), body);
      return send(res, 201, { id: Number(id) });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const moduleRecMatch = url.pathname.match(/^\/api\/module-records\/(\d+)$/);
  if (method === "PUT" && moduleRecMatch) {
    const id = Number(moduleRecMatch[1]);
    return parseJson(req).then((body) => tx(() => {
      const rec = one("SELECT * FROM module_records WHERE id=? AND business_id=?", [id, bid]);
      if (!rec) throw new Error("Record not found.");
      const prevData = rec.data ? JSON.parse(rec.data) : {};
      const mergedData = {
        ...prevData,
        ...(body.data || {}),
        doc_number: body.doc_number ?? body.data?.doc_number ?? prevData.doc_number ?? "",
        party_name: body.party_name ?? body.data?.party_name ?? prevData.party_name ?? ""
      };
      run(`UPDATE module_records SET title=?, status=?, amount=?, record_date=?, notes=?, data=? WHERE id=? AND business_id=?`,
        [body.title ?? rec.title, body.status ?? rec.status, money(body.amount ?? amount(rec.amount)), body.record_date ?? rec.record_date, body.notes ?? rec.notes, JSON.stringify(mergedData), id, bid]);
      audit("update", rec.module_key, id, body);
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }
  if (method === "DELETE" && moduleRecMatch) {
    const id = Number(moduleRecMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      const rec = one("SELECT * FROM module_records WHERE id=? AND business_id=?", [id, bid]);
      if (rec && rec.module_key !== "digital-signature") {
        const parsed = rec.data ? JSON.parse(rec.data) : {};
        const prettyType = String(rec.module_key || "Document").replaceAll("-", " ").replace(/\b\w/g, c => c.toUpperCase());
        archiveDeletedDoc(bid, {
          docType: prettyType,
          docNumber: parsed.doc_number || rec.title || `DOC-${id}`,
          partyName: parsed.party_name || "-",
          amountVal: Number(rec.amount || 0),
          docDate: rec.record_date,
          payload: { source: "module_record", row: rec }
        });
      }
      run("DELETE FROM module_records WHERE id=? AND business_id=?", [id, bid]);
      audit("delete", "module_records", id, { id });
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/digital-signature/profile") {
    const profile = one("SELECT * FROM digital_signature_profiles WHERE business_id = ?", [bid]) || null;
    return send(res, 200, profile);
  }

  if (method === "POST" && url.pathname === "/api/digital-signature/profile") {
    return parseJson(req).then((body) => tx(() => {
      const signerName = (body.signer_name || "").trim();
      if (!signerName) throw new Error("Authorised signatory name is required.");
      const rawId = String(body.id_number || "").replace(/\s+/g, "").trim();
      const tail = rawId.length >= 4 ? rawId.slice(-4) : (rawId || "0123");
      const idType = body.id_type || "Aadhaar eSign";
      const maskedId = idType === "Aadhaar eSign" ? `XXXX-XXXX-${tail}` : `CERT-${tail}`;
      const existing = one("SELECT id, credits_remaining FROM digital_signature_profiles WHERE business_id = ?", [bid]);
      if (existing) {
        run(`UPDATE digital_signature_profiles SET signer_name=?, designation=?, id_type=?, masked_id=?, verified=1, verified_at=CURRENT_TIMESTAMP WHERE business_id=?`, [
          signerName, (body.designation || "").trim(), idType, maskedId, bid
        ]);
      } else {
        run(`INSERT INTO digital_signature_profiles (business_id, signer_name, designation, id_type, masked_id, credits_remaining, verified)
          VALUES (?, ?, ?, ?, ?, 3, 1)`, [bid, signerName, (body.designation || "").trim(), idType, maskedId]);
      }
      audit("verify", "digital_signature", bid, { signerName, idType, maskedId });
      return send(res, 201, one("SELECT * FROM digital_signature_profiles WHERE business_id = ?", [bid]));
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "DELETE" && url.pathname === "/api/digital-signature/profile") {
    return Promise.resolve().then(() => tx(() => {
      run("DELETE FROM digital_signature_profiles WHERE business_id = ?", [bid]);
      audit("reset", "digital_signature", bid, { reset: true });
      return send(res, 200, { ok: true });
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
  if (method === "PUT" && coaMatch) {
    const id = Number(coaMatch[1]);
    return parseJson(req).then((body) => tx(() => {
      const existing = one("SELECT * FROM chart_of_accounts WHERE id = ? AND business_id = ?", [id, bid]);
      if (!existing) throw new Error("Account not found.");
      run(`UPDATE chart_of_accounts SET account_name=?, account_type=?, account_group=?, sub_accounts_count=?, balance=? WHERE id=? AND business_id=?`, [
        (body.account_name || existing.account_name).trim(),
        body.account_type || existing.account_type,
        body.account_group || existing.account_group,
        Number(body.sub_accounts_count ?? existing.sub_accounts_count ?? 0),
        Number(body.balance ?? existing.balance ?? 0),
        id, bid
      ]);
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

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

  if (method === "GET" && url.pathname === "/api/tds-vouchers") {
    const params = [bid];
    let where = "business_id = ?";
    if (qs.from) { where += " AND voucher_date >= ?"; params.push(qs.from); }
    if (qs.to) { where += " AND voucher_date <= ?"; params.push(qs.to); }
    const rows = all(`SELECT * FROM tds_vouchers WHERE ${where} ORDER BY voucher_date DESC, id DESC`, params)
      .map(r => mapMoney(r, ["gross_amount", "tds_amount"]));
    return send(res, 200, rows);
  }

  if (method === "POST" && url.pathname === "/api/tds-vouchers") {
    return parseJson(req).then((body) => tx(() => {
      const partyId = body.party_id ? Number(body.party_id) : null;
      let partyName = (body.party_name || "").trim();
      let pan = (body.pan || "").trim();
      if (partyId) {
        const customer = one("SELECT name, pan FROM customers WHERE id = ? AND business_id = ?", [partyId, bid]);
        if (!customer) throw new Error("Select a valid party.");
        if (!partyName) partyName = customer.name;
        if (!pan && customer.pan) pan = customer.pan;
      }
      if (!partyName) throw new Error("Party name is required.");
      const grossAmt = money(body.gross_amount || 0);
      const tdsRate = Number(body.tds_rate || 0);
      const tdsAmt = body.tds_amount !== undefined && body.tds_amount !== ""
        ? money(body.tds_amount)
        : Math.round(grossAmt * tdsRate / 100);
      if (tdsAmt <= 0) throw new Error("TDS amount must be greater than zero.");
      const voucherNumber = (body.voucher_number || "").trim() || nextNumber("tds_voucher");
      const voucherDate = body.voucher_date || new Date().toISOString().slice(0, 10);
      const id = run(`INSERT INTO tds_vouchers (business_id, voucher_number, voucher_date, party_id, party_name, pan, section, invoice_number, gross_amount, tds_rate, tds_amount, certificate_no, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
        bid, voucherNumber, voucherDate, partyId, partyName, pan || null,
        body.section || "194C", body.invoice_number || null, grossAmt, tdsRate, tdsAmt,
        body.certificate_no || null, body.notes || ""
      ]).lastInsertRowid;
      audit("create", "tds_voucher", Number(id), body);
      return send(res, 201, { id: Number(id), voucher_number: voucherNumber });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const tdsMatch = url.pathname.match(/^\/api\/tds-vouchers\/(\d+)$/);
  if (method === "PUT" && tdsMatch) {
    const id = Number(tdsMatch[1]);
    return parseJson(req).then((body) => tx(() => {
      const existing = one("SELECT id FROM tds_vouchers WHERE id = ? AND business_id = ?", [id, bid]);
      if (!existing) throw new Error("TDS Voucher not found.");
      const partyId = body.party_id ? Number(body.party_id) : null;
      const partyName = (body.party_name || "").trim();
      if (!partyName) throw new Error("Party name is required.");
      const grossAmt = money(body.gross_amount || 0);
      const tdsRate = Number(body.tds_rate || 0);
      const tdsAmt = money(body.tds_amount || 0);
      if (tdsAmt <= 0) throw new Error("TDS amount must be greater than zero.");
      run(`UPDATE tds_vouchers SET voucher_number = ?, voucher_date = ?, party_id = ?, party_name = ?, pan = ?, section = ?, invoice_number = ?, gross_amount = ?, tds_rate = ?, tds_amount = ?, certificate_no = ?, notes = ?
        WHERE id = ? AND business_id = ?`, [
        (body.voucher_number || "").trim(), body.voucher_date, partyId, partyName, body.pan || null,
        body.section || "194C", body.invoice_number || null, grossAmt, tdsRate, tdsAmt,
        body.certificate_no || null, body.notes || "", id, bid
      ]);
      audit("update", "tds_voucher", id, body);
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "DELETE" && tdsMatch) {
    const id = Number(tdsMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      const row = one("SELECT * FROM tds_vouchers WHERE id = ? AND business_id = ?", [id, bid]);
      if (row) {
        archiveDeletedDoc(bid, {
          docType: "TDS Voucher",
          docNumber: row.voucher_number,
          partyName: row.party_name,
          amountVal: Number(row.tds_amount || 0),
          docDate: row.voucher_date,
          payload: { source: "tds_voucher", row }
        });
      }
      run("DELETE FROM tds_vouchers WHERE id = ? AND business_id = ?", [id, bid]);
      audit("delete", "tds_voucher", id, { id });
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/sales-orders") {
    const rows = all(`SELECT so.*, c.name customer_name FROM sales_orders so JOIN customers c ON c.id = so.customer_id WHERE so.business_id = ? ORDER BY so.order_date DESC, so.id DESC`, [bid])
      .map(r => mapMoney(r, ["subtotal", "discount_total", "taxable_total", "cgst_total", "sgst_total", "igst_total", "cess_total", "grand_total"]));
    return send(res, 200, rows);
  }

  const soIdMatch = url.pathname.match(/^\/api\/sales-orders\/(\d+)$/);
  if (method === "GET" && soIdMatch) {
    const order = one(`SELECT so.*, c.name customer_name FROM sales_orders so JOIN customers c ON c.id = so.customer_id WHERE so.id = ? AND so.business_id = ?`, [Number(soIdMatch[1]), bid]);
    if (!order) return send(res, 404, { error: "Sales Order not found." });
    const items = all(`SELECT soi.*, p.name product_name FROM sales_order_items soi JOIN products p ON p.id = soi.product_id WHERE soi.sales_order_id = ?`, [order.id])
      .map(i => mapMoney(i, ["rate", "taxable_amount", "cgst", "sgst", "igst", "cess", "total"]));
    return send(res, 200, { ...mapMoney(order, ["subtotal", "discount_total", "taxable_total", "cgst_total", "sgst_total", "igst_total", "cess_total", "grand_total"]), items });
  }

  if (method === "POST" && url.pathname === "/api/sales-orders") {
    return parseJson(req).then((body) => tx(() => {
      const customer = one("SELECT * FROM customers WHERE id = ? AND business_id = ?", [body.customer_id, bid]);
      if (!customer) throw new Error("Select a valid customer.");
      const itemsInput = body.items || [];
      if (!itemsInput.length) throw new Error("Add at least one item to the Sales Order.");
      const pos = body.place_of_supply || customer.state;
      const { rows, totals } = calcItems(itemsInput, pos);
      const number = (body.number || "").trim() || nextNumber("sales_order");
      const orderDate = body.order_date || new Date().toISOString().slice(0, 10);
      const id = run(`INSERT INTO sales_orders (business_id, customer_id, number, order_date, due_date, reference_number, place_of_supply, status, subtotal, discount_total, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
        bid, body.customer_id, number, orderDate, body.due_date || null, body.reference_number || null, pos,
        body.status || "Open", totals.subtotal, totals.discount, totals.taxable, totals.cgst, totals.sgst, totals.igst, totals.cess, totals.grand, body.notes || ""
      ]).lastInsertRowid;
      rows.forEach(item => run(`INSERT INTO sales_order_items (sales_order_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
        id, item.product_id, item.description, item.hsn_sac, item.quantity, item.unit, item.rate, item.discount_rate,
        item.taxable_amount, item.gst_rate, item.cgst, item.sgst, item.igst, item.cess, item.total
      ]));
      audit("create", "sales_order", Number(id), body);
      return send(res, 201, { id: Number(id), number });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "PUT" && soIdMatch) {
    const id = Number(soIdMatch[1]);
    return parseJson(req).then((body) => tx(() => {
      const existing = one("SELECT * FROM sales_orders WHERE id = ? AND business_id = ?", [id, bid]);
      if (!existing) throw new Error("Sales Order not found.");
      if (Array.isArray(body.items) && body.items.length > 0) {
        const customer = one("SELECT * FROM customers WHERE id = ? AND business_id = ?", [body.customer_id || existing.customer_id, bid]);
        if (!customer) throw new Error("Select a valid customer.");
        const pos = body.place_of_supply || customer.state;
        const { rows, totals } = calcItems(body.items, pos);
        run(`UPDATE sales_orders SET customer_id=?, order_date=?, due_date=?, reference_number=?, place_of_supply=?, status=?, subtotal=?, discount_total=?, taxable_total=?, cgst_total=?, sgst_total=?, igst_total=?, cess_total=?, grand_total=?, notes=? WHERE id=? AND business_id=?`, [
          customer.id, body.order_date || existing.order_date, body.due_date || null, body.reference_number || null, pos,
          body.status || existing.status, totals.subtotal, totals.discount, totals.taxable, totals.cgst, totals.sgst, totals.igst, totals.cess, totals.grand, body.notes ?? existing.notes, id, bid
        ]);
        run("DELETE FROM sales_order_items WHERE sales_order_id = ?", [id]);
        rows.forEach(item => run(`INSERT INTO sales_order_items (sales_order_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
          id, item.product_id, item.description, item.hsn_sac, item.quantity, item.unit, item.rate, item.discount_rate,
          item.taxable_amount, item.gst_rate, item.cgst, item.sgst, item.igst, item.cess, item.total
        ]));
      } else {
        run("UPDATE sales_orders SET status = ?, notes = ? WHERE id = ? AND business_id = ?", [body.status || existing.status, body.notes ?? existing.notes, id, bid]);
      }
      audit("update", "sales_order", id, body);
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const soConvertMatch = url.pathname.match(/^\/api\/sales-orders\/(\d+)\/convert$/);
  if (method === "POST" && soConvertMatch) {
    return parseJson(req).then((body) => tx(() => {
      const so = one("SELECT * FROM sales_orders WHERE id = ? AND business_id = ?", [Number(soConvertMatch[1]), bid]);
      if (!so) throw new Error("Sales Order not found.");
      if (so.converted_invoice_id) throw new Error("Sales Order already converted to an invoice.");
      const items = all("SELECT product_id, quantity, unit, rate, discount_rate, gst_rate FROM sales_order_items WHERE sales_order_id = ?", [so.id])
        .map(i => ({ ...i, rate: amount(i.rate) }));
      const created = createInvoiceFromItems(bid, {
        customerId: so.customer_id,
        invoiceDate: body.invoice_date || new Date().toISOString().slice(0, 10),
        dueDate: body.due_date || so.due_date,
        placeOfSupply: so.place_of_supply,
        items,
        notes: `Converted from ${so.number}`
      });
      run("UPDATE sales_orders SET status = 'Fulfilled', converted_invoice_id = ? WHERE id = ?", [created.id, so.id]);
      audit("convert", "sales_order", so.id, created);
      return send(res, 201, created);
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "DELETE" && soIdMatch) {
    const id = Number(soIdMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      const so = one("SELECT * FROM sales_orders WHERE id = ? AND business_id = ?", [id, bid]);
      if (so) {
        const items = all("SELECT * FROM sales_order_items WHERE sales_order_id = ?", [id]);
        const cust = one("SELECT name FROM customers WHERE id = ?", [so.customer_id]);
        archiveDeletedDoc(bid, {
          docType: "Sales Order",
          docNumber: so.number,
          partyName: cust?.name || "-",
          amountVal: Number(so.grand_total || 0),
          docDate: so.order_date,
          payload: { source: "sales_order", row: so, items }
        });
      }
      run("DELETE FROM sales_orders WHERE id = ? AND business_id = ?", [id, bid]);
      audit("delete", "sales_order", id, { id });
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/vendor-refund-vouchers") {
    const rows = all(`SELECT * FROM vendor_refund_vouchers WHERE business_id = ? ORDER BY refund_date DESC, id DESC`, [bid])
      .map(r => mapMoney(r, ["amount"]));
    return send(res, 200, rows);
  }

  if (method === "POST" && url.pathname === "/api/vendor-refund-vouchers") {
    return parseJson(req).then((body) => tx(() => {
      const supplierId = body.supplier_id ? Number(body.supplier_id) : null;
      let supplierName = (body.supplier_name || "").trim();
      if (supplierId) {
        const sup = one("SELECT name FROM suppliers WHERE id = ? AND business_id = ?", [supplierId, bid]);
        if (!sup) throw new Error("Select a valid vendor.");
        if (!supplierName) supplierName = sup.name;
      }
      if (!supplierName) throw new Error("Vendor name is required.");
      const amt = money(body.amount || 0);
      if (amt <= 0) throw new Error("Refund amount must be greater than zero.");
      const voucherNumber = (body.voucher_number || "").trim() || nextNumber("vendor_refund");
      const refundDate = body.refund_date || new Date().toISOString().slice(0, 10);
      const id = run(`INSERT INTO vendor_refund_vouchers (business_id, voucher_number, refund_date, supplier_id, supplier_name, payment_mode, reference_number, amount, status, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
        bid, voucherNumber, refundDate, supplierId, supplierName, body.payment_mode || "Bank Transfer",
        body.reference_number || null, amt, body.status || "Refunded", body.notes || ""
      ]).lastInsertRowid;
      audit("create", "vendor_refund", Number(id), body);
      return send(res, 201, { id: Number(id), voucher_number: voucherNumber });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const vrvMatch = url.pathname.match(/^\/api\/vendor-refund-vouchers\/(\d+)$/);
  if (method === "PUT" && vrvMatch) {
    const id = Number(vrvMatch[1]);
    return parseJson(req).then((body) => tx(() => {
      const existing = one("SELECT id FROM vendor_refund_vouchers WHERE id = ? AND business_id = ?", [id, bid]);
      if (!existing) throw new Error("Vendor Refund Voucher not found.");
      const supplierId = body.supplier_id ? Number(body.supplier_id) : null;
      const supplierName = (body.supplier_name || "").trim();
      if (!supplierName) throw new Error("Vendor name is required.");
      const amt = money(body.amount || 0);
      if (amt <= 0) throw new Error("Refund amount must be greater than zero.");
      run(`UPDATE vendor_refund_vouchers SET voucher_number=?, refund_date=?, supplier_id=?, supplier_name=?, payment_mode=?, reference_number=?, amount=?, status=?, notes=? WHERE id=? AND business_id=?`, [
        (body.voucher_number || "").trim(), body.refund_date, supplierId, supplierName, body.payment_mode || "Bank Transfer",
        body.reference_number || null, amt, body.status || "Refunded", body.notes || "", id, bid
      ]);
      audit("update", "vendor_refund", id, body);
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "DELETE" && vrvMatch) {
    const id = Number(vrvMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      const vrv = one("SELECT * FROM vendor_refund_vouchers WHERE id = ? AND business_id = ?", [id, bid]);
      if (vrv) {
        archiveDeletedDoc(bid, {
          docType: "Vendor Refund",
          docNumber: vrv.voucher_number,
          partyName: vrv.supplier_name,
          amountVal: Number(vrv.amount || 0),
          docDate: vrv.refund_date,
          payload: { source: "vendor_refund", row: vrv }
        });
      }
      run("DELETE FROM vendor_refund_vouchers WHERE id = ? AND business_id = ?", [id, bid]);
      audit("delete", "vendor_refund", id, { id });
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/purchase-orders") {
    const rows = all(`SELECT po.*, s.name supplier_name FROM purchase_orders po JOIN suppliers s ON s.id = po.supplier_id WHERE po.business_id = ? ORDER BY po.order_date DESC, po.id DESC`, [bid])
      .map(r => mapMoney(r, ["subtotal", "discount_total", "taxable_total", "cgst_total", "sgst_total", "igst_total", "cess_total", "grand_total"]));
    return send(res, 200, rows);
  }

  const poIdMatch = url.pathname.match(/^\/api\/purchase-orders\/(\d+)$/);
  if (method === "GET" && poIdMatch) {
    const order = one(`SELECT po.*, s.name supplier_name FROM purchase_orders po JOIN suppliers s ON s.id = po.supplier_id WHERE po.id = ? AND po.business_id = ?`, [Number(poIdMatch[1]), bid]);
    if (!order) return send(res, 404, { error: "Purchase Order not found." });
    const items = all(`SELECT poi.*, p.name product_name FROM purchase_order_items poi JOIN products p ON p.id = poi.product_id WHERE poi.purchase_order_id = ?`, [order.id])
      .map(i => mapMoney(i, ["rate", "taxable_amount", "cgst", "sgst", "igst", "cess", "total"]));
    return send(res, 200, { ...mapMoney(order, ["subtotal", "discount_total", "taxable_total", "cgst_total", "sgst_total", "igst_total", "cess_total", "grand_total"]), items });
  }

  if (method === "POST" && url.pathname === "/api/purchase-orders") {
    return parseJson(req).then((body) => tx(() => {
      const supplier = one("SELECT * FROM suppliers WHERE id = ? AND business_id = ?", [body.supplier_id, bid]);
      if (!supplier) throw new Error("Select a valid supplier.");
      const itemsInput = body.items || [];
      if (!itemsInput.length) throw new Error("Add at least one item to the Purchase Order.");
      const { rows, totals } = calcItems(itemsInput, supplier.state);
      const number = (body.number || "").trim() || nextNumber("purchase_order");
      const orderDate = body.order_date || new Date().toISOString().slice(0, 10);
      const id = run(`INSERT INTO purchase_orders (business_id, supplier_id, number, order_date, due_date, reference_number, status, subtotal, discount_total, taxable_total, cgst_total, sgst_total, igst_total, cess_total, grand_total, notes)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
        bid, body.supplier_id, number, orderDate, body.due_date || null, body.reference_number || null,
        body.status || "Open", totals.subtotal, totals.discount, totals.taxable, totals.cgst, totals.sgst, totals.igst, totals.cess, totals.grand, body.notes || ""
      ]).lastInsertRowid;
      rows.forEach(item => run(`INSERT INTO purchase_order_items (purchase_order_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
        id, item.product_id, item.description, item.hsn_sac, item.quantity, item.unit, item.rate, item.discount_rate,
        item.taxable_amount, item.gst_rate, item.cgst, item.sgst, item.igst, item.cess, item.total
      ]));
      audit("create", "purchase_order", Number(id), body);
      return send(res, 201, { id: Number(id), number });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "PUT" && poIdMatch) {
    const id = Number(poIdMatch[1]);
    return parseJson(req).then((body) => tx(() => {
      const existing = one("SELECT * FROM purchase_orders WHERE id = ? AND business_id = ?", [id, bid]);
      if (!existing) throw new Error("Purchase Order not found.");
      if (Array.isArray(body.items) && body.items.length > 0) {
        const supplier = one("SELECT * FROM suppliers WHERE id = ? AND business_id = ?", [body.supplier_id || existing.supplier_id, bid]);
        if (!supplier) throw new Error("Select a valid supplier.");
        const { rows, totals } = calcItems(body.items, supplier.state);
        run(`UPDATE purchase_orders SET supplier_id=?, order_date=?, due_date=?, reference_number=?, status=?, subtotal=?, discount_total=?, taxable_total=?, cgst_total=?, sgst_total=?, igst_total=?, cess_total=?, grand_total=?, notes=? WHERE id=? AND business_id=?`, [
          supplier.id, body.order_date || existing.order_date, body.due_date || null, body.reference_number || null,
          body.status || existing.status, totals.subtotal, totals.discount, totals.taxable, totals.cgst, totals.sgst, totals.igst, totals.cess, totals.grand, body.notes ?? existing.notes, id, bid
        ]);
        run("DELETE FROM purchase_order_items WHERE purchase_order_id = ?", [id]);
        rows.forEach(item => run(`INSERT INTO purchase_order_items (purchase_order_id, product_id, description, hsn_sac, quantity, unit, rate, discount_rate, taxable_amount, gst_rate, cgst, sgst, igst, cess, total)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
          id, item.product_id, item.description, item.hsn_sac, item.quantity, item.unit, item.rate, item.discount_rate,
          item.taxable_amount, item.gst_rate, item.cgst, item.sgst, item.igst, item.cess, item.total
        ]));
      } else {
        run("UPDATE purchase_orders SET status = ?, notes = ? WHERE id = ? AND business_id = ?", [body.status || existing.status, body.notes ?? existing.notes, id, bid]);
      }
      audit("update", "purchase_order", id, body);
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const poConvertMatch = url.pathname.match(/^\/api\/purchase-orders\/(\d+)\/convert$/);
  if (method === "POST" && poConvertMatch) {
    return parseJson(req).then((body) => tx(() => {
      const po = one("SELECT * FROM purchase_orders WHERE id = ? AND business_id = ?", [Number(poConvertMatch[1]), bid]);
      if (!po) throw new Error("Purchase Order not found.");
      if (po.converted_purchase_id) throw new Error("Purchase Order already converted to a purchase bill.");
      const items = all("SELECT product_id, quantity, unit, rate, discount_rate, gst_rate FROM purchase_order_items WHERE purchase_order_id = ?", [po.id])
        .map(i => ({ ...i, rate: amount(i.rate) }));
      const created = createPurchaseFromItems(bid, {
        supplierId: po.supplier_id,
        purchaseDate: body.purchase_date || new Date().toISOString().slice(0, 10),
        dueDate: body.due_date || po.due_date,
        items,
        notes: `Converted from ${po.number}`
      });
      run("UPDATE purchase_orders SET status = 'Fulfilled', converted_purchase_id = ? WHERE id = ?", [created.id, po.id]);
      audit("convert", "purchase_order", po.id, created);
      return send(res, 201, created);
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "DELETE" && poIdMatch) {
    const id = Number(poIdMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      const po = one("SELECT * FROM purchase_orders WHERE id = ? AND business_id = ?", [id, bid]);
      if (po) {
        const items = all("SELECT * FROM purchase_order_items WHERE purchase_order_id = ?", [id]);
        const sup = one("SELECT name FROM suppliers WHERE id = ?", [po.supplier_id]);
        archiveDeletedDoc(bid, {
          docType: "Purchase Order",
          docNumber: po.number,
          partyName: sup?.name || "-",
          amountVal: Number(po.grand_total || 0),
          docDate: po.order_date,
          payload: { source: "purchase_order", row: po, items }
        });
      }
      run("DELETE FROM purchase_orders WHERE id = ? AND business_id = ?", [id, bid]);
      audit("delete", "purchase_order", id, { id });
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/banking") {
    const days = Math.min(365, Math.max(7, Number(qs.days || 30)));
    const accounts = all("SELECT * FROM bank_accounts WHERE business_id = ? AND active = 1 ORDER BY account_type DESC, id ASC", [bid])
      .map(r => mapMoney(r, ["opening_balance", "current_balance"]));
    const transactions = all(`SELECT bt.*, ba.account_name, ba.account_type
      FROM bank_transactions bt
      JOIN bank_accounts ba ON ba.id = bt.account_id
      WHERE bt.business_id = ?
      ORDER BY bt.txn_date DESC, bt.id DESC LIMIT 200`, [bid])
      .map(r => mapMoney(r, ["amount"]));
    const cashInHand = accounts.filter(a => a.account_type === "Cash").reduce((s, a) => s + Number(a.current_balance || 0), 0);
    const bankBalance = accounts.filter(a => a.account_type === "Bank").reduce((s, a) => s + Number(a.current_balance || 0), 0);
    const uncategorizedCount = (one("SELECT COUNT(*) c FROM bank_transactions WHERE business_id = ? AND categorized = 0", [bid]) || { c: 0 }).c;

    const todayDate = new Date();
    const step = days <= 30 ? 2 : days <= 90 ? 6 : 30;
    const points = [];
    const allTxns = all(`SELECT bt.txn_date, bt.txn_type, bt.amount, ba.account_type
      FROM bank_transactions bt JOIN bank_accounts ba ON ba.id = bt.account_id
      WHERE bt.business_id = ? ORDER BY bt.txn_date ASC, bt.id ASC`, [bid]);
    const cashOpen = (one("SELECT COALESCE(SUM(opening_balance),0) v FROM bank_accounts WHERE business_id = ? AND active = 1 AND account_type = 'Cash'", [bid]) || { v: 0 }).v;
    const bankOpen = (one("SELECT COALESCE(SUM(opening_balance),0) v FROM bank_accounts WHERE business_id = ? AND active = 1 AND account_type = 'Bank'", [bid]) || { v: 0 }).v;
    for (let offset = days - 1; offset >= 0; offset -= step) {
      const d = new Date(todayDate);
      d.setDate(d.getDate() - offset);
      const iso = d.toISOString().slice(0, 10);
      let cash = cashOpen;
      let bank = bankOpen;
      for (const t of allTxns) {
        if (t.txn_date > iso) break;
        const delta = t.txn_type === "Credit" ? Number(t.amount) : -Number(t.amount);
        if (t.account_type === "Cash") cash += delta;
        else bank += delta;
      }
      points.push({ date: iso, cash: amount(cash), bank: amount(bank) });
    }
    return send(res, 200, {
      summary: {
        cashInHand: Number(cashInHand.toFixed(2)),
        bankBalance: Number(bankBalance.toFixed(2)),
        uncategorizedCount
      },
      accounts,
      transactions,
      series: points
    });
  }

  if (method === "POST" && url.pathname === "/api/banking/accounts") {
    return parseJson(req).then((body) => tx(() => {
      const accountType = body.account_type === "Cash" ? "Cash" : "Bank";
      const accountName = (body.account_name || "").trim();
      if (!accountName) throw new Error("Account name is required.");
      const opening = money(body.opening_balance || 0);
      const id = run(`INSERT INTO bank_accounts (business_id, account_type, account_name, bank_name, account_number, ifsc, upi_id, opening_balance, current_balance, active)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`, [
        bid, accountType, accountName, (body.bank_name || "").trim() || null,
        (body.account_number || "").trim() || null, (body.ifsc || "").trim().toUpperCase() || null,
        (body.upi_id || "").trim() || null, opening, opening
      ]).lastInsertRowid;
      audit("create", "bank_account", Number(id), body);
      return send(res, 201, { id: Number(id) });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const bankAcctMatch = url.pathname.match(/^\/api\/banking\/accounts\/(\d+)$/);
  if (method === "PUT" && bankAcctMatch) {
    const id = Number(bankAcctMatch[1]);
    return parseJson(req).then((body) => tx(() => {
      const existing = one("SELECT * FROM bank_accounts WHERE id = ? AND business_id = ?", [id, bid]);
      if (!existing) throw new Error("Account not found.");
      const accountName = (body.account_name || existing.account_name).trim();
      run(`UPDATE bank_accounts SET account_type=?, account_name=?, bank_name=?, account_number=?, ifsc=?, upi_id=? WHERE id=? AND business_id=?`, [
        body.account_type || existing.account_type, accountName, body.bank_name || null,
        body.account_number || null, (body.ifsc || "").toUpperCase() || null, body.upi_id || null, id, bid
      ]);
      audit("update", "bank_account", id, body);
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "DELETE" && bankAcctMatch) {
    const id = Number(bankAcctMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      run("DELETE FROM bank_accounts WHERE id = ? AND business_id = ?", [id, bid]);
      audit("delete", "bank_account", id, { id });
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "POST" && url.pathname === "/api/banking/transactions") {
    return parseJson(req).then((body) => tx(() => {
      const accountId = Number(body.account_id);
      const acct = one("SELECT * FROM bank_accounts WHERE id = ? AND business_id = ?", [accountId, bid]);
      if (!acct) throw new Error("Select a valid account.");
      const amt = money(body.amount || 0);
      if (amt <= 0) throw new Error("Amount must be greater than zero.");
      const txnDate = body.txn_date || new Date().toISOString().slice(0, 10);
      const category = (body.category || "").trim();
      const categorized = category && category !== "Uncategorized" ? 1 : 0;

      if (body.txn_type === "Transfer") {
        const toId = Number(body.to_account_id);
        const toAcct = one("SELECT * FROM bank_accounts WHERE id = ? AND business_id = ?", [toId, bid]);
        if (!toAcct || toId === accountId) throw new Error("Select a different destination account for transfer.");
        run("UPDATE bank_accounts SET current_balance = current_balance - ? WHERE id = ?", [amt, accountId]);
        run("UPDATE bank_accounts SET current_balance = current_balance + ? WHERE id = ?", [amt, toId]);
        run(`INSERT INTO bank_transactions (business_id, account_id, txn_date, txn_type, amount, category, description, reference, categorized)
          VALUES (?, ?, ?, 'Debit', ?, 'Contra Transfer', ?, ?, 1)`, [bid, accountId, txnDate, amt, body.description || `Transfer to ${toAcct.account_name}`, body.reference || null]);
        const id = run(`INSERT INTO bank_transactions (business_id, account_id, txn_date, txn_type, amount, category, description, reference, categorized)
          VALUES (?, ?, ?, 'Credit', ?, 'Contra Transfer', ?, ?, 1)`, [bid, toId, txnDate, amt, body.description || `Transfer from ${acct.account_name}`, body.reference || null]).lastInsertRowid;
        audit("transfer", "banking", Number(id), body);
        return send(res, 201, { id: Number(id) });
      }

      const txnType = body.txn_type === "Debit" ? "Debit" : "Credit";
      const delta = txnType === "Credit" ? amt : -amt;
      run("UPDATE bank_accounts SET current_balance = current_balance + ? WHERE id = ?", [delta, accountId]);
      const id = run(`INSERT INTO bank_transactions (business_id, account_id, txn_date, txn_type, amount, category, description, reference, categorized)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
        bid, accountId, txnDate, txnType, amt, category || "Uncategorized", body.description || "", body.reference || null, categorized
      ]).lastInsertRowid;
      audit("create", "bank_transaction", Number(id), body);
      return send(res, 201, { id: Number(id) });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const bankTxnMatch = url.pathname.match(/^\/api\/banking\/transactions\/(\d+)$/);
  if (method === "PUT" && bankTxnMatch) {
    const id = Number(bankTxnMatch[1]);
    return parseJson(req).then((body) => tx(() => {
      const txn = one("SELECT * FROM bank_transactions WHERE id = ? AND business_id = ?", [id, bid]);
      if (!txn) throw new Error("Transaction not found.");
      const category = (body.category || txn.category || "General").trim();
      run("UPDATE bank_transactions SET category = ?, description = ?, categorized = 1 WHERE id = ? AND business_id = ?", [
        category, body.description ?? txn.description, id, bid
      ]);
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "DELETE" && bankTxnMatch) {
    const id = Number(bankTxnMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      const txn = one("SELECT * FROM bank_transactions WHERE id = ? AND business_id = ?", [id, bid]);
      if (!txn) throw new Error("Transaction not found.");
      const reverse = txn.txn_type === "Credit" ? -Number(txn.amount) : Number(txn.amount);
      run("UPDATE bank_accounts SET current_balance = current_balance + ? WHERE id = ?", [reverse, txn.account_id]);
      run("DELETE FROM bank_transactions WHERE id = ? AND business_id = ?", [id, bid]);
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/staff") {
    const rows = all("SELECT * FROM staff_members WHERE business_id = ? ORDER BY id DESC", [bid]);
    const activeCount = rows.filter(r => Number(r.active) === 1).length;
    return send(res, 200, {
      seatLimit: Math.max(1, activeCount),
      activeCount,
      rows
    });
  }

  if (method === "POST" && url.pathname === "/api/staff") {
    return parseJson(req).then((body) => tx(() => {
      const name = (body.name || "").trim();
      const mobile = (body.mobile || "").trim();
      const email = (body.email || "").trim() || null;
      const role = body.role || "Staff";
      const active = body.active === 0 || body.active === "0" || body.active === false ? 0 : 1;
      if (!name) throw new Error("Staff name is required.");
      if (!mobile) throw new Error("Mobile number is required.");
      const id = Number(run(`INSERT INTO staff_members (business_id, name, mobile, email, role, role_description, active)
        VALUES (?, ?, ?, ?, ?, ?, ?)`, [
        bid, name, mobile, email,
        role, (body.role_description || "").trim(),
        active
      ]).lastInsertRowid);
      if (body.password && String(body.password).length >= 6) {
        run(`INSERT INTO users (business_id, name, email, mobile, password_hash, role, staff_id, active)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, [
          bid, name, email, mobile, hashPassword(String(body.password)), role, id, active
        ]);
      }
      audit("create", "staff", id, { ...body, password: body.password ? "[redacted]" : undefined });
      return send(res, 201, { id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const staffMatch = url.pathname.match(/^\/api\/staff\/(\d+)$/);
  if (method === "PUT" && staffMatch) {
    const id = Number(staffMatch[1]);
    return parseJson(req).then((body) => tx(() => {
      const existing = one("SELECT * FROM staff_members WHERE id = ? AND business_id = ?", [id, bid]);
      if (!existing) throw new Error("Staff member not found.");
      const name = (body.name ?? existing.name).trim();
      const mobile = (body.mobile ?? existing.mobile).trim();
      const email = body.email !== undefined ? ((body.email || "").trim() || null) : existing.email;
      const role = body.role || existing.role;
      if (!name || !mobile) throw new Error("Staff name and mobile number are required.");
      const nextActive = body.active !== undefined ? (body.active === 0 || body.active === "0" || body.active === false ? 0 : 1) : existing.active;
      run(`UPDATE staff_members SET name = ?, mobile = ?, email = ?, role = ?, role_description = ?, active = ? WHERE id = ? AND business_id = ?`, [
        name, mobile, email,
        role, body.role_description !== undefined ? (body.role_description || "").trim() : existing.role_description,
        nextActive, id, bid
      ]);
      const linkedUser = one("SELECT id FROM users WHERE staff_id = ?", [id]);
      if (linkedUser) {
        if (body.password && String(body.password).length >= 6) {
          run("UPDATE users SET name=?, email=?, mobile=?, role=?, active=?, password_hash=? WHERE id=?", [
            name, email, mobile, role, nextActive, hashPassword(String(body.password)), linkedUser.id
          ]);
        } else {
          run("UPDATE users SET name=?, email=?, mobile=?, role=?, active=? WHERE id=?", [
            name, email, mobile, role, nextActive, linkedUser.id
          ]);
        }
      } else if (body.password && String(body.password).length >= 6) {
        run(`INSERT INTO users (business_id, name, email, mobile, password_hash, role, staff_id, active)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)`, [
          bid, name, email, mobile, hashPassword(String(body.password)), role, id, nextActive
        ]);
      }
      audit("update", "staff", id, { ...body, password: body.password ? "[redacted]" : undefined });
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "DELETE" && staffMatch) {
    const id = Number(staffMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      run("DELETE FROM users WHERE staff_id = ?", [id]);
      run("DELETE FROM staff_members WHERE id = ? AND business_id = ?", [id, bid]);
      audit("delete", "staff", id, { id });
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/gst-filing/session") {
    const session = one("SELECT id, business_id, gstin, username, connected, connected_at FROM gst_portal_sessions WHERE business_id = ?", [bid]) || null;
    return send(res, 200, session);
  }

  if (method === "POST" && url.pathname === "/api/gst-filing/session") {
    return parseJson(req).then((body) => tx(() => {
      const gstin = (body.gstin || "").trim().toUpperCase();
      const username = (body.username || "").trim();
      if (!gstin || !username) throw new Error("GSTIN and Username are required.");
      const existing = one("SELECT id FROM gst_portal_sessions WHERE business_id = ?", [bid]);
      if (existing) {
        run("UPDATE gst_portal_sessions SET gstin = ?, username = ?, connected = 1, connected_at = CURRENT_TIMESTAMP WHERE business_id = ?", [gstin, username, bid]);
      } else {
        run("INSERT INTO gst_portal_sessions (business_id, gstin, username, connected) VALUES (?, ?, ?, 1)", [bid, gstin, username]);
      }
      audit("connect", "gst_portal", bid, { gstin, username });
      return send(res, 201, one("SELECT id, business_id, gstin, username, connected, connected_at FROM gst_portal_sessions WHERE business_id = ?", [bid]));
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "DELETE" && url.pathname === "/api/gst-filing/session") {
    return Promise.resolve().then(() => tx(() => {
      run("DELETE FROM gst_portal_sessions WHERE business_id = ?", [bid]);
      audit("disconnect", "gst_portal", bid, { disconnected: true });
      return send(res, 200, { ok: true });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/gst-filing/records") {
    const params = [bid];
    let where = "business_id = ?";
    if (qs.type && ["GSTR2A", "GSTR2B"].includes(qs.type)) {
      where += " AND return_type = ?";
      params.push(qs.type);
    }
    if (qs.period) {
      where += " AND period = ?";
      params.push(qs.period);
    }
    const rows = all(`SELECT * FROM gst_portal_records WHERE ${where} ORDER BY invoice_date DESC, id DESC`, params)
      .map(r => mapMoney(r, ["taxable_amount", "igst", "cgst", "sgst", "total_tax", "invoice_total"]));
    return send(res, 200, rows);
  }

  if (method === "POST" && url.pathname === "/api/gst-filing/records") {
    return parseJson(req).then((body) => tx(() => {
      const returnType = body.return_type === "GSTR2B" ? "GSTR2B" : "GSTR2A";
      const supplierName = (body.supplier_name || "").trim();
      const invNo = (body.invoice_number || "").trim();
      if (!supplierName || !invNo) throw new Error("Supplier name and invoice number are required.");
      const taxable = money(body.taxable_amount || 0);
      const igst = money(body.igst || 0);
      const cgst = money(body.cgst || 0);
      const sgst = money(body.sgst || 0);
      const totalTax = igst + cgst + sgst;
      const invTotal = taxable + totalTax;
      const invDate = body.invoice_date || new Date().toISOString().slice(0, 10);
      const period = body.period || invDate.slice(0, 7);
      const id = run(`INSERT INTO gst_portal_records (business_id, return_type, period, supplier_gstin, supplier_name, invoice_number, invoice_date, taxable_amount, igst, cgst, sgst, total_tax, invoice_total, status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, [
        bid, returnType, period, (body.supplier_gstin || "").trim().toUpperCase() || null, supplierName, invNo, invDate,
        taxable, igst, cgst, sgst, totalTax, invTotal, body.status || "Pending"
      ]).lastInsertRowid;
      audit("create", "gst_portal_record", Number(id), body);
      return send(res, 201, { id: Number(id) });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const gstRecMatch = url.pathname.match(/^\/api\/gst-filing\/records\/(\d+)$/);
  if (method === "DELETE" && gstRecMatch) {
    const id = Number(gstRecMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      run("DELETE FROM gst_portal_records WHERE id = ? AND business_id = ?", [id, bid]);
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/gst-filing/reconcile") {
    const type = qs.type === "GSTR2B" ? "GSTR2B" : "GSTR2A";
    const purchases = all(`SELECT p.id, p.number, p.supplier_invoice_number, p.purchase_date, p.taxable_total, p.cgst_total, p.sgst_total, p.igst_total, p.grand_total, s.name supplier_name, s.gstin supplier_gstin
      FROM purchases p JOIN suppliers s ON s.id = p.supplier_id WHERE p.business_id = ?`, [bid]);
    const portal = all(`SELECT * FROM gst_portal_records WHERE business_id = ? AND return_type = ?`, [bid, type]);

    const norm = (s) => String(s || "").trim().toUpperCase();
    const portalByInv = new Map();
    portal.forEach(p => portalByInv.set(norm(p.invoice_number), p));
    const seenPortal = new Set();
    const rows = [];
    let matched = 0, mismatched = 0, onlyInBooks = 0, onlyInPortal = 0;

    purchases.forEach(b => {
      const key = norm(b.supplier_invoice_number || b.number);
      const match = portalByInv.get(key);
      const bTax = Number(b.cgst_total || 0) + Number(b.sgst_total || 0) + Number(b.igst_total || 0);
      if (match) {
        seenPortal.add(match.id);
        const pTax = Number(match.total_tax || 0);
        const status = Math.abs(bTax - pTax) <= 100 && Math.abs(Number(b.grand_total) - Number(match.invoice_total)) <= 100 ? "Matched" : "Mismatch";
        if (status === "Matched") matched++; else mismatched++;
        rows.push({
          invoice_number: b.supplier_invoice_number || b.number,
          invoice_date: b.purchase_date,
          supplier_name: b.supplier_name,
          supplier_gstin: b.supplier_gstin || match.supplier_gstin || "-",
          books_tax: amount(bTax),
          portal_tax: amount(pTax),
          books_total: amount(b.grand_total),
          portal_total: amount(match.invoice_total),
          status
        });
      } else {
        onlyInBooks++;
        rows.push({
          invoice_number: b.supplier_invoice_number || b.number,
          invoice_date: b.purchase_date,
          supplier_name: b.supplier_name,
          supplier_gstin: b.supplier_gstin || "-",
          books_tax: amount(bTax),
          portal_tax: 0,
          books_total: amount(b.grand_total),
          portal_total: 0,
          status: "Only in Books"
        });
      }
    });

    portal.forEach(p => {
      if (!seenPortal.has(p.id)) {
        onlyInPortal++;
        rows.push({
          invoice_number: p.invoice_number,
          invoice_date: p.invoice_date,
          supplier_name: p.supplier_name,
          supplier_gstin: p.supplier_gstin || "-",
          books_tax: 0,
          portal_tax: amount(p.total_tax),
          books_total: 0,
          portal_total: amount(p.invoice_total),
          status: "Only in Portal"
        });
      }
    });

    const booksItcTotal = purchases.reduce((s, b) => s + Number(b.cgst_total || 0) + Number(b.sgst_total || 0) + Number(b.igst_total || 0), 0);
    const portalItcTotal = portal.reduce((s, p) => s + Number(p.total_tax || 0), 0);
    return send(res, 200, {
      type,
      summary: {
        booksItc: amount(booksItcTotal),
        portalItc: amount(portalItcTotal),
        matched,
        mismatched,
        onlyInBooks,
        onlyInPortal
      },
      rows
    });
  }

  if (method === "GET" && url.pathname === "/api/template-settings") {
    const defaults = {
      invoice: { template_key: "classic", accent_color: "#2563eb", font_family: "Inter", header_label: "TAX INVOICE" },
      quotation: { template_key: "classic", accent_color: "#2563eb", font_family: "Inter", header_label: "QUOTATION" },
      purchase: { template_key: "classic", accent_color: "#2563eb", font_family: "Inter", header_label: "PURCHASE" }
    };
    Object.entries(defaults).forEach(([docType, def]) => {
      if (!one("SELECT id FROM template_settings WHERE business_id = ? AND doc_type = ?", [bid, docType])) {
        run(`INSERT INTO template_settings (business_id, doc_type, template_key, accent_color, font_family, header_label)
          VALUES (?, ?, ?, ?, ?, ?)`, [bid, docType, def.template_key, def.accent_color, def.font_family, def.header_label]);
      }
    });
    const rows = all("SELECT * FROM template_settings WHERE business_id = ?", [bid]);
    const map = {};
    rows.forEach(r => { map[r.doc_type] = r; });
    return send(res, 200, map);
  }

  if (method === "PUT" && url.pathname === "/api/template-settings") {
    return parseJson(req).then((body) => tx(() => {
      const docType = String(body.doc_type || "invoice").toLowerCase();
      if (!["invoice", "quotation", "purchase"].includes(docType)) {
        return send(res, 400, { error: "Invalid document type." });
      }
      const existing = one("SELECT * FROM template_settings WHERE business_id = ? AND doc_type = ?", [bid, docType]);
      const templateKey = ["classic", "clean", "tally", "detailed", "modern", "latest"].includes(body.template_key) ? body.template_key : (existing?.template_key || "classic");
      const accentColor = String(body.accent_color || existing?.accent_color || "#2563eb");
      const fontFamily = String(body.font_family || existing?.font_family || "Inter");
      const headerLabel = String(body.header_label ?? existing?.header_label ?? docType.toUpperCase());
      const showLogo = body.show_logo === undefined ? (existing?.show_logo ?? 1) : (body.show_logo ? 1 : 0);
      const showHsn = body.show_hsn === undefined ? (existing?.show_hsn ?? 1) : (body.show_hsn ? 1 : 0);
      const showGstBreakup = body.show_gst_breakup === undefined ? (existing?.show_gst_breakup ?? 1) : (body.show_gst_breakup ? 1 : 0);
      const showBank = body.show_bank_details === undefined ? (existing?.show_bank_details ?? 1) : (body.show_bank_details ? 1 : 0);
      const showSig = body.show_signature === undefined ? (existing?.show_signature ?? 1) : (body.show_signature ? 1 : 0);
      const showTerms = body.show_terms === undefined ? (existing?.show_terms ?? 1) : (body.show_terms ? 1 : 0);
      const footerNote = String(body.footer_note ?? existing?.footer_note ?? "");

      if (existing) {
        run(`UPDATE template_settings SET template_key=?, accent_color=?, font_family=?, header_label=?, show_logo=?, show_hsn=?, show_gst_breakup=?, show_bank_details=?, show_signature=?, show_terms=?, footer_note=?, updated_at=CURRENT_TIMESTAMP WHERE business_id=? AND doc_type=?`,
          [templateKey, accentColor, fontFamily, headerLabel, showLogo, showHsn, showGstBreakup, showBank, showSig, showTerms, footerNote, bid, docType]);
      } else {
        run(`INSERT INTO template_settings (business_id, doc_type, template_key, accent_color, font_family, header_label, show_logo, show_hsn, show_gst_breakup, show_bank_details, show_signature, show_terms, footer_note)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
          [bid, docType, templateKey, accentColor, fontFamily, headerLabel, showLogo, showHsn, showGstBreakup, showBank, showSig, showTerms, footerNote]);
      }
      audit("update", "template_settings", bid, { docType, templateKey });
      const rows = all("SELECT * FROM template_settings WHERE business_id = ?", [bid]);
      const map = {};
      rows.forEach(r => { map[r.doc_type] = r; });
      return send(res, 200, map);
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/format-settings") {
    return send(res, 200, getFormatSettings(bid));
  }

  if (method === "PUT" && url.pathname === "/api/format-settings") {
    return parseJson(req).then((body) => tx(() => {
      const current = getFormatSettings(bid);
      const comma = ["10,00,000", "1,000,000"].includes(body.comma_format) ? body.comma_format : current.comma_format;
      const currency = ["₹", "INR", "Rs.", "$", "€", "AED", "QR"].includes(body.currency_format) ? body.currency_format : current.currency_format;
      const validDates = [
        "DD-MM-YYYY", "MM-DD-YYYY", "DD/MM/YYYY", "MM/DD/YYYY",
        "YYYY/MM/DD", "YYYY-DD-MM", "YYYY/DD/MM", "YYYY-MM-DD",
        "DD-MMM-YYYY", "MMM-DD-YYYY", "DD/MMM/YYYY", "MMM/DD/YYYY"
      ];
      const dateFmt = validDates.includes(body.date_format) ? body.date_format : current.date_format;
      run("UPDATE format_settings SET comma_format=?, currency_format=?, date_format=?, updated_at=CURRENT_TIMESTAMP WHERE business_id=?",
        [comma, currency, dateFmt, bid]);
      audit("update", "format_settings", bid, { comma, currency, dateFmt });
      return send(res, 200, getFormatSettings(bid));
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/document-settings") {
    return send(res, 200, getDocumentSettings(bid));
  }

  if (method === "PUT" && url.pathname === "/api/document-settings") {
    return parseJson(req).then((body) => tx(() => {
      const docType = String(body.doc_type || "invoice").toLowerCase();
      if (!DEFAULT_DOCUMENT_SETTINGS[docType]) {
        return send(res, 400, { error: "Invalid document type." });
      }
      const current = getDocumentSettings(bid)[docType];
      const next = { ...current };
      if (body.settings && typeof body.settings === "object") {
        Object.keys(DEFAULT_DOCUMENT_SETTINGS[docType]).forEach((k) => {
          if (k in body.settings) next[k] = Boolean(body.settings[k]);
        });
      }
      const existing = one("SELECT id FROM document_settings WHERE business_id = ? AND doc_type = ?", [bid, docType]);
      if (existing) {
        run("UPDATE document_settings SET settings_json = ?, updated_at = CURRENT_TIMESTAMP WHERE business_id = ? AND doc_type = ?", [JSON.stringify(next), bid, docType]);
      } else {
        run("INSERT INTO document_settings (business_id, doc_type, settings_json) VALUES (?, ?, ?)", [bid, docType, JSON.stringify(next)]);
      }
      audit("update", "document_settings", bid, { docType, settings: next });
      return send(res, 200, getDocumentSettings(bid));
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/expense-categories") {
    return send(res, 200, getExpenseCategories(bid));
  }

  if (method === "POST" && url.pathname === "/api/expense-categories") {
    return parseJson(req).then((body) => tx(() => {
      const name = String(body.name || "").trim();
      if (!name) return send(res, 400, { error: "Category name is required." });
      const color = String(body.color || "#009688");
      const iconKey = String(body.icon_key || "other");
      const exists = one("SELECT id FROM expense_categories WHERE business_id = ? AND lower(name) = lower(?)", [bid, name]);
      if (exists) return send(res, 400, { error: "Category already exists." });
      const info = run("INSERT INTO expense_categories (business_id, name, color, icon_key, is_default) VALUES (?, ?, ?, ?, 0)",
        [bid, name, color, iconKey]);
      audit("create", "expense_category", info.lastInsertRowid, { name, color, iconKey });
      return send(res, 201, one("SELECT * FROM expense_categories WHERE id = ?", [info.lastInsertRowid]));
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const expCatMatch = url.pathname.match(/^\/api\/expense-categories\/(\d+)$/);
  const expCatId = expCatMatch ? Number(expCatMatch[1]) : null;
  if (expCatId && method === "PUT") {
    return parseJson(req).then((body) => tx(() => {
      const cur = one("SELECT * FROM expense_categories WHERE id = ? AND business_id = ?", [expCatId, bid]);
      if (!cur) return send(res, 404, { error: "Category not found." });
      const name = String(body.name ?? cur.name).trim();
      if (!name) return send(res, 400, { error: "Category name is required." });
      run("UPDATE expense_categories SET name=?, color=?, icon_key=? WHERE id=? AND business_id=?",
        [name, String(body.color || cur.color), String(body.icon_key || cur.icon_key), expCatId, bid]);
      return send(res, 200, one("SELECT * FROM expense_categories WHERE id = ?", [expCatId]));
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (expCatId && method === "DELETE") {
    run("DELETE FROM expense_categories WHERE id = ? AND business_id = ?", [expCatId, bid]);
    return send(res, 200, { ok: true });
  }

  if (method === "GET" && url.pathname === "/api/sector-settings") {
    const biz = one("SELECT business_type FROM businesses WHERE id = ?", [bid]);
    return send(res, 200, { sector: biz?.business_type || "" });
  }

  if (method === "PUT" && url.pathname === "/api/sector-settings") {
    return parseJson(req).then((body) => tx(() => {
      const sector = String(body.sector || "").trim();
      if (!sector) return send(res, 400, { error: "Sector is required." });
      run("UPDATE businesses SET business_type = ? WHERE id = ?", [sector, bid]);
      audit("update", "sector_settings", bid, { sector });
      return send(res, 200, { ok: true, sector });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/inventory-settings") {
    return send(res, 200, getInventorySettings(bid));
  }

  if (method === "PUT" && url.pathname === "/api/inventory-settings") {
    return parseJson(req).then((body) => tx(() => {
      const cur = getInventorySettings(bid);
      const stockVal = ["gst_exclusive", "gst_inclusive"].includes(body.stock_value) ? body.stock_value : cur.stock_value;
      const priceSet = ["party_wise", "last_transaction", "fixed_price"].includes(body.price_setting) ? body.price_setting : cur.price_setting;
      const stockCalc = ["purchase_price", "sale_price"].includes(body.stock_calc) ? body.stock_calc : cur.stock_calc;
      const boolVal = (key) => (key in body ? (body[key] ? 1 : 0) : cur[key]);
      run(`UPDATE inventory_settings SET stock_value=?, price_setting=?, stock_calc=?, wholesale_price=?, scan_barcode=?, secondary_units=?, item_description=?, mrp=?, negative_stock=?, updated_at=CURRENT_TIMESTAMP WHERE business_id=?`,
        [stockVal, priceSet, stockCalc, boolVal("wholesale_price"), boolVal("scan_barcode"), boolVal("secondary_units"), boolVal("item_description"), boolVal("mrp"), boolVal("negative_stock"), bid]);
      audit("update", "inventory_settings", bid, body);
      return send(res, 200, getInventorySettings(bid));
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "POST" && url.pathname === "/api/products/merge") {
    return parseJson(req).then((body) => tx(() => {
      const keepId = Number(body.keep_id);
      const rawIds = Array.isArray(body.merge_ids) ? body.merge_ids.map(Number) : [];
      const mergeIds = [...new Set(rawIds)].filter(id => id && id !== keepId);
      const keepRow = one("SELECT * FROM products WHERE id = ? AND business_id = ?", [keepId, bid]);
      if (!keepRow) return send(res, 404, { error: "Primary product not found." });
      if (!mergeIds.length) return send(res, 400, { error: "Select at least 2 products to merge." });

      const refTables = ["invoice_items", "purchase_items", "quotation_items", "inventory_transactions", "sales_order_items", "purchase_order_items"];
      let addedStock = 0;
      for (const mid of mergeIds) {
        const dup = one("SELECT * FROM products WHERE id = ? AND business_id = ?", [mid, bid]);
        if (!dup) continue;
        addedStock += Number(dup.current_stock || 0);
        for (const tbl of refTables) {
          run(`UPDATE ${tbl} SET product_id = ? WHERE product_id = ?`, [keepId, mid]);
        }
        run("DELETE FROM products WHERE id = ? AND business_id = ?", [mid, bid]);
      }
      if (addedStock !== 0) {
        run("UPDATE products SET current_stock = current_stock + ? WHERE id = ? AND business_id = ?", [addedStock, keepId, bid]);
      }
      audit("merge", "product", keepId, { merge_ids: mergeIds });
      return send(res, 200, { ok: true, keep_id: keepId, merged_count: mergeIds.length });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "POST" && url.pathname === "/api/customers/merge") {
    return parseJson(req).then((body) => tx(() => {
      const keepId = Number(body.keep_id);
      const rawIds = Array.isArray(body.merge_ids) ? body.merge_ids.map(Number) : [];
      const mergeIds = [...new Set(rawIds)].filter(id => id && id !== keepId);
      const keepRow = one("SELECT * FROM customers WHERE id = ? AND business_id = ?", [keepId, bid]);
      if (!keepRow) return send(res, 404, { error: "Primary customer not found." });
      if (!mergeIds.length) return send(res, 400, { error: "Select at least 2 buyers to merge." });

      let addedOpening = 0;
      for (const mid of mergeIds) {
        const dup = one("SELECT * FROM customers WHERE id = ? AND business_id = ?", [mid, bid]);
        if (!dup) continue;
        addedOpening += Number(dup.opening_balance || 0);
        run("UPDATE invoices SET customer_id = ? WHERE customer_id = ? AND business_id = ?", [keepId, mid, bid]);
        run("UPDATE quotations SET customer_id = ? WHERE customer_id = ? AND business_id = ?", [keepId, mid, bid]);
        run("UPDATE sales_orders SET customer_id = ? WHERE customer_id = ? AND business_id = ?", [keepId, mid, bid]);
        run("UPDATE tds_vouchers SET party_id = ?, party_name = ? WHERE party_id = ? AND business_id = ?", [keepId, keepRow.name, mid, bid]);
        run("UPDATE payments SET party_id = ? WHERE party_id = ? AND party_type = 'customer' AND business_id = ?", [keepId, mid, bid]);
        run("UPDATE ledger_entries SET party_id = ? WHERE party_id = ? AND party_type = 'customer' AND business_id = ?", [keepId, mid, bid]);
        run("DELETE FROM customers WHERE id = ? AND business_id = ?", [mid, bid]);
      }
      if (addedOpening !== 0) {
        run("UPDATE customers SET opening_balance = opening_balance + ? WHERE id = ? AND business_id = ?", [addedOpening, keepId, bid]);
      }
      audit("merge", "customer", keepId, { merge_ids: mergeIds });
      return send(res, 200, { ok: true, keep_id: keepId, merged_count: mergeIds.length });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "POST" && url.pathname === "/api/suppliers/merge") {
    return parseJson(req).then((body) => tx(() => {
      const keepId = Number(body.keep_id);
      const rawIds = Array.isArray(body.merge_ids) ? body.merge_ids.map(Number) : [];
      const mergeIds = [...new Set(rawIds)].filter(id => id && id !== keepId);
      const keepRow = one("SELECT * FROM suppliers WHERE id = ? AND business_id = ?", [keepId, bid]);
      if (!keepRow) return send(res, 404, { error: "Primary seller not found." });
      if (!mergeIds.length) return send(res, 400, { error: "Select at least 2 sellers to merge." });

      let addedOpening = 0;
      for (const mid of mergeIds) {
        const dup = one("SELECT * FROM suppliers WHERE id = ? AND business_id = ?", [mid, bid]);
        if (!dup) continue;
        addedOpening += Number(dup.opening_balance || 0);
        run("UPDATE purchases SET supplier_id = ? WHERE supplier_id = ? AND business_id = ?", [keepId, mid, bid]);
        run("UPDATE purchase_orders SET supplier_id = ? WHERE supplier_id = ? AND business_id = ?", [keepId, mid, bid]);
        run("UPDATE expenses SET supplier_id = ?, vendor = ? WHERE supplier_id = ? AND business_id = ?", [keepId, keepRow.name, mid, bid]);
        run("UPDATE vendor_refund_vouchers SET supplier_id = ?, supplier_name = ? WHERE supplier_id = ? AND business_id = ?", [keepId, keepRow.name, mid, bid]);
        run("UPDATE payments SET party_id = ? WHERE party_id = ? AND party_type = 'supplier' AND business_id = ?", [keepId, mid, bid]);
        run("UPDATE ledger_entries SET party_id = ? WHERE party_id = ? AND party_type = 'supplier' AND business_id = ?", [keepId, mid, bid]);
        run("DELETE FROM suppliers WHERE id = ? AND business_id = ?", [mid, bid]);
      }
      if (addedOpening !== 0) {
        run("UPDATE suppliers SET opening_balance = opening_balance + ? WHERE id = ? AND business_id = ?", [addedOpening, keepId, bid]);
      }
      audit("merge", "supplier", keepId, { merge_ids: mergeIds });
      return send(res, 200, { ok: true, keep_id: keepId, merged_count: mergeIds.length });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/prefix-settings") {
    const rows = all("SELECT doc_key, prefix_value FROM prefix_settings WHERE business_id = ?", [bid]);
    const map = {};
    rows.forEach(r => { map[r.doc_key] = r.prefix_value; });
    return send(res, 200, map);
  }

  if (method === "PUT" && url.pathname === "/api/prefix-settings") {
    return parseJson(req).then((body) => tx(() => {
      const counterMap = {
        invoice: "invoice",
        quotation: "quotation",
        purchase: "purchase",
        payment_receipt: "payment",
        expense: "expense",
        tds_voucher: "tds_voucher",
        sales_order: "sales_order",
        vendor_refund: "vendor_refund",
        purchase_order: "purchase_order"
      };
      const applyPrefix = (k, v) => {
        const docKey = String(k || "").trim();
        const prefixValue = String(v || "Without Prefix").trim() || "Without Prefix";
        if (!docKey) return;
        const existing = one("SELECT id FROM prefix_settings WHERE business_id = ? AND doc_key = ?", [bid, docKey]);
        if (existing) {
          run("UPDATE prefix_settings SET prefix_value = ?, updated_at = CURRENT_TIMESTAMP WHERE business_id = ? AND doc_key = ?",
            [prefixValue, bid, docKey]);
        } else {
          run("INSERT INTO prefix_settings (business_id, doc_key, prefix_value) VALUES (?, ?, ?)", [bid, docKey, prefixValue]);
        }
        const counterType = counterMap[docKey] || counterMap[docKey.replace(/_prefix$/, "")];
        if (counterType && prefixValue !== "Without Prefix") {
          const cleanPrefix = prefixValue.replace(/\/+$/, "");
          run("UPDATE document_counters SET prefix = ? WHERE business_id = ? AND document_type = ?", [cleanPrefix, bid, counterType]);
        }
      };

      if (body.doc_key) {
        const docKey = String(body.doc_key || "").trim();
        const prefixValue = String(body.prefix_value || "Without Prefix").trim() || "Without Prefix";
        applyPrefix(docKey, prefixValue);
        audit("update", "prefix_settings", bid, { docKey, prefixValue });
        return send(res, 200, { ok: true, doc_key: docKey, prefix_value: prefixValue });
      }
      const entries = Object.entries(body && typeof body === "object" ? body : {}).filter(([k]) => !["ok", "id", "business_id"].includes(k));
      if (!entries.length) return send(res, 400, { error: "doc_key or prefix map is required." });
      for (const [k, v] of entries) applyPrefix(k, v);
      audit("update", "prefix_settings", bid, { keys: entries.map(([k]) => k) });
      return send(res, 200, { ok: true });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/sequence-reset") {
    const biz = one("SELECT financial_year FROM businesses WHERE id = ?", [bid]);
    return send(res, 200, { financial_year: biz?.financial_year || "2026-2027" });
  }

  if (method === "PUT" && url.pathname === "/api/sequence-reset") {
    return parseJson(req).then((body) => tx(() => {
      const fy = ["2025-2026", "2026-2027", "2027-2028"].includes(body.financial_year) ? body.financial_year : "";
      if (!fy) return send(res, 400, { error: "Invalid financial year." });
      run("UPDATE businesses SET financial_year = ? WHERE id = ?", [fy, bid]);
      if (body.reset_counters) {
        run("UPDATE document_counters SET next_number = 1 WHERE business_id = ?", [bid]);
      }
      audit("update", "sequence_reset", bid, { financial_year: fy, reset_counters: Boolean(body.reset_counters) });
      return send(res, 200, { ok: true, financial_year: fy });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/auto-payment-reminder") {
    return send(res, 200, getAutoPaymentReminder(bid));
  }

  if (method === "PUT" && url.pathname === "/api/auto-payment-reminder") {
    return parseJson(req).then((body) => tx(() => {
      const cur = getAutoPaymentReminder(bid);
      const boolVal = (k) => (k in body ? (body[k] ? 1 : 0) : cur[k]);
      const beforeDays = "before_due_days" in body ? Math.max(0, Number(body.before_due_days || 0)) : cur.before_due_days;
      const afterDays = "after_due_days" in body ? Math.max(0, Number(body.after_due_days || 0)) : cur.after_due_days;
      const remTime = String(body.reminder_time || cur.reminder_time || "10:00");
      const msg = String(body.message_template ?? cur.message_template ?? "");
      run(`UPDATE auto_payment_reminders SET enabled=?, send_whatsapp=?, send_email=?, send_sms=?, before_due_days=?, on_due_date=?, after_due_days=?, reminder_time=?, message_template=?, updated_at=CURRENT_TIMESTAMP WHERE business_id=?`,
        [boolVal("enabled"), boolVal("send_whatsapp"), boolVal("send_email"), boolVal("send_sms"), beforeDays, boolVal("on_due_date"), afterDays, remTime, msg, bid]);
      audit("update", "auto_payment_reminder", bid, body);
      return send(res, 200, getAutoPaymentReminder(bid));
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "GET" && url.pathname === "/api/deleted-documents") {
    const rows = all(`SELECT id, doc_type, doc_number, party_name, amount, doc_date, deleted_date
      FROM deleted_documents WHERE business_id = ? ORDER BY deleted_date DESC, id DESC`, [bid])
      .map(r => mapMoney(r, ["amount"]));
    return send(res, 200, rows);
  }

  const delDocRestoreMatch = url.pathname.match(/^\/api\/deleted-documents\/(\d+)\/restore$/);
  if (method === "POST" && delDocRestoreMatch) {
    const id = Number(delDocRestoreMatch[1]);
    return Promise.resolve().then(() => tx(() => {
      const trashRow = one("SELECT * FROM deleted_documents WHERE id = ? AND business_id = ?", [id, bid]);
      if (!trashRow) throw new Error("Deleted document not found.");
      restoreDeletedDocRow(bid, trashRow);
      audit("restore", "deleted_document", id, { doc_type: trashRow.doc_type, doc_number: trashRow.doc_number });
      return send(res, 200, { ok: true, id });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "POST" && url.pathname === "/api/deleted-documents/restore-bulk") {
    return parseJson(req).then((body) => tx(() => {
      const ids = Array.isArray(body.ids) ? body.ids.map(Number).filter(Boolean) : [];
      if (!ids.length) throw new Error("No documents selected.");
      let count = 0;
      for (const id of ids) {
        const trashRow = one("SELECT * FROM deleted_documents WHERE id = ? AND business_id = ?", [id, bid]);
        if (trashRow) {
          restoreDeletedDocRow(bid, trashRow);
          count++;
        }
      }
      return send(res, 200, { ok: true, restored: count });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  const delDocIdMatch = url.pathname.match(/^\/api\/deleted-documents\/(\d+)$/);
  if (method === "DELETE" && delDocIdMatch) {
    const id = Number(delDocIdMatch[1]);
    run("DELETE FROM deleted_documents WHERE id = ? AND business_id = ?", [id, bid]);
    return send(res, 200, { ok: true, id });
  }

  if (method === "GET" && url.pathname === "/api/tax-settings") {
    const biz = one("SELECT gstin, pan, invoice_autosync, tax_inclusive_default, terms_conditions FROM businesses WHERE id = ?", [bid]);
    return send(res, 200, biz || {});
  }

  if (method === "PUT" && url.pathname === "/api/tax-settings") {
    return parseJson(req).then((body) => tx(() => {
      const cur = one("SELECT * FROM businesses WHERE id = ?", [bid]);
      run("UPDATE businesses SET gstin=?, pan=?, invoice_autosync=?, tax_inclusive_default=?, terms_conditions=? WHERE id=?", [
        body.gstin !== undefined ? body.gstin : cur.gstin,
        body.pan !== undefined ? body.pan : cur.pan,
        body.invoice_autosync !== undefined ? (body.invoice_autosync ? 1 : 0) : cur.invoice_autosync,
        body.tax_inclusive_default !== undefined ? (body.tax_inclusive_default ? 1 : 0) : cur.tax_inclusive_default,
        body.terms_conditions !== undefined ? body.terms_conditions : cur.terms_conditions,
        bid
      ]);
      audit("update", "tax_settings", bid, body);
      return send(res, 200, one("SELECT gstin, pan, invoice_autosync, tax_inclusive_default, terms_conditions FROM businesses WHERE id = ?", [bid]));
    })).catch(e => send(res, 400, { error: e.message }));
  }

  if (method === "PUT" && url.pathname === "/api/business") {
    return parseJson(req).then((body) => tx(() => {
      const cur = one("SELECT * FROM businesses WHERE id = ?", [bid]);
      const holder = body.bank_account_holder !== undefined ? body.bank_account_holder : (cur.bank_account_holder ?? null);
      const accNo = body.bank_account_number !== undefined ? body.bank_account_number : (cur.bank_account_number ?? null);
      const ifsc = body.bank_ifsc !== undefined ? body.bank_ifsc : (cur.bank_ifsc ?? null);
      const bName = body.bank_name !== undefined ? body.bank_name : (cur.bank_name ?? null);
      const bBranch = body.bank_branch !== undefined ? body.bank_branch : (cur.bank_branch ?? null);
      let bankDetails = body.bank_details ?? cur.bank_details;
      if (body.bank_account_holder !== undefined || body.bank_account_number !== undefined || body.bank_ifsc !== undefined || body.bank_name !== undefined || body.bank_branch !== undefined) {
        const lines = [
          holder ? `Holder: ${holder}` : "",
          accNo ? `Account: ${accNo}` : "",
          ifsc ? `IFSC: ${String(ifsc).toUpperCase()}` : "",
          bName ? `Bank: ${bName}` : "",
          bBranch ? `Branch: ${bBranch}` : ""
        ].filter(Boolean);
        if (lines.length) bankDetails = lines.join("\n");
      }
      run(`UPDATE businesses SET name=?, gstin=?, pan=?, business_type=?, address=?, city=?, state=?, state_code=?, pincode=?, phone=?, email=?, website=?, bank_details=?, bank_account_holder=?, bank_account_number=?, bank_ifsc=?, bank_name=?, bank_branch=?, upi_id=?, invoice_prefix=?, financial_year=?, logo_url=?, terms_conditions=?, invoice_autosync=?, tax_inclusive_default=? WHERE id=?`,
        [body.name ?? cur.name, body.gstin ?? cur.gstin, body.pan ?? cur.pan, body.business_type ?? cur.business_type, body.address ?? cur.address, body.city !== undefined ? body.city : (cur.city ?? null), body.state ?? cur.state, body.state_code !== undefined ? body.state_code : (cur.state_code ?? null), body.pincode !== undefined ? body.pincode : (cur.pincode ?? null), body.phone ?? cur.phone, body.email ?? cur.email, body.website ?? cur.website, bankDetails, holder, accNo, ifsc ? String(ifsc).toUpperCase() : null, bName, bBranch, body.upi_id ?? cur.upi_id, body.invoice_prefix || cur.invoice_prefix || "INV", body.financial_year || cur.financial_year || "2026-2027", body.logo_url !== undefined ? body.logo_url : cur.logo_url, body.terms_conditions !== undefined ? body.terms_conditions : cur.terms_conditions, body.invoice_autosync !== undefined ? (body.invoice_autosync ? 1 : 0) : cur.invoice_autosync, body.tax_inclusive_default !== undefined ? (body.tax_inclusive_default ? 1 : 0) : cur.tax_inclusive_default, bid]);
      audit("update", "business", bid, body);
      return send(res, 200, { ok: true, business: one("SELECT * FROM businesses WHERE id = ?", [bid]) });
    })).catch(e => send(res, 400, { error: e.message }));
  }

  return send(res, 404, { error: "Route not found." });
}

function staticFile(req, res, url) {
  const safe = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
  let file;
  const otaWwwDir = path.join(__dirname, "mobile-ota", "www");
  if (safe === "/NestBooks-release.apk" || safe === "/NestBooks-debug.apk") {
    const rel = path.join(__dirname, "NestBooks-release.apk");
    file = fs.existsSync(rel) ? rel : path.join(__dirname, "NestBooks-debug.apk");
  } else if (safe.startsWith("/mobile-ota/www/")) {
    file = path.normalize(path.join(otaWwwDir, safe.slice("/mobile-ota/www/".length)));
    if (!file.startsWith(otaWwwDir)) { res.writeHead(403); res.end("Forbidden"); return; }
  } else if (safe.startsWith("/uploads/")) {
    file = path.normalize(path.join(UPLOADS, safe.slice("/uploads/".length)));
    if (!file.startsWith(UPLOADS)) { res.writeHead(403); res.end("Forbidden"); return; }
  } else {
    file = path.normalize(path.join(PUBLIC, safe));
    if (!file.startsWith(PUBLIC)) { res.writeHead(403); res.end("Forbidden"); return; }
  }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); res.end("Not found"); return; }
    const ext = path.extname(file);
    const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript", ".json": "application/json", ".woff2": "font/woff2", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".pdf": "application/pdf", ".apk": "application/vnd.android.package-archive" };
    res.writeHead(200, {
      "Content-Type": types[ext] || "application/octet-stream",
      "Cache-Control": "no-cache, no-store, must-revalidate",
      "Access-Control-Allow-Origin": "*"
    });
    res.end(data);
  });
}

init();

http.createServer((req, res) => {
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Business-Id, X-Client-Platform, Cache-Control, Pragma",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS"
    });
    res.end();
    return;
  }
  const url = new URL(req.url, `http://${req.headers.host}`);
  if (url.pathname.startsWith("/api/")) {
    Promise.resolve(api(req, res, url)).catch((error) => send(res, 500, { error: error.message }));
  } else {
    staticFile(req, res, url);
  }
}).listen(PORT, () => {
  console.log(`Nest Books running at http://localhost:${PORT}`);
});
