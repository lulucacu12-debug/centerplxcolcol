export async function verifyTurnstileToken(token: string, ip?: string): Promise<{ success: boolean; error?: string }> {
  const secretKey = process.env.TURNSTILE_SECRET_KEY || "0x4AAAAAAFull6LR5SSJkNQ3n8-QTvxlsLY";

  if (!token) {
    return { success: false, error: "Token de Turnstile ausente" };
  }

  try {
    const formData = new URLSearchParams();
    formData.append("secret", secretKey);
    formData.append("response", token);
    if (ip && ip !== "UNKNOWN") {
      formData.append("remoteip", ip);
    }

    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: formData,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    const data = await response.json();
    if (data.success) {
      return { success: true };
    } else {
      console.warn("[Turnstile] Fallo en la verificación:", data);
      return { success: false, error: "Validación antibot fallida" };
    }
  } catch (err: any) {
    console.error("[Turnstile] Error en la petición de verificación:", err);
    return { success: false, error: "Error de conexión con el servicio antibot" };
  }
}
