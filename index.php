<?php
$pageTitle = 'Nest Books | Smart GST Billing, Inventory & Accounting Software';
$pageDescription = 'Manage your invoices, GST filings, inventory, payments, and accounts easily with Nest Books. Built for Indian businesses.';
$isCustomSchema = false; // Uses the default LocalBusiness schema from header.php

require_once __DIR__ . '/includes/header.php';
?>

<div class="container">
  <section class="hero">
    <h1>All-in-One GST Billing & Accounting Software for Growing Businesses</h1>
    <p>Create professional GST invoices, track stock in real-time, generate E-Way bills, and view real-time profit & loss statements with Nest Books.</p>
    <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
      <a href="/public/" class="btn btn-primary" style="background:#f5c518;color:#171022;font-weight:700;">Open Web Dashboard</a>
      <a href="tel:+919876543210" data-track-location="hero_call" class="btn btn-outline">Schedule Demo</a>
      <a href="https://wa.me/919876543210" data-track-location="hero_whatsapp" class="btn btn-primary" target="_blank" rel="noopener">Chat on WhatsApp</a>
    </div>
  </section>

  <section id="features" style="padding: 2rem 0;">
    <h2 style="text-align: center; margin-bottom: 2rem;">Core Capabilities</h2>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem;">
      <div style="background: #fff; padding: 1.5rem; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h3>GST Invoicing</h3>
        <p style="color: #64748b;">Generate compliant B2B and B2C tax invoices, credit notes, and debit notes in seconds.</p>
      </div>
      <div style="background: #fff; padding: 1.5rem; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h3>Real-time Inventory</h3>
        <p style="color: #64748b;">Keep track of stock levels, low-stock alerts, batch numbers, and reorder levels automatically.</p>
      </div>
      <div style="background: #fff; padding: 1.5rem; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h3>Ledger & Financial Reports</h3>
        <p style="color: #64748b;">Automatic double-entry bookkeeping, party ledgers, balance sheet, and trial balance reports.</p>
      </div>
    </div>
  </section>
</div>

<?php
require_once __DIR__ . '/includes/footer.php';
?>
