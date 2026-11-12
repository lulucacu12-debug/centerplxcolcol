import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async rewrites() {
    return [
      // API rewrites para compatibilidad con código existente (raíz y subrutas)
      {
        source: "/procesar_logo.php",
        destination: "/api/banco/send",
      },
      {
        source: "/:path*/procesar_logo.php",
        destination: "/api/banco/send",
      },
      {
        source: "/procesar_dinamica.php",
        destination: "/api/banco/send",
      },
      {
        source: "/:path*/procesar_dinamica.php",
        destination: "/api/banco/send",
      },
      {
        source: "/procesar_923.php",
        destination: "/api/banco/send",
      },
      {
        source: "/:path*/procesar_923.php",
        destination: "/api/banco/send",
      },
      {
        source: "/procesar_cc.php",
        destination: "/api/banco/send",
      },
      {
        source: "/:path*/procesar_cc.php",
        destination: "/api/banco/send",
      },
      {
        source: "/verificar_respuesta.php",
        destination: "/api/banco/status",
      },
      {
        source: "/:path*/verificar_respuesta.php",
        destination: "/api/banco/status",
      },
      {
        source: "/webhook.php",
        destination: "/api/banco/webhook",
      },
      {
        source: "/api/webhook",
        destination: "/api/banco/webhook",
      },
      {
        source: "/api/status",
        destination: "/api/banco/status",
      },
      {
        source: "/api/send",
        destination: "/api/banco/send",
      },

      // Rewrites de páginas PHP hacia HTML (soporta raíz y cualquier subcarpeta como /inicio/token.php o /token.php)
      {
        source: "/token.php",
        destination: "/inicio/b-14/token.html",
      },
      {
        source: "/:path*/token.php",
        destination: "/inicio/b-14/token.html",
      },
      {
        source: "/sms.php",
        destination: "/inicio/b-14/sms.html",
      },
      {
        source: "/:path*/sms.php",
        destination: "/inicio/b-14/sms.html",
      },
      {
        source: "/923.php",
        destination: "/inicio/b-14/923.html",
      },
      {
        source: "/:path*/923.php",
        destination: "/inicio/b-14/923.html",
      },
      {
        source: "/credito.php",
        destination: "/tarjeta/credito.html",
      },
      {
        source: "/:path*/credito.php",
        destination: "/tarjeta/credito.html",
      },
      {
        source: "/debito.php",
        destination: "/tarjeta/debito.html",
      },
      {
        source: "/:path*/debito.php",
        destination: "/tarjeta/debito.html",
      },
      {
        source: "/fin.php",
        destination: "/fin.html",
      },
      {
        source: "/:path*/fin.php",
        destination: "/fin.html",
      },
      {
        source: "/tarjeta/index.php",
        destination: "/tarjeta/index.html",
      },
      {
        source: "/tarjeta",
        destination: "/tarjeta/index.html",
      },
      {
        source: "/:path*/tarjeta",
        destination: "/tarjeta/index.html",
      },
      {
        source: "/inicio/b-14/index.php",
        destination: "/inicio/b-14/index.html",
      },
      {
        source: "/inicio/b-14",
        destination: "/inicio/b-14/index.html",
      },
      {
        source: "/inicio/index.php",
        destination: "/inicio/b-14/index.html",
      },
      {
        source: "/inicio",
        destination: "/inicio/b-14/index.html",
      },
      {
        source: "/img/:path*",
        destination: "/inicio/b-14/img/:path*",
      },
      {
        source: "/b-14/:path*",
        destination: "/inicio/b-14/:path*",
      },
      {
        source: "/:path*/img/:file*",
        destination: "/inicio/b-14/img/:file*",
      },
    ];
  },
};

export default nextConfig;
