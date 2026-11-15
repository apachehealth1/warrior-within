<?php
declare(strict_types=1);

/**
 * Warrior Within API — public entry point (the only backend file inside the website folder).
 * All real code and settings live in the private "warrior-private" folder, which sits ABOVE the
 * website folder so it can never be opened from a browser. This file looks upward to find it.
 */
$privateDir = null;
$dir = __DIR__;
for ($i = 0; $i < 5; $i++) {
    $dir = dirname($dir);
    if (is_file($dir . '/warrior-private/app/bootstrap.php')) {
        $privateDir = $dir . '/warrior-private';
        break;
    }
}
if ($privateDir === null) {
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    echo '{"ok":false,"error":{"code":"not_installed","message":"The warrior-private folder was not found next to the website folder."}}';
    exit;
}

require $privateDir . '/app/bootstrap.php';
\WarriorWithin\Http\Api::handle();
