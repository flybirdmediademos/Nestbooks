<?php
/**
 * API Entrypoint
 * Fly Bird Media - Nest Books
 */

header('Content-Type: application/json');
require_once dirname(__DIR__) . '/includes/config.php';

echo json_encode([
    'status' => 'ok',
    'app' => 'Nest Books',
    'environment' => APP_ENV,
    'timestamp' => time()
]);
