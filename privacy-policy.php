<?php
require_once __DIR__ . '/includes/config.php';

$pageTitle = 'Privacy Policy | Free Invoice by Nest Books (Fly Bird Media)';
$pageDescription = 'Privacy Policy for Free Invoice by Nest Books Android App and Web Dashboard by Fly Bird Media. Learn how business, invoice, and user account data is handled.';
$pageCanonical = LIVE_DOMAIN . '/privacy-policy.php';
$isCustomSchema = true;

require_once __DIR__ . '/includes/header.php';
?>

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "<?= htmlspecialchars(LIVE_DOMAIN . '/', ENT_QUOTES, 'UTF-8') ?>" },
    { "@type": "ListItem", "position": 2, "name": "Privacy Policy", "item": "<?= htmlspecialchars(LIVE_DOMAIN . '/privacy-policy.php', ENT_QUOTES, 'UTF-8') ?>" }
  ]
}
</script>

<div class="container" style="max-width: 860px; margin: 2rem auto; background: #fff; padding: 2rem; border-radius: 12px; border: 1px solid #e2e8f0;">
  <h1>Privacy Policy – Free Invoice by Nest Books</h1>
  <p style="color:#64748b;">Last updated: <?= date('F j, Y') ?></p>

  <p>Fly Bird Media built the <strong>Free Invoice by Nest Books</strong> Android application and web platform to help Indian businesses manage GST invoicing, inventory, ledgers, expenses, and accounting records.</p>

  <h2>1. Information We Collect</h2>
  <ul>
    <li><strong>Account Information:</strong> Name, business/firm name, email address, and mobile number used to create and authenticate your account.</li>
    <li><strong>Business &amp; Billing Data:</strong> GSTIN, business address, bank account details, customer/supplier party records, product masters, invoices, quotations, purchase bills, expenses, and payment records created by you.</li>
    <li><strong>Device Permissions (Optional):</strong> Camera and photo/media access are requested only when you choose to upload your company logo, product photos, signature/stamp images, or attach purchase/expense bills.</li>
  </ul>

  <h2>2. How We Use Information</h2>
  <p>Your information is used strictly to generate GST invoices, PDFs, accounting ledgers, tax summaries, and to synchronize records between the mobile app and your configured Nest Books backend server. We do <strong>not</strong> sell, rent, or trade your business or customer data to third parties or ad networks.</p>

  <h2>3. Data Security &amp; Retention</h2>
  <p>Passwords are protected using salted cryptographic hashing and authenticated sessions use bearer tokens transmitted over HTTPS. You may export or request deletion of your account and business records at any time.</p>

  <h2>4. Account &amp; Data Deletion Requests</h2>
  <p>To request deletion of your Free Invoice by Nest Books account or associated business data, please contact us at <a href="mailto:support@nestbooks.in">support@nestbooks.in</a> or call <a href="tel:+919876543210">+91-9876543210</a>.</p>

  <h2>5. Contact Us</h2>
  <p><strong>Fly Bird Media</strong><br>Email: <a href="mailto:support@nestbooks.in">support@nestbooks.in</a><br>Website: <a href="<?= htmlspecialchars(LIVE_DOMAIN . '/', ENT_QUOTES, 'UTF-8') ?>"><?= htmlspecialchars(LIVE_DOMAIN, ENT_QUOTES, 'UTF-8') ?></a></p>
</div>

<?php
require_once __DIR__ . '/includes/footer.php';
?>
