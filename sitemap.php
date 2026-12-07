<?php
/**
 * Dynamic XML Sitemap
 * Fly Bird Media - Nest Books
 */

require_once __DIR__ . '/includes/config.php';
require_once __DIR__ . '/includes/db.php';

header('Content-Type: application/xml; charset=utf-8');

$liveDomain = LIVE_DOMAIN;
$today = date('Y-m-d');

// Core static pages
$pages = [
    [
        'loc' => $liveDomain . '/',
        'lastmod' => $today,
        'changefreq' => 'weekly',
        'priority' => '1.0'
    ],
    [
        'loc' => $liveDomain . '/privacy-policy.php',
        'lastmod' => $today,
        'changefreq' => 'monthly',
        'priority' => '0.5'
    ]
];

// If database is connected, dynamically load active categories / products
$db = getDb();
if ($db) {
    try {
        // Example dynamic products or items if table exists
        $stmt = $db->query("SHOW TABLES LIKE 'items'");
        if ($stmt->rowCount() > 0) {
            $items = $db->query("SELECT id, updated_at FROM items ORDER BY id DESC LIMIT 500")->fetchAll();
            foreach ($items as $item) {
                $pages[] = [
                    'loc' => $liveDomain . '/product?id=' . $item['id'],
                    'lastmod' => !empty($item['updated_at']) ? date('Y-m-d', strtotime($item['updated_at'])) : $today,
                    'changefreq' => 'weekly',
                    'priority' => '0.8'
                ];
            }
        }
    } catch (Exception $e) {
        // Fallback to static pages without breaking sitemap
    }
}

echo '<?xml version="1.0" encoding="UTF-8"?>' . PHP_EOL;
?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<?php foreach ($pages as $p): ?>
  <url>
    <loc><?= htmlspecialchars($p['loc'], ENT_QUOTES, 'UTF-8') ?></loc>
    <lastmod><?= htmlspecialchars($p['lastmod'], ENT_QUOTES, 'UTF-8') ?></lastmod>
    <changefreq><?= htmlspecialchars($p['changefreq'], ENT_QUOTES, 'UTF-8') ?></changefreq>
    <priority><?= htmlspecialchars($p['priority'], ENT_QUOTES, 'UTF-8') ?></priority>
  </url>
<?php endforeach; ?>
</urlset>
