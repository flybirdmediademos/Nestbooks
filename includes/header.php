<?php
/**
 * Shared Header Layout with SEO Foundation & Tracking
 * Fly Bird Media - Nest Books
 */

require_once __DIR__ . '/config.php';

// Fallbacks for page metadata
$pageTitle = isset($pageTitle) ? htmlspecialchars($pageTitle, ENT_QUOTES, 'UTF-8') : 'Nest Books | Smart GST Billing & Accounting Software';
$pageDescription = isset($pageDescription) ? htmlspecialchars($pageDescription, ENT_QUOTES, 'UTF-8') : 'Nest Books - Simple and powerful Indian GST billing, inventory management, ledgers, and reporting software for modern businesses.';

// Canonical URL (Always pointing to LIVE_DOMAIN)
$requestPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
$canonicalUrl = isset($pageCanonical) ? $pageCanonical : LIVE_DOMAIN . ($requestPath === '/index.php' ? '/' : $requestPath);

// OG & Twitter Meta
$ogImage = isset($ogImage) ? $ogImage : LIVE_DOMAIN . '/assets/images/og-image.webp';
$ogType = isset($ogType) ? $ogType : 'website';

// Determine if tracking should load (Production ONLY and GTM_ID exists)
$shouldTrack = (APP_ENV === 'production' && !empty(GTM_ID));
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $pageTitle ?></title>
  <meta name="description" content="<?= $pageDescription ?>">
  <link rel="canonical" href="<?= htmlspecialchars($canonicalUrl, ENT_QUOTES, 'UTF-8') ?>">

  <!-- Search Engine Crawling Control (STEP 5: Never index staging/localhost) -->
  <?php if (APP_ENV !== 'production'): ?>
    <meta name="robots" content="noindex, nofollow">
  <?php else: ?>
    <meta name="robots" content="index, follow">
  <?php endif; ?>

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="<?= htmlspecialchars($ogType, ENT_QUOTES, 'UTF-8') ?>">
  <meta property="og:url" content="<?= htmlspecialchars($canonicalUrl, ENT_QUOTES, 'UTF-8') ?>">
  <meta property="og:title" content="<?= $pageTitle ?>">
  <meta property="og:description" content="<?= $pageDescription ?>">
  <meta property="og:image" content="<?= htmlspecialchars($ogImage, ENT_QUOTES, 'UTF-8') ?>">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="<?= $pageTitle ?>">
  <meta name="twitter:description" content="<?= $pageDescription ?>">
  <meta name="twitter:image" content="<?= htmlspecialchars($ogImage, ENT_QUOTES, 'UTF-8') ?>">

  <!-- Stylesheets -->
  <link rel="stylesheet" href="/assets/css/main.css">

  <!-- Google Tag Manager (Production ONLY) -->
  <?php if ($shouldTrack): ?>
  <script>
    (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
    new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
    j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
    'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
    })(window,document,'script','dataLayer','<?= htmlspecialchars(GTM_ID, ENT_QUOTES, 'UTF-8') ?>');
  </script>
  <?php endif; ?>

  <!-- JSON-LD Structured Data (STEP 4) -->
  <?php if (empty($isCustomSchema)): ?>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Nest Books",
    "image": "<?= LIVE_DOMAIN ?>/assets/images/logo.webp",
    "url": "<?= LIVE_DOMAIN ?>",
    "telephone": "+91-XXXXXXXXXX",
    "priceRange": "₹₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Placeholder Business Address",
      "addressLocality": "Hyderabad / Nellore",
      "addressRegion": "AP/Telangana",
      "postalCode": "500001",
      "addressCountry": "IN"
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:00",
        "closes": "18:00"
      }
    ],
    "sameAs": [
      "https://facebook.com/placeholder",
      "https://instagram.com/placeholder"
    ]
  }
  </script>
  <?php endif; ?>

  <?php if (!empty($breadcrumbs) && is_array($breadcrumbs)): ?>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      <?php foreach ($breadcrumbs as $idx => $crumb): ?>
      {
        "@type": "ListItem",
        "position": <?= $idx + 1 ?>,
        "name": "<?= addslashes($crumb['name']) ?>",
        "item": "<?= addslashes($crumb['url']) ?>"
      }<?= $idx < count($breadcrumbs) - 1 ? ',' : '' ?>
      <?php endforeach; ?>
    ]
  }
  </script>
  <?php endif; ?>

  <?php if (!empty($faqItems) && is_array($faqItems)): ?>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      <?php foreach ($faqItems as $fIdx => $faq): ?>
      {
        "@type": "Question",
        "name": "<?= addslashes($faq['q']) ?>",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "<?= addslashes($faq['a']) ?>"
        }
      }<?= $fIdx < count($faqItems) - 1 ? ',' : '' ?>
      <?php endforeach; ?>
    ]
  }
  </script>
  <?php endif; ?>

  <?php if (!empty($productData) && is_array($productData)): ?>
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "<?= addslashes($productData['name']) ?>",
    "image": "<?= addslashes($productData['image']) ?>",
    "description": "<?= addslashes($productData['description']) ?>",
    "sku": "<?= addslashes($productData['sku'] ?? 'NB-001') ?>",
    "offers": {
      "@type": "Offer",
      "url": "<?= htmlspecialchars($canonicalUrl, ENT_QUOTES, 'UTF-8') ?>",
      "priceCurrency": "INR",
      "price": "<?= addslashes($productData['price']) ?>",
      "availability": "https://schema.org/InStock"
    }
  }
  </script>
  <?php endif; ?>
</head>
<body>
  <!-- Google Tag Manager (noscript for body) -->
  <?php if ($shouldTrack): ?>
  <noscript>
    <iframe src="https://www.googletagmanager.com/ns.html?id=<?= htmlspecialchars(GTM_ID, ENT_QUOTES, 'UTF-8') ?>"
            height="0" width="0" style="display:none;visibility:hidden"></iframe>
  </noscript>
  <?php endif; ?>

  <header class="site-header">
    <div class="container header-inner">
      <a href="/" class="site-logo">
        <strong>Nest Books</strong>
      </a>
      <nav class="site-nav">
        <a href="/">Home</a>
        <a href="/#features">Features</a>
        <a href="/#pricing">Pricing</a>
        <a href="tel:+919876543210" data-track-location="header_call" class="btn btn-outline">Call Us</a>
        <a href="https://wa.me/919876543210" data-track-location="header_whatsapp" target="_blank" rel="noopener" class="btn btn-primary">WhatsApp</a>
      </nav>
    </div>
  </header>
  <main class="site-main">
