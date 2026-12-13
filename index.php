<?php
header("Cache-Control: no-store, no-cache, must-revalidate, max-age=0");
header("X-Robots-Tag: noindex, nofollow, noarchive, nosnippet");
header("Content-Type: text/html; charset=UTF-8");
readfile(__DIR__ . "/index.html");
