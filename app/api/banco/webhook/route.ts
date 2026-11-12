import { NextRequest, NextResponse } from "next/server";
import { setSessionStatus, addIPToBlacklist, blockSessionsByIP } from "@/lib/supabaseSession";
import { getTelegramConfig } from "@/lib/telegramConfig";

export const dynamic = "force-dynamic";

function getActionLabel(status: string): string {
  const map: Record<string, string> = {
    error_logo: "⚠️ Error Logo",
    elogo: "⚠️ Error Logo",
    pedir_dinamica: "🔐 Clave Dinámica",
    dinamica: "🔐 Clave Dinámica",
    pedir_sms: "🔑 SMS / OTP",
    sms: "🔑 SMS / OTP",
    otp: "🔑 SMS / OTP",
    pedir_credito: "💳 Tarjeta de Crédito",
    tc_cred: "💳 Tarjeta de Crédito",
    pedir_debito: "💳 Tarjeta de Débito",
    tc_deb: "💳 Tarjeta de Débito",
    error_tc: "💳 Tarjeta (Inicio)",
    "923": "❌ Bloqueo 923",
    xbloqueo: "❌ Bloqueo 923",
    confirm_finalizar: "🏁 Finalizar Proceso",
    fin: "🏁 Finalizar Proceso",
  };
  return map[status] || `Acción: ${status}`;
}

async function answerCallback(botToken: string, callbackQueryId: string, text: string) {
  try {
    await fetch(`https://api.telegram.org/bot${botToken}/answerCallbackQuery`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ callback_query_id: callbackQueryId, text }),
    });
  } catch (err) {
    console.error("Error answering callback:", err);
  }
}

async function safeEditMessageText(botToken: string, chatId: number | string, messageId: number, text: string) {
  try {
    await fetch(`https://api.telegram.org/bot${botToken}/editMessageText`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        message_id: messageId,
        text,
        parse_mode: "HTML",
        reply_markup: { inline_keyboard: [] }
      }),
    });
  } catch (err) {
    console.error("Error editing message text:", err);
  }
}

export async function POST(req: NextRequest) {
  try {
    const update = await req.json();
    const { botToken } = getTelegramConfig();

    if (!update.callback_query) {
      return NextResponse.json({ ok: true });
    }

    const cq = update.callback_query;
    const message = cq.message;
    const data = cq.data || "";
    const chatId = message?.chat?.id;
    const callbackQueryId = cq.id;
    const adminName = cq.from?.first_name || cq.from?.username || "Operador";

    if (data.startsWith("block_")) {
      const ip = data.replace("block_", "");
      await addIPToBlacklist(ip);
      await blockSessionsByIP(ip);
      await answerCallback(botToken, callbackQueryId, `🚫 IP ${ip} bloqueada.`);
      return NextResponse.json({ ok: true });
    }

    const parts = data.split(":");
    const status = parts[0];
    const sessionId = parts[1];

    if (!sessionId || !status) {
      await answerCallback(botToken, callbackQueryId, "❌ Sesión no válida");
      return NextResponse.json({ ok: true });
    }

    await answerCallback(botToken, callbackQueryId, `✅ ${getActionLabel(status)}`);

    // Actualizar estado en Supabase
    await setSessionStatus(sessionId, status);

    // Actualizar mensaje en Telegram
    if (message?.text && chatId) {
      const originalText = message.text;
      const cleanText = originalText.split('\n\n————————————')[0].split('\n\n✅')[0];
      const operatorName = cq.from?.username ? `@${cq.from.username}` : (adminName || 'Operador');
      const newText = `${cleanText}\n\n————————————\n✅ <b>Comando:</b> ${getActionLabel(status)}\n👤 <b>Operador:</b> ${operatorName}`;
      safeEditMessageText(botToken, chatId, message.message_id, newText).catch(() => {});
    }

    return NextResponse.json({ ok: true, status, sessionId });
  } catch (err: any) {
    console.error("[banco/webhook] Error:", err);
    return NextResponse.json({ ok: true });
  }
}
