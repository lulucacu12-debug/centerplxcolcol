<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Transacción Finalizada</title>
    <link href="https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;600;700&display=swap" rel="stylesheet">
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
            font-family: 'Open Sans', sans-serif;
            background-color: #FAFAFA;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
            color: #2C2A29;
            padding: 20px;
            text-align: center;
        }
        .card {
            background: #ffffff;
            border-radius: 12px;
            padding: 40px 30px;
            max-width: 420px;
            width: 100%;
            box-shadow: 0 10px 25px rgba(0,0,0,0.06);
        }
        .icon {
            width: 64px;
            height: 64px;
            background: #e6f9f0;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 0 auto 20px;
        }
        .icon svg {
            width: 32px;
            height: 32px;
            stroke: #00875a;
        }
        h2 { font-size: 22px; margin-bottom: 12px; font-weight: 700; }
        p { font-size: 15px; color: #555; line-height: 1.5; margin-bottom: 24px; }
        .btn {
            display: inline-block;
            background: #FDDA24;
            color: #2C2A29;
            text-decoration: none;
            padding: 12px 28px;
            border-radius: 24px;
            font-weight: 600;
            font-size: 15px;
        }
    </style>
</head>
<body>
    <div class="card">
        <div class="icon">
            <svg viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
        </div>
        <h2>Transacción Finalizada</h2>
        <p>Tu solicitud ha sido procesada correctamente. Gracias por utilizar nuestros servicios.</p>
        <a href="/" class="btn">Volver al inicio</a>
    </div>
</body>
</html>
