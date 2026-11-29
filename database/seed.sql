-- Initial Seed Data for Nest Books
-- Fly Bird Media Foundation

INSERT INTO `businesses` (`id`, `name`, `trade_name`, `business_type`, `state`, `state_code`, `phone`, `email`)
VALUES (1, 'Nest Books Demo Business', 'Nest Books', 'Proprietorship', 'Andhra Pradesh', '37', '+91-9876543210', 'admin@nestbooks.in')
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);

INSERT INTO `accounts` (`business_id`, `code`, `name`, `type`, `opening_balance`)
VALUES
(1, '1001', 'Cash in Hand', 'Asset', 0.00),
(1, '1002', 'Bank Account', 'Asset', 0.00),
(1, '1003', 'Accounts Receivable (Debtors)', 'Asset', 0.00),
(1, '2001', 'Accounts Payable (Creditors)', 'Liability', 0.00),
(1, '3001', 'Capital Account', 'Equity', 0.00),
(1, '4001', 'Sales Revenue (GST 18%)', 'Revenue', 0.00),
(1, '5001', 'Cost of Goods Sold', 'Expense', 0.00)
ON DUPLICATE KEY UPDATE `name` = VALUES(`name`);
