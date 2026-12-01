<?php
/**
 * Runtime Environment & Config Loader
 * Reads non-committed secrets and environment variables from root .env
 */

if (!function_exists('loadEnvFile')) {
    function loadEnvFile(string $path): void {
        if (!is_file($path) || !is_readable($path)) {
            return;
        }
        $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        if (!$lines) {
            return;
        }
        foreach ($lines as $line) {
            $trimmed = trim($line);
            if ($trimmed === '' || str_starts_with($trimmed, '#')) {
                continue;
            }
            $pos = strpos($trimmed, '=');
            if ($pos === false) {
                continue;
            }
            $key = trim(substr($trimmed, 0, $pos));
            $val = trim(substr($trimmed, $pos + 1));
            if (strlen($val) >= 2 && (($val[0] === '"' && $val[strlen($val) - 1] === '"') || ($val[0] === "'" && $val[strlen($val) - 1] === "'"))) {
                $val = substr($val, 1, -1);
            }
            if ($key !== '' && getenv($key) === false) {
                putenv("{$key}={$val}");
                $_ENV[$key] = $val;
            }
        }
    }
}

loadEnvFile(dirname(__DIR__) . '/.env');

if (!function_exists('config')) {
    function config(string $key, $default = '') {
        $val = $_ENV[$key] ?? getenv($key);
        return ($val !== false && $val !== null) ? $val : $default;
    }
}

if (!defined('APP_ENV')) {
    define('APP_ENV', (string) config('APP_ENV', 'local'));
}
if (!defined('LIVE_DOMAIN')) {
    $scheme = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https' : 'http';
    $host = $_SERVER['HTTP_HOST'] ?? 'localhost';
    $fallbackDomain = "{$scheme}://{$host}";
    define('LIVE_DOMAIN', rtrim((string) config('LIVE_DOMAIN', $fallbackDomain) ?: $fallbackDomain, '/'));
}
if (!defined('GTM_ID')) {
    define('GTM_ID', (string) config('GTM_ID', ''));
}

// Protect staging/local previews from crawler indexing (per AGENTS.md)
if (PHP_SAPI !== 'cli' && APP_ENV !== 'production' && !headers_sent()) {
    header('X-Robots-Tag: noindex, nofollow');
}
