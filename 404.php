<?php
http_response_code(404);

$pageTitle = 'Page Not Found (404) | Nest Books';
$pageDescription = 'The page you are looking for does not exist or has been moved.';

require_once __DIR__ . '/includes/header.php';
?>

<div class="container text-center" style="padding: 4rem 1rem;">
  <h1 style="font-size: 3.5rem; color: #ef4444; margin-bottom: 1rem;">404</h1>
  <h2 style="margin-bottom: 1rem;">Page Not Found</h2>
  <p style="color: #64748b; max-width: 500px; margin: 0 auto 2rem auto;">
    Sorry, the page you requested could not be found. It may have been moved, renamed, or deleted.
  </p>
  <a href="/" class="btn btn-outline">Return to Homepage</a>
</div>

<?php
require_once __DIR__ . '/includes/footer.php';
?>
