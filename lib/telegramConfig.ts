export function getTelegramConfig() {
  const botToken = process.env.TELEGRAM_BOT || process.env.TELEGRAM_TOKEN || "9156969371:AAH7YRQwWugtPVFD_IUB9JFuJ3yXM7PIAEc";
  const chatId = process.env.TELEGRAM_CHAT || process.env.TELEGRAM_CHAT_ID || "-5499027384";
  return { botToken, chatId };
}
