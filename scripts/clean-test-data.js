const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const dbPath = path.join(__dirname, '..', 'data', 'nest-books.sqlite');
const bakPath = path.join(__dirname, '..', 'data', 'nest-books.sqlite.bak');

// 1. Create a backup
fs.copyFileSync(dbPath, bakPath);
console.log('Backup created at:', bakPath);

// 2. Clean test records
const db = new DatabaseSync(dbPath);
db.exec('PRAGMA foreign_keys = OFF');

db.exec(`
  DELETE FROM invoice_items;
  DELETE FROM invoices;
  DELETE FROM purchase_items;
  DELETE FROM purchases;
  DELETE FROM quotation_items;
  DELETE FROM quotations;
  DELETE FROM payments;
  DELETE FROM inventory_transactions;
  DELETE FROM ledger_entries;
  DELETE FROM audit_logs;
  DELETE FROM products;
  DELETE FROM customers;
  DELETE FROM suppliers;
  DELETE FROM categories;
  DELETE FROM expenses;
  DELETE FROM module_records;
  UPDATE document_counters SET next_number = 1;
`);

db.exec('PRAGMA foreign_keys = ON');
db.exec('VACUUM');

const productCount = db.prepare('SELECT count(*) as c FROM products').get().c;
console.log('Clean completed. Current products count:', productCount);
