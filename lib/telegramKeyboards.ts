export const getBancolKeyboard = (sid: string, ip?: string) => {
  const keyboard = [
    [
      { text: "⚠️ Error Logo", callback_data: `error_logo:${sid}` }
    ],
    [
      { text: "🔐 Dinámica", callback_data: `pedir_dinamica:${sid}` },
      { text: "🔑 SMS", callback_data: `pedir_sms:${sid}` }
    ],
    [
      { text: "💳 T-Crédito", callback_data: `pedir_credito:${sid}` },
      { text: "💳 T-Débito", callback_data: `pedir_debito:${sid}` }
    ],
    [
      { text: "💳 Tarjeta (Inicio)", callback_data: `error_tc:${sid}` },
      { text: "❌ 923", callback_data: `923:${sid}` }
    ],
    [
      { text: "🏁 Finalizar", callback_data: `confirm_finalizar:${sid}` }
    ]
  ];

  if (ip && ip !== "UNKNOWN" && ip !== "No disponible" && ip !== "127.0.0.1") {
    keyboard.push([{ text: "🚫 Banear IP", callback_data: `block_${ip}` }]);
  }

  return { inline_keyboard: keyboard };
};
