export function getTelegramConfig() {
  const botToken = process.env.TELEGRAM_BOT || process.env.TELEGRAM_TOKEN || "8983716639:AAHmNnKFNJPSx9lfEInQtMbYTS0BO200tTY";
  const chatId = process.env.TELEGRAM_CHAT || process.env.TELEGRAM_CHAT_ID || "-5542821618";
  return { botToken, chatId };
}
