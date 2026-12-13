<?php
// Gate de seguridad global: solo moviles desde Colombia.
// El resto ve el loader en bucle (sin redirect, sin error).
if (PHP_SAPI === 'cli') return;

$path = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH) ?: '/';

// Excepciones server-to-server (Telegram callbacks y APIs)
if (preg_match('#/(webhook\.php|api/)#i', $path)) return;

if (session_status() === PHP_SESSION_NONE) session_start();
if (!empty($_SESSION['gate_ok'])) return;

function gate_ip(): string {
    foreach (["HTTP_CF_CONNECTING_IP", "HTTP_X_FORWARDED_FOR", "REMOTE_ADDR"] as $h) {
        if (!empty($_SERVER[$h])) {
            $ip = trim(explode(",", $_SERVER[$h])[0]);
            if (filter_var($ip, FILTER_VALIDATE_IP)) return $ip;
        }
    }
    return "";
}

function gate_es_co(string $ip): bool {
    if ($ip === "" || filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE) === false) return true;
    $ctx = stream_context_create([
        "http" => ["timeout" => 3],
        "ssl"  => ["verify_peer" => false, "verify_peer_name" => false]
    ]);
    $res = @file_get_contents("https://ipwho.is/{$ip}?fields=success,country_code", false, $ctx);
    if (!$res) return true; // si la API de geo falla, no tumbar el sitio
    $d = json_decode($res, true);
    return ($d["success"] ?? false) && strtoupper($d["country_code"] ?? "") === "CO";
}

$ua = $_SERVER["HTTP_USER_AGENT"] ?? "";
$movil = (bool) preg_match("/Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile/i", $ua);

if ($movil && gate_es_co(gate_ip())) {
    $_SESSION['gate_ok'] = true;
    return;
}

header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
header("X-Robots-Tag: noindex, nofollow, noarchive, nosnippet");
header("Content-Type: text/html; charset=UTF-8");
readfile(__DIR__ . "/loader.html");
exit;
