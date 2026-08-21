export const handler = async () => {
  const isTelegramConfigured = !!(
    process.env.TELEGRAM_BOT_TOKEN?.trim() &&
    process.env.TELEGRAM_CHAT_ID?.trim()
  );

  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
    },
    body: JSON.stringify({
      status: 'ok',
      service: 'AP Schemes Portal - Netlify Serverless API',
      timestamp: new Date().toISOString(),
      telegramIntegration: {
        configured: isTelegramConfigured,
        hasBotToken: !!process.env.TELEGRAM_BOT_TOKEN?.trim(),
        hasChatId: !!process.env.TELEGRAM_CHAT_ID?.trim(),
      },
    }),
  };
};
