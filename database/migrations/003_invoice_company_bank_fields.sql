-- Migration 003: Structured Company, Bank, Customer Consignee & Invoice Header Fields
-- Matches A4 Tax Invoice layout & ensures full Web + Android Mobile sync

SET NAMES utf8mb4;

-- Businesses: structured city & individual bank fields
ALTER TABLE `businesses`
  ADD COLUMN `city` VARCHAR(100) DEFAULT NULL AFTER `address`,
  ADD COLUMN `bank_account_holder` VARCHAR(255) DEFAULT NULL AFTER `bank_details`,
  ADD COLUMN `bank_account_number` VARCHAR(64) DEFAULT NULL AFTER `bank_account_holder`,
  ADD COLUMN `bank_ifsc` VARCHAR(20) DEFAULT NULL AFTER `bank_account_number`,
  ADD COLUMN `bank_name` VARCHAR(150) DEFAULT NULL AFTER `bank_ifsc`,
  ADD COLUMN `bank_branch` VARCHAR(150) DEFAULT NULL AFTER `bank_name`;

-- Customers: billing/shipping state codes & same-as-billing flag
ALTER TABLE `customers`
  ADD COLUMN `billing_state_code` VARCHAR(10) DEFAULT NULL AFTER `state`,
  ADD COLUMN `shipping_state` VARCHAR(100) DEFAULT NULL AFTER `shipping_address`,
  ADD COLUMN `shipping_state_code` VARCHAR(10) DEFAULT NULL AFTER `shipping_state`,
  ADD COLUMN `same_as_billing` TINYINT(1) NOT NULL DEFAULT 1 AFTER `shipping_state_code`;

-- Invoices: individual tax/dispatch header fields, consignee fields & structured bank snapshot
ALTER TABLE `invoices`
  ADD COLUMN `supply_date` VARCHAR(20) DEFAULT NULL AFTER `due_date`,
  ADD COLUMN `reverse_charge` VARCHAR(10) NOT NULL DEFAULT 'No' AFTER `supply_date`,
  ADD COLUMN `seller_state` VARCHAR(100) DEFAULT NULL AFTER `reverse_charge`,
  ADD COLUMN `seller_state_code` VARCHAR(10) DEFAULT NULL AFTER `seller_state`,
  ADD COLUMN `place_of_supply_code` VARCHAR(10) DEFAULT NULL AFTER `place_of_supply`,
  ADD COLUMN `challan_no` VARCHAR(100) DEFAULT NULL AFTER `place_of_supply_code`,
  ADD COLUMN `vehicle_no` VARCHAR(64) DEFAULT NULL AFTER `challan_no`,
  ADD COLUMN `consignee_name` VARCHAR(255) DEFAULT NULL AFTER `shipping_address`,
  ADD COLUMN `consignee_gstin` VARCHAR(32) DEFAULT NULL AFTER `consignee_name`,
  ADD COLUMN `consignee_state` VARCHAR(100) DEFAULT NULL AFTER `consignee_gstin`,
  ADD COLUMN `consignee_state_code` VARCHAR(10) DEFAULT NULL AFTER `consignee_state`,
  ADD COLUMN `billing_state` VARCHAR(100) DEFAULT NULL AFTER `billing_address`,
  ADD COLUMN `billing_state_code` VARCHAR(10) DEFAULT NULL AFTER `billing_state`,
  ADD COLUMN `same_as_billing` TINYINT(1) NOT NULL DEFAULT 1 AFTER `consignee_state_code`,
  ADD COLUMN `bank_account_holder` VARCHAR(255) DEFAULT NULL AFTER `terms_conditions`,
  ADD COLUMN `bank_account_number` VARCHAR(64) DEFAULT NULL AFTER `bank_account_holder`,
  ADD COLUMN `bank_ifsc` VARCHAR(20) DEFAULT NULL AFTER `bank_account_number`,
  ADD COLUMN `bank_name` VARCHAR(150) DEFAULT NULL AFTER `bank_ifsc`,
  ADD COLUMN `bank_branch` VARCHAR(150) DEFAULT NULL AFTER `bank_name`,
  ADD COLUMN `extra_details` TEXT DEFAULT NULL AFTER `bank_branch`;
