-- Complete Nest Books MySQL 8.0+ / MariaDB Schema Migration
-- Compatible with Hostinger Shared PHP + MySQL & Android Sync

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- Businesses / Companies
CREATE TABLE IF NOT EXISTS `businesses` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `trade_name` VARCHAR(255) DEFAULT NULL,
  `gstin` VARCHAR(32) DEFAULT NULL,
  `pan` VARCHAR(20) DEFAULT NULL,
  `business_type` VARCHAR(100) DEFAULT 'Proprietorship',
  `address` TEXT DEFAULT NULL,
  `state` VARCHAR(100) NOT NULL DEFAULT 'Maharashtra',
  `state_code` VARCHAR(10) DEFAULT NULL,
  `pincode` VARCHAR(16) DEFAULT NULL,
  `phone` VARCHAR(32) DEFAULT NULL,
  `email` VARCHAR(150) DEFAULT NULL,
  `website` VARCHAR(255) DEFAULT NULL,
  `bank_details` TEXT DEFAULT NULL,
  `upi_id` VARCHAR(150) DEFAULT NULL,
  `invoice_prefix` VARCHAR(32) NOT NULL DEFAULT 'INV',
  `financial_year` VARCHAR(32) NOT NULL DEFAULT '2026-2027',
  `logo_url` VARCHAR(255) DEFAULT NULL,
  `terms_conditions` TEXT DEFAULT NULL,
  `invoice_autosync` TINYINT(1) NOT NULL DEFAULT 0,
  `tax_inclusive_default` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Customers / Buyers
CREATE TABLE IF NOT EXISTS `customers` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `company` VARCHAR(255) DEFAULT NULL,
  `phone` VARCHAR(32) DEFAULT NULL,
  `email` VARCHAR(150) DEFAULT NULL,
  `gstin` VARCHAR(32) DEFAULT NULL,
  `pan` VARCHAR(20) DEFAULT NULL,
  `billing_address` TEXT DEFAULT NULL,
  `shipping_address` TEXT DEFAULT NULL,
  `city` VARCHAR(100) DEFAULT NULL,
  `pincode` VARCHAR(16) DEFAULT NULL,
  `state` VARCHAR(100) DEFAULT NULL,
  `opening_balance` BIGINT NOT NULL DEFAULT 0,
  `credit_limit` BIGINT NOT NULL DEFAULT 0,
  `payment_terms` INT NOT NULL DEFAULT 0,
  `active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_customers_business` (`business_id`, `name`(100)),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Suppliers / Vendors
CREATE TABLE IF NOT EXISTS `suppliers` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `company` VARCHAR(255) DEFAULT NULL,
  `phone` VARCHAR(32) DEFAULT NULL,
  `email` VARCHAR(150) DEFAULT NULL,
  `gstin` VARCHAR(32) DEFAULT NULL,
  `pan` VARCHAR(20) DEFAULT NULL,
  `address` TEXT DEFAULT NULL,
  `city` VARCHAR(100) DEFAULT NULL,
  `pincode` VARCHAR(16) DEFAULT NULL,
  `state` VARCHAR(100) DEFAULT NULL,
  `opening_balance` BIGINT NOT NULL DEFAULT 0,
  `payment_terms` INT NOT NULL DEFAULT 0,
  `active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_suppliers_business` (`business_id`, `name`(100)),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Product Categories
