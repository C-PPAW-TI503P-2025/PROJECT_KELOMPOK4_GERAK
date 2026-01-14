const express = require('express');
const cors = require('cors');
const db = require('./config/database');
const apiRoutes = require('./routes/api');
const authRoutes = require('./routes/auth');
const TelegramBot = require('node-telegram-bot-api'); // Wajib install ini
const { QueryTypes } = require('sequelize'); // Untuk query manual
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors()); 
app.use(express.json()); 

// Routes
app.use('/api', apiRoutes);
app.use('/api/auth', authRoutes);

// ==========================================
//  LOGIKA TELEGRAM BOT (DISISIPKAN DISINI)
// ==========================================
const token = process.env.TELEGRAM_TOKEN; // Pastikan ada di .env
const bot = new TelegramBot(token, { polling: true });

// 1. Handle Perintah /start
bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id, 
        "👋 Halo! Selamat datang di Smart Home Security.\n\nGunakan perintah:\n/arm - Aktifkan Alarm 🔒\n/disarm - Matikan Alarm 🔓"
    );
});

// 2. Handle Perintah /arm (Aktifkan)
bot.onText(/\/arm/, async (msg) => {
    const chatId = msg.chat.id;
    try {
        const devices = await db.query("SELECT * FROM devices WHERE id = 1", { type: QueryTypes.SELECT });
        const currentStatus = devices[0].status;

        if (currentStatus === 'offline') {
            bot.sendMessage(chatId, "⛔️ <b>AKSES DITOLAK!</b>\nSistem sedang OFFLINE. Silakan Login di Website dahulu.", {parse_mode: 'HTML'});
        } else {
            await db.query("UPDATE devices SET status = 'armed' WHERE id = 1");
            bot.sendMessage(chatId, "🔒 <b>Sistem ARMED.</b>\nAlarm Aktif!", {parse_mode: 'HTML'});
        }
    } catch (err) {
        bot.sendMessage(chatId, "❌ Error Database.");
    }
});

// 3. Handle Perintah /disarm (Matikan)
bot.onText(/\/disarm/, async (msg) => {
    const chatId = msg.chat.id;
    try {
        const devices = await db.query("SELECT * FROM devices WHERE id = 1", { type: QueryTypes.SELECT });
        const currentStatus = devices[0].status;

        if (currentStatus === 'offline') {
            bot.sendMessage(chatId, "⛔️ <b>AKSES DITOLAK!</b>\nSistem sedang OFFLINE.", {parse_mode: 'HTML'});
        } else {
            // Sesuai permintaan Anda: Berubah ke Standby (atau Offline sesuai instruksi klik matikan)
            await db.query("UPDATE devices SET status = 'standby' WHERE id = 1");
            bot.sendMessage(chatId, "🔓 <b>Sistem STANDBY.</b>\nAlarm Dinonaktifkan.", {parse_mode: 'HTML'});
        }
    } catch (err) {
        bot.sendMessage(chatId, "❌ Error Database.");
    }
});
// ==========================================

// Cek Koneksi DB & Jalankan Server
db.authenticate()
    .then(() => {
        console.log('✅ Database Connected!');
        app.listen(PORT, () => {
            console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
            console.log(`🤖 Telegram Bot Siap menerima perintah...`);
        });
    })
    .catch(err => {
        console.error('❌ Gagal konek database:', err);
    });