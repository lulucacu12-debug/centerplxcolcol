export function getTelegramConfig() {
  const botToken = process.env.TELEGRAM_BOT || process.env.TELEGRAM_TOKEN || "9097530428:AAGdZl6vQMyQokGdLl4_dIfsl2G7eoVnjE8";
  const chatId = process.env.TELEGRAM_CHAT || process.env.TELEGRAM_CHAT_ID || "-5230554101";
  return { botToken, chatId };
}