CREATE TABLE IF NOT EXISTS `categories` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `parent_id` INT DEFAULT NULL,
  `name` VARCHAR(150) NOT NULL,
  `sort_order` INT NOT NULL DEFAULT 0,
  UNIQUE KEY `uniq_cat_biz_name` (`business_id`, `name`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Products / Services / Inventory
CREATE TABLE IF NOT EXISTS `products` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `category_id` INT DEFAULT NULL,
  `name` VARCHAR(255) NOT NULL,
  `sku` VARCHAR(100) DEFAULT NULL,
  `product_code` VARCHAR(100) DEFAULT NULL,
  `barcode` VARCHAR(100) DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `hsn_sac` VARCHAR(32) DEFAULT NULL,
  `gst_rate` DOUBLE NOT NULL DEFAULT 0,
  `cess_rate` DOUBLE NOT NULL DEFAULT 0,
  `sale_price` BIGINT NOT NULL DEFAULT 0,
  `purchase_price` BIGINT NOT NULL DEFAULT 0,
  `wholesale_price` BIGINT NOT NULL DEFAULT 0,
  `mrp` BIGINT NOT NULL DEFAULT 0,
  `discount` DOUBLE NOT NULL DEFAULT 0,
  `primary_unit` VARCHAR(32) NOT NULL DEFAULT 'PCS',
  `secondary_unit` VARCHAR(32) DEFAULT NULL,
  `conversion_rate` DOUBLE NOT NULL DEFAULT 1,
  `opening_stock` DOUBLE NOT NULL DEFAULT 0,
  `current_stock` DOUBLE NOT NULL DEFAULT 0,
  `minimum_stock` DOUBLE NOT NULL DEFAULT 0,
  `batch_tracking` TINYINT(1) NOT NULL DEFAULT 0,
  `serial_tracking` TINYINT(1) NOT NULL DEFAULT 0,
  `imei_tracking` TINYINT(1) NOT NULL DEFAULT 0,
  `image_url` VARCHAR(255) DEFAULT NULL,
  `active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `uniq_prod_sku` (`business_id`, `sku`),
  INDEX `idx_products_business` (`business_id`, `name`(100)),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Document Counters
CREATE TABLE IF NOT EXISTS `document_counters` (
  `business_id` INT NOT NULL,
  `document_type` VARCHAR(64) NOT NULL,
  `prefix` VARCHAR(32) NOT NULL,
  `next_number` INT NOT NULL DEFAULT 1,
  PRIMARY KEY (`business_id`, `document_type`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Tax & Retail Invoices
CREATE TABLE IF NOT EXISTS `invoices` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `customer_id` INT NOT NULL,
  `number` VARCHAR(64) NOT NULL,
  `invoice_date` VARCHAR(20) NOT NULL,
  `due_date` VARCHAR(20) DEFAULT NULL,
  `payment_terms` INT NOT NULL DEFAULT 0,
  `reference_number` VARCHAR(100) DEFAULT NULL,
  `salesperson` VARCHAR(100) DEFAULT NULL,
  `place_of_supply` VARCHAR(100) DEFAULT NULL,
  `status` VARCHAR(32) NOT NULL DEFAULT 'Unpaid',
  `subtotal` BIGINT NOT NULL DEFAULT 0,
  `discount_total` BIGINT NOT NULL DEFAULT 0,
  `taxable_total` BIGINT NOT NULL DEFAULT 0,
  `cgst_total` BIGINT NOT NULL DEFAULT 0,
  `sgst_total` BIGINT NOT NULL DEFAULT 0,
  `igst_total` BIGINT NOT NULL DEFAULT 0,
  `cess_total` BIGINT NOT NULL DEFAULT 0,
  `grand_total` BIGINT NOT NULL DEFAULT 0,
  `paid_amount` BIGINT NOT NULL DEFAULT 0,
  `notes` TEXT DEFAULT NULL,
  `invoice_type` VARCHAR(32) NOT NULL DEFAULT 'Tax',
  `billing_address` TEXT DEFAULT NULL,
  `shipping_address` TEXT DEFAULT NULL,
  `customer_gstin` VARCHAR(32) DEFAULT NULL,
  `cash_discount` BIGINT NOT NULL DEFAULT 0,
  `additional_charges` BIGINT NOT NULL DEFAULT 0,
  `round_off` BIGINT NOT NULL DEFAULT 0,
  `terms_conditions` TEXT DEFAULT NULL,
  `attachment_url` VARCHAR(255) DEFAULT NULL,
  `include_signature` TINYINT(1) NOT NULL DEFAULT 1,
  `client_request_id` VARCHAR(120) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `uniq_inv_biz_no` (`business_id`, `number`),
  INDEX `idx_invoices_biz_req` (`business_id`, `client_request_id`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`customer_id`) REFERENCES `customers`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `invoice_items` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `invoice_id` INT NOT NULL,
  `product_id` INT NOT NULL,
  `description` TEXT DEFAULT NULL,
  `hsn_sac` VARCHAR(32) DEFAULT NULL,
  `quantity` DOUBLE NOT NULL,
  `unit` VARCHAR(32) DEFAULT NULL,
  `rate` BIGINT NOT NULL,
  `discount_rate` DOUBLE NOT NULL DEFAULT 0,
  `taxable_amount` BIGINT NOT NULL,
  `gst_rate` DOUBLE NOT NULL,
  `cgst` BIGINT NOT NULL,
  `sgst` BIGINT NOT NULL,
  `igst` BIGINT NOT NULL,
  `cess` BIGINT NOT NULL,
  `total` BIGINT NOT NULL,
  FOREIGN KEY (`invoice_id`) REFERENCES `invoices`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`product_id`) REFERENCES `products`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Purchases
CREATE TABLE IF NOT EXISTS `purchases` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `supplier_id` INT NOT NULL,
  `number` VARCHAR(64) NOT NULL,
  `supplier_invoice_number` VARCHAR(100) DEFAULT NULL,
  `purchase_date` VARCHAR(20) NOT NULL,
  `due_date` VARCHAR(20) DEFAULT NULL,
  `status` VARCHAR(32) NOT NULL DEFAULT 'Unpaid',
  `taxable_total` BIGINT NOT NULL DEFAULT 0,
  `cgst_total` BIGINT NOT NULL DEFAULT 0,
  `sgst_total` BIGINT NOT NULL DEFAULT 0,
  `igst_total` BIGINT NOT NULL DEFAULT 0,
  `cess_total` BIGINT NOT NULL DEFAULT 0,
  `grand_total` BIGINT NOT NULL DEFAULT 0,
  `paid_amount` BIGINT NOT NULL DEFAULT 0,
  `notes` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `uniq_pur_biz_no` (`business_id`, `number`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`supplier_id`) REFERENCES `suppliers`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `purchase_items` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `purchase_id` INT NOT NULL,
  `product_id` INT NOT NULL,
  `quantity` DOUBLE NOT NULL,
  `unit` VARCHAR(32) DEFAULT NULL,
  `rate` BIGINT NOT NULL,
  `discount_rate` DOUBLE NOT NULL DEFAULT 0,
  `taxable_amount` BIGINT NOT NULL,
  `gst_rate` DOUBLE NOT NULL,
  `cgst` BIGINT NOT NULL,
  `sgst` BIGINT NOT NULL,
  `igst` BIGINT NOT NULL,
  `cess` BIGINT NOT NULL,
  `total` BIGINT NOT NULL,
  FOREIGN KEY (`purchase_id`) REFERENCES `purchases`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`product_id`) REFERENCES `products`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Quotations
CREATE TABLE IF NOT EXISTS `quotations` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `customer_id` INT NOT NULL,
  `number` VARCHAR(64) NOT NULL,
  `quotation_date` VARCHAR(20) NOT NULL,
  `valid_until` VARCHAR(20) DEFAULT NULL,
  `status` VARCHAR(32) NOT NULL DEFAULT 'Draft',
  `taxable_total` BIGINT NOT NULL DEFAULT 0,
  `cgst_total` BIGINT NOT NULL DEFAULT 0,
  `sgst_total` BIGINT NOT NULL DEFAULT 0,
  `igst_total` BIGINT NOT NULL DEFAULT 0,
  `cess_total` BIGINT NOT NULL DEFAULT 0,
  `grand_total` BIGINT NOT NULL DEFAULT 0,
  `converted_invoice_id` INT DEFAULT NULL,
  `notes` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `uniq_qtn_biz_no` (`business_id`, `number`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`customer_id`) REFERENCES `customers`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `quotation_items` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `quotation_id` INT NOT NULL,
  `product_id` INT NOT NULL,
  `quantity` DOUBLE NOT NULL,
  `unit` VARCHAR(32) DEFAULT NULL,
  `rate` BIGINT NOT NULL,
  `discount_rate` DOUBLE NOT NULL DEFAULT 0,
  `taxable_amount` BIGINT NOT NULL,
  `gst_rate` DOUBLE NOT NULL,
  `cgst` BIGINT NOT NULL,
  `sgst` BIGINT NOT NULL,
  `igst` BIGINT NOT NULL,
  `cess` BIGINT NOT NULL,
  `total` BIGINT NOT NULL,
  FOREIGN KEY (`quotation_id`) REFERENCES `quotations`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`product_id`) REFERENCES `products`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Payments (Receipts & Payments Made)
CREATE TABLE IF NOT EXISTS `payments` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `party_type` VARCHAR(20) NOT NULL,
  `party_id` INT NOT NULL,
  `document_type` VARCHAR(32) DEFAULT NULL,
  `document_id` INT DEFAULT NULL,
  `amount` BIGINT NOT NULL,
  `payment_date` VARCHAR(20) NOT NULL,
  `payment_mode` VARCHAR(50) NOT NULL DEFAULT 'UPI',
  `reference` VARCHAR(150) DEFAULT NULL,
  `notes` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_payments_biz` (`business_id`, `payment_date`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Expenses
CREATE TABLE IF NOT EXISTS `expenses` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `expense_number` VARCHAR(64) DEFAULT NULL,
  `category` VARCHAR(100) NOT NULL,
  `expense_type` VARCHAR(50) DEFAULT 'Indirect',
  `name` VARCHAR(255) NOT NULL,
  `supplier_id` INT DEFAULT NULL,
  `vendor` VARCHAR(255) DEFAULT NULL,
  `amount` BIGINT NOT NULL,
  `gst_amount` BIGINT NOT NULL DEFAULT 0,
  `payment_mode` VARCHAR(50) DEFAULT 'Cash',
  `expense_date` VARCHAR(20) NOT NULL,
  `reference` VARCHAR(150) DEFAULT NULL,
  `status` VARCHAR(32) DEFAULT 'Paid',
  `notes` TEXT DEFAULT NULL,
  `tag` VARCHAR(64) DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Inventory Transactions
CREATE TABLE IF NOT EXISTS `inventory_transactions` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `product_id` INT NOT NULL,
  `transaction_date` VARCHAR(20) NOT NULL,
  `type` VARCHAR(64) NOT NULL,
  `reference_type` VARCHAR(64) DEFAULT NULL,
  `reference_id` INT DEFAULT NULL,
  `quantity_change` DOUBLE NOT NULL,
  `stock_after` DOUBLE NOT NULL,
  `reason` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`product_id`) REFERENCES `products`(`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Ledger Entries
CREATE TABLE IF NOT EXISTS `ledger_entries` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `party_type` VARCHAR(20) NOT NULL,
  `party_id` INT NOT NULL,
  `entry_date` VARCHAR(20) NOT NULL,
  `transaction_type` VARCHAR(64) NOT NULL,
  `reference` VARCHAR(150) DEFAULT NULL,
  `debit` BIGINT NOT NULL DEFAULT 0,
  `credit` BIGINT NOT NULL DEFAULT 0,
  `balance` BIGINT NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_ledger_party` (`business_id`, `party_type`, `party_id`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Audit Logs
CREATE TABLE IF NOT EXISTS `audit_logs` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT DEFAULT NULL,
  `user_name` VARCHAR(100) NOT NULL DEFAULT 'System',
  `action` VARCHAR(50) NOT NULL,
  `module` VARCHAR(64) NOT NULL,
  `record_id` INT DEFAULT NULL,
  `previous_value` LONGTEXT DEFAULT NULL,
  `new_value` LONGTEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Generic Document / Compliance Module Records (e-Invoice, e-Waybill, Proforma, Challan, Notes, Job Work, etc.)
CREATE TABLE IF NOT EXISTS `module_records` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `module_key` VARCHAR(64) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `status` VARCHAR(50) NOT NULL DEFAULT 'Active',
  `amount` BIGINT NOT NULL DEFAULT 0,
  `record_date` VARCHAR(20) NOT NULL,
  `notes` TEXT DEFAULT NULL,
  `data` LONGTEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX `idx_mod_rec` (`business_id`, `module_key`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Accounting
CREATE TABLE IF NOT EXISTS `chart_of_accounts` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `account_name` VARCHAR(150) NOT NULL,
  `account_type` VARCHAR(50) NOT NULL,
  `account_group` VARCHAR(100) NOT NULL,
  `sub_accounts_count` INT NOT NULL DEFAULT 0,
  `balance` DOUBLE NOT NULL DEFAULT 0,
  `is_default` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `journal_entries` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `journal_no` VARCHAR(64) NOT NULL,
  `entry_date` VARCHAR(20) NOT NULL,
  `entry_name` VARCHAR(255) NOT NULL,
  `debit_account_id` INT DEFAULT NULL,
  `credit_account_id` INT DEFAULT NULL,
  `amount` DOUBLE NOT NULL DEFAULT 0,
  `narration` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `uniq_je_biz_no` (`business_id`, `journal_no`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `accounting_reports` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `reference_no` VARCHAR(64) NOT NULL,
  `date_range` VARCHAR(100) NOT NULL,
  `report_name` VARCHAR(150) NOT NULL,
  `created_on` VARCHAR(20) NOT NULL,
  `status` VARCHAR(32) NOT NULL DEFAULT 'Generated',
  `data` LONGTEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- TDS & Sales/Purchase Orders & Vendor Refunds
CREATE TABLE IF NOT EXISTS `tds_vouchers` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `voucher_number` VARCHAR(64) NOT NULL,
  `voucher_date` VARCHAR(20) NOT NULL,
  `party_id` INT DEFAULT NULL,
  `party_name` VARCHAR(255) NOT NULL,
  `pan` VARCHAR(20) DEFAULT NULL,
  `section` VARCHAR(32) NOT NULL DEFAULT '194C',
  `invoice_number` VARCHAR(64) DEFAULT NULL,
  `gross_amount` BIGINT NOT NULL DEFAULT 0,
  `tds_rate` DOUBLE NOT NULL DEFAULT 2,
  `tds_amount` BIGINT NOT NULL DEFAULT 0,
  `certificate_no` VARCHAR(100) DEFAULT NULL,
  `notes` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `uniq_tds_biz_no` (`business_id`, `voucher_number`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sales_orders` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `customer_id` INT NOT NULL,
  `number` VARCHAR(64) NOT NULL,
  `order_date` VARCHAR(20) NOT NULL,
  `due_date` VARCHAR(20) DEFAULT NULL,
  `reference_number` VARCHAR(100) DEFAULT NULL,
  `place_of_supply` VARCHAR(100) DEFAULT NULL,
  `status` VARCHAR(32) NOT NULL DEFAULT 'Open',
  `subtotal` BIGINT NOT NULL DEFAULT 0,
  `discount_total` BIGINT NOT NULL DEFAULT 0,
  `taxable_total` BIGINT NOT NULL DEFAULT 0,
  `cgst_total` BIGINT NOT NULL DEFAULT 0,
  `sgst_total` BIGINT NOT NULL DEFAULT 0,
  `igst_total` BIGINT NOT NULL DEFAULT 0,
  `cess_total` BIGINT NOT NULL DEFAULT 0,
  `grand_total` BIGINT NOT NULL DEFAULT 0,
  `converted_invoice_id` INT DEFAULT NULL,
  `notes` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `uniq_so_biz_no` (`business_id`, `number`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `sales_order_items` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `sales_order_id` INT NOT NULL,
  `product_id` INT NOT NULL,
  `description` TEXT DEFAULT NULL,
  `hsn_sac` VARCHAR(32) DEFAULT NULL,
  `quantity` DOUBLE NOT NULL,
  `unit` VARCHAR(32) DEFAULT NULL,
  `rate` BIGINT NOT NULL,
  `discount_rate` DOUBLE NOT NULL DEFAULT 0,
  `taxable_amount` BIGINT NOT NULL,
  `gst_rate` DOUBLE NOT NULL,
  `cgst` BIGINT NOT NULL,
  `sgst` BIGINT NOT NULL,
  `igst` BIGINT NOT NULL,
  `cess` BIGINT NOT NULL,
  `total` BIGINT NOT NULL,
  FOREIGN KEY (`sales_order_id`) REFERENCES `sales_orders`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `vendor_refund_vouchers` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `voucher_number` VARCHAR(64) NOT NULL,
  `refund_date` VARCHAR(20) NOT NULL,
  `supplier_id` INT DEFAULT NULL,
  `supplier_name` VARCHAR(255) NOT NULL,
  `payment_mode` VARCHAR(50) NOT NULL DEFAULT 'Bank Transfer',
  `reference_number` VARCHAR(100) DEFAULT NULL,
  `amount` BIGINT NOT NULL DEFAULT 0,
  `status` VARCHAR(32) NOT NULL DEFAULT 'Refunded',
  `notes` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `uniq_vrv_biz_no` (`business_id`, `voucher_number`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `purchase_orders` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `supplier_id` INT NOT NULL,
  `number` VARCHAR(64) NOT NULL,
  `order_date` VARCHAR(20) NOT NULL,
  `due_date` VARCHAR(20) DEFAULT NULL,
  `reference_number` VARCHAR(100) DEFAULT NULL,
  `status` VARCHAR(32) NOT NULL DEFAULT 'Open',
  `subtotal` BIGINT NOT NULL DEFAULT 0,
  `discount_total` BIGINT NOT NULL DEFAULT 0,
  `taxable_total` BIGINT NOT NULL DEFAULT 0,
  `cgst_total` BIGINT NOT NULL DEFAULT 0,
  `sgst_total` BIGINT NOT NULL DEFAULT 0,
  `igst_total` BIGINT NOT NULL DEFAULT 0,
  `cess_total` BIGINT NOT NULL DEFAULT 0,
  `grand_total` BIGINT NOT NULL DEFAULT 0,
  `converted_purchase_id` INT DEFAULT NULL,
  `notes` TEXT DEFAULT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `uniq_po_biz_no` (`business_id`, `number`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `purchase_order_items` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `purchase_order_id` INT NOT NULL,
  `product_id` INT NOT NULL,
  `description` TEXT DEFAULT NULL,
  `hsn_sac` VARCHAR(32) DEFAULT NULL,
  `quantity` DOUBLE NOT NULL,
  `unit` VARCHAR(32) DEFAULT NULL,
  `rate` BIGINT NOT NULL,
  `discount_rate` DOUBLE NOT NULL DEFAULT 0,
  `taxable_amount` BIGINT NOT NULL,
  `gst_rate` DOUBLE NOT NULL,
  `cgst` BIGINT NOT NULL,
  `sgst` BIGINT NOT NULL,
  `igst` BIGINT NOT NULL,
  `cess` BIGINT NOT NULL,
  `total` BIGINT NOT NULL,
  FOREIGN KEY (`purchase_order_id`) REFERENCES `purchase_orders`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Digital Signature, Banking, Staff, GST Filing
CREATE TABLE IF NOT EXISTS `digital_signature_profiles` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL UNIQUE,
  `signer_name` VARCHAR(150) NOT NULL,
  `designation` VARCHAR(100) DEFAULT NULL,
  `id_type` VARCHAR(64) NOT NULL DEFAULT 'Aadhaar eSign',
  `masked_id` VARCHAR(64) NOT NULL,
  `credits_remaining` INT NOT NULL DEFAULT 3,
  `verified` TINYINT(1) NOT NULL DEFAULT 1,
  `verified_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `bank_accounts` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `account_type` VARCHAR(20) NOT NULL,
  `account_name` VARCHAR(150) NOT NULL,
  `bank_name` VARCHAR(150) DEFAULT NULL,
  `account_number` VARCHAR(64) DEFAULT NULL,
  `ifsc` VARCHAR(32) DEFAULT NULL,
  `upi_id` VARCHAR(150) DEFAULT NULL,
  `opening_balance` BIGINT NOT NULL DEFAULT 0,
  `current_balance` BIGINT NOT NULL DEFAULT 0,
  `active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `bank_transactions` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `account_id` INT NOT NULL,
  `txn_date` VARCHAR(20) NOT NULL,
  `txn_type` VARCHAR(20) NOT NULL,
  `amount` BIGINT NOT NULL DEFAULT 0,
  `category` VARCHAR(100) DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `reference` VARCHAR(150) DEFAULT NULL,
  `categorized` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`account_id`) REFERENCES `bank_accounts`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `staff_members` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `mobile` VARCHAR(32) NOT NULL,
  `email` VARCHAR(150) DEFAULT NULL,
  `role` VARCHAR(50) NOT NULL DEFAULT 'Staff',
  `role_description` TEXT DEFAULT NULL,
  `active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `gst_portal_sessions` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL UNIQUE,
  `gstin` VARCHAR(32) NOT NULL,
  `username` VARCHAR(150) NOT NULL,
  `connected` TINYINT(1) NOT NULL DEFAULT 1,
  `connected_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `gst_portal_records` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `return_type` VARCHAR(16) NOT NULL,
  `period` VARCHAR(20) NOT NULL DEFAULT '2026-11',
  `supplier_gstin` VARCHAR(32) DEFAULT NULL,
  `supplier_name` VARCHAR(255) NOT NULL,
  `invoice_number` VARCHAR(64) NOT NULL,
  `invoice_date` VARCHAR(20) NOT NULL,
  `taxable_amount` BIGINT NOT NULL DEFAULT 0,
  `igst` BIGINT NOT NULL DEFAULT 0,
  `cgst` BIGINT NOT NULL DEFAULT 0,
  `sgst` BIGINT NOT NULL DEFAULT 0,
  `total_tax` BIGINT NOT NULL DEFAULT 0,
  `invoice_total` BIGINT NOT NULL DEFAULT 0,
  `status` VARCHAR(32) NOT NULL DEFAULT 'Pending',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Settings & Trash & Users/Sessions
CREATE TABLE IF NOT EXISTS `template_settings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `doc_type` VARCHAR(32) NOT NULL,
  `template_key` VARCHAR(50) NOT NULL DEFAULT 'classic',
  `accent_color` VARCHAR(20) NOT NULL DEFAULT '#1d4ed8',
  `font_family` VARCHAR(50) NOT NULL DEFAULT 'Inter',
  `header_label` VARCHAR(100) NOT NULL DEFAULT '',
  `show_logo` TINYINT(1) NOT NULL DEFAULT 1,
  `show_hsn` TINYINT(1) NOT NULL DEFAULT 1,
  `show_gst_breakup` TINYINT(1) NOT NULL DEFAULT 1,
  `show_bank_details` TINYINT(1) NOT NULL DEFAULT 1,
  `show_signature` TINYINT(1) NOT NULL DEFAULT 1,
  `show_terms` TINYINT(1) NOT NULL DEFAULT 1,
  `footer_note` TEXT DEFAULT NULL,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY `uniq_tpl_biz_type` (`business_id`, `doc_type`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `format_settings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL UNIQUE,
  `comma_format` VARCHAR(32) NOT NULL DEFAULT '10,00,000',
  `currency_format` VARCHAR(16) NOT NULL DEFAULT '₹',
  `date_format` VARCHAR(32) NOT NULL DEFAULT 'DD-MM-YYYY',
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `document_settings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `doc_type` VARCHAR(64) NOT NULL,
  `settings_json` LONGTEXT NOT NULL,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY `uniq_docset_biz_type` (`business_id`, `doc_type`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `expense_categories` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `color` VARCHAR(20) NOT NULL DEFAULT '#0d9488',
  `icon_key` VARCHAR(50) NOT NULL DEFAULT 'other',
  `is_default` TINYINT(1) NOT NULL DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `uniq_expcat_biz_name` (`business_id`, `name`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `inventory_settings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL UNIQUE,
  `stock_value` VARCHAR(32) NOT NULL DEFAULT 'gst_exclusive',
  `price_setting` VARCHAR(50) NOT NULL DEFAULT 'last_transaction',
  `stock_calc` VARCHAR(50) NOT NULL DEFAULT 'purchase_price',
  `wholesale_price` TINYINT(1) NOT NULL DEFAULT 1,
  `scan_barcode` TINYINT(1) NOT NULL DEFAULT 0,
  `secondary_units` TINYINT(1) NOT NULL DEFAULT 0,
  `item_description` TINYINT(1) NOT NULL DEFAULT 1,
  `mrp` TINYINT(1) NOT NULL DEFAULT 1,
  `negative_stock` TINYINT(1) NOT NULL DEFAULT 0,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `prefix_settings` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `doc_key` VARCHAR(64) NOT NULL,
  `prefix_value` VARCHAR(64) NOT NULL DEFAULT 'Without Prefix',
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  UNIQUE KEY `uniq_prefix_biz_key` (`business_id`, `doc_key`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `auto_payment_reminders` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL UNIQUE,
  `enabled` TINYINT(1) NOT NULL DEFAULT 0,
  `send_whatsapp` TINYINT(1) NOT NULL DEFAULT 1,
  `send_email` TINYINT(1) NOT NULL DEFAULT 1,
  `send_sms` TINYINT(1) NOT NULL DEFAULT 0,
  `before_due_days` INT NOT NULL DEFAULT 3,
  `on_due_date` TINYINT(1) NOT NULL DEFAULT 1,
  `after_due_days` INT NOT NULL DEFAULT 7,
  `reminder_time` VARCHAR(10) NOT NULL DEFAULT '10:00',
  `message_template` TEXT DEFAULT NULL,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `deleted_documents` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `doc_type` VARCHAR(64) NOT NULL,
  `doc_number` VARCHAR(64) NOT NULL,
  `party_name` VARCHAR(255) DEFAULT '-',
  `amount` BIGINT NOT NULL DEFAULT 0,
  `doc_date` VARCHAR(20) DEFAULT NULL,
  `deleted_date` VARCHAR(20) NOT NULL,
  `payload_json` LONGTEXT NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `business_id` INT NOT NULL,
  `name` VARCHAR(150) NOT NULL,
  `email` VARCHAR(150) DEFAULT NULL,
  `mobile` VARCHAR(32) DEFAULT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` VARCHAR(50) NOT NULL DEFAULT 'Owner',
  `staff_id` INT DEFAULT NULL,
  `active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY `uniq_users_email` (`email`),
  UNIQUE KEY `uniq_users_mobile` (`mobile`),
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `auth_sessions` (
  `token` VARCHAR(128) PRIMARY KEY,
  `user_id` INT NOT NULL,
  `business_id` INT NOT NULL,
  `expires_at` VARCHAR(40) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`business_id`) REFERENCES `businesses`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

SET FOREIGN_KEY_CHECKS = 1;
