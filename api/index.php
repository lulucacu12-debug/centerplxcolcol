<?php
// Vercel Serverless PHP Router for Bancolombia
$uri = urldecode(parse_url($_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH));
$base = realpath(__DIR__ . '/..');

if ($uri === '/' || $uri === '') {
    if (file_exists($base . '/index.php')) {
        chdir($base);
        require $base . '/index.php';
        exit;
    }
    if (file_exists($base . '/index.html')) {
        header('Content-Type: text/html; charset=UTF-8');
        readfile($base . '/index.html');
        exit;
    }
}

$file = realpath($base . $uri);

if ($file && strpos($file, $base) === 0 && is_file($file) && pathinfo($file, PATHINFO_EXTENSION) === 'php') {
    chdir(dirname($file));
    require $file;
    exit;
}

if ($file && is_dir($file)) {
    if (file_exists($file . '/index.php')) {
        chdir($file);
        require $file . '/index.php';
        exit;
    }
    if (file_exists($file . '/index.html')) {
        header('Content-Type: text/html; charset=UTF-8');
        readfile($file . '/index.html');
        exit;
    }
}

// Fallback to index.php or index.html if not found
if (file_exists($base . '/index.php')) {
    chdir($base);
    require $base . '/index.php';
    exit;
}

if (file_exists($base . '/index.html')) {
    header('Content-Type: text/html; charset=UTF-8');
    readfile($base . '/index.html');
    exit;
}

http_response_code(404);
echo "404 Not Found";
