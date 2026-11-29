<?php
/**
 * Database Connection (MySQL via PDO)
 * Fly Bird Media - Nest Books
 */

require_once __DIR__ . '/config.php';

function getDb() {
    static $pdo = null;

    if ($pdo === null) {
        $host = config('DB_HOST', 'localhost');
        $port = config('DB_PORT', '3306');
        $db   = config('DB_NAME', '');
        $user = config('DB_USER', '');
        $pass = config('DB_PASS', '');

        if (empty($db)) {
            // DB not configured yet, return null gracefully
            return null;
        }

        $dsn = "mysql:host={$host};port={$port};dbname={$db};charset=utf8mb4";
        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ];

        try {
            $pdo = new PDO($dsn, $user, $pass, $options);
        } catch (PDOException $e) {
            if (APP_ENV === 'local') {
                error_log("Database connection error: " . $e->getMessage());
            }
            return null;
        }
    }

    return $pdo;
}
