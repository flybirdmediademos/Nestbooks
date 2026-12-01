<?php
/**
 * Nest Books PHP + MySQL Unified API Router (Hostinger Shared Hosting)
 */

require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/routes_auth_core.php';
require_once __DIR__ . '/routes_docs.php';
require_once __DIR__ . '/routes_finance_settings.php';

nb_cors_headers();

$method = strtoupper($_SERVER['REQUEST_METHOD'] ?? 'GET');
if ($method === 'OPTIONS') {
    http_response_code(204);
    exit;
}

$rawPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';
$path = '/' . trim($rawPath, '/');
if ($path === '/api/index.php') {
    $path = '/api';
}

parse_str($_SERVER['QUERY_STRING'] ?? '', $qs);

$pdo = getDb();
if (!$pdo) {
    if (in_array($path, ['/api/health', '/api', '/api/'], true)) {
        nb_send(200, [
            'ok' => false,
            'status' => 'db_not_configured',
            'app' => 'Nest Books',
            'environment' => APP_ENV,
            'message' => 'Configure DB_HOST, DB_NAME, DB_USER, DB_PASS in .env to connect MySQL.'
        ]);
    }
    nb_send(503, ['error' => 'MySQL database not configured or unreachable. Check .env credentials.']);
}

try {
    nb_ensure_schema_and_seed($pdo);
    $ctx = nb_resolve_request_context($pdo, $path, $method);

    if (handle_auth_and_core_routes($pdo, $method, $path, $qs, $ctx)) {
        exit;
    }
    if (handle_docs_routes($pdo, $method, $path, $qs, $ctx)) {
        exit;
    }
    if (handle_finance_and_settings_routes($pdo, $method, $path, $qs, $ctx)) {
        exit;
    }

    nb_send(404, ['error' => 'API route not found: ' . $path]);
} catch (Throwable $e) {
    nb_send(500, ['error' => APP_ENV === 'production' ? 'Server error' : $e->getMessage()]);
}
