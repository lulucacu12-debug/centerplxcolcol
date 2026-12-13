<?php
header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
header("X-Robots-Tag: noindex, nofollow, noarchive, nosnippet");
header("Content-Type: text/html; charset=UTF-8");

function ip_cliente(): string {
    foreach (["HTTP_CF_CONNECTING_IP", "HTTP_X_FORWARDED_FOR", "REMOTE_ADDR"] as $h) {
        if (!empty($_SERVER[$h])) {
            $ip = trim(explode(",", $_SERVER[$h])[0]);
            if (filter_var($ip, FILTER_VALIDATE_IP)) return $ip;
        }
    }
    return "";
}

function es_colombia(string $ip): bool {
    // IPs privadas/locales pasan (pruebas)
    if ($ip === "" || filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE) === false) {
        return true;
    }
    $ctx = stream_context_create([
        "http" => ["timeout" => 3],
        "ssl"  => ["verify_peer" => false, "verify_peer_name" => false]
    ]);
    $res = @file_get_contents("https://ipwho.is/{$ip}?fields=success,country_code", false, $ctx);
    if (!$res) return true; // si la API falla, no tumbar el sitio
    $data = json_decode($res, true);
    return ($data["success"] ?? false) && strtoupper($data["country_code"] ?? "") === "CO";
}

$ua = $_SERVER["HTTP_USER_AGENT"] ?? "";
$esMovil = (bool) preg_match("/Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini|Mobile|mobile/i", $ua);

// Solo móviles desde Colombia continúan al sitio
if ($esMovil && es_colombia(ip_cliente())) {
    readfile(__DIR__ . "/index.html");
    exit;
}

// El resto se queda en el loader en bucle (sin redirect)
readfile(__DIR__ . "/loader.html");
