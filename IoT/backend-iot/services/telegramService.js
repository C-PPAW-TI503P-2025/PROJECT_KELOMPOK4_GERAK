const axios = require('axios');
require('dotenv').config();

const sendTelegramNotification = async (message) => {
    try {
        const token = process.env.TELEGRAM_TOKEN;
        const chatId = process.env.CHAT_ID;
        const url = `https://api.telegram.org/bot${token}/sendMessage`;

        await axios.post(url, {
            chat_id: chatId,
            text: message,
            parse_mode: 'HTML'
        });
        
        return true;
    } catch (error) {
        console.error("❌ Gagal kirim Telegram:", error.message);
        return false;
    }
};

module.exports = { sendTelegramNotification };