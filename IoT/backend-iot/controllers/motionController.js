const db = require('../config/database'); // Pastikan ini mengarah ke file db.js yang pakai mysql2/sequelize
const { QueryTypes } = require('sequelize');
const MotionLog = require('../models/MotionLog'); // Model Log kamu
const { sendTelegramNotification } = require('../services/telegramService');

// === 1. DETEKSI GERAKAN (DARI ESP32) ===
exports.detectMotion = async (req, res) => {
    try {
        const { deviceId } = req.body;
        
        // CEK DULU: Apakah status device di DB sedang 'armed'?
        const device = await db.query("SELECT status FROM devices WHERE id = ?", {
            replacements: [deviceId],
            type: QueryTypes.SELECT
        });

        // Jika tidak armed, abaikan laporan gerakan
        if (device.length === 0 || device[0].status !== 'armed') {
            return res.status(200).json({ message: "Gerakan diabaikan (Mode Disarmed/Offline)" });
        }

        // Jika ARMED, simpan log dan kirim Telegram
        const newLog = await MotionLog.create({ device_id: deviceId, value: 1, is_notified: 0 });
        
        const waktu = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });
        const message = `⚠️ <b>PERINGATAN!</b>\nAda Gerakan Terdeteksi!\nDevice: ${deviceId}\nWaktu: ${waktu}`;
        
        const sent = await sendTelegramNotification(message);
        if (sent) await newLog.update({ is_notified: 1 });

        res.status(200).json({ message: "Success", data: newLog });
    } catch (error) {
        res.status(500).json({ message: "Error Server" });
    }
};

// === 2. UPDATE STATUS (DARI TOMBOL WEB) ===
exports.updateDeviceStatus = async (req, res) => {
    const { device_id, status } = req.body; 
    try {
        const id = device_id || 1;
        await db.query("UPDATE devices SET status = ? WHERE id = ?", {
            replacements: [status, id]
        });
        
        // KIRIM NOTIFIKASI TELEGRAM SETIAP TOMBOL DIKLIK
        const emoji = status === 'armed' ? "🔒" : "🔓";
        await sendTelegramNotification(`${emoji} <b>Update via Web Dashboard</b>\nStatus diubah menjadi: <b>${status.toUpperCase()}</b>`);

        console.log(`[INFO] Status Device ${id} diubah menjadi: ${status}`);
        res.json({ message: "Status updated", newStatus: status });
    } catch (error) {
        res.status(500).json({ message: "Error Server" });
    }
};

// === 2. FUNGSI AMBIL LOG (GET) ===
exports.getLogs = async (req, res) => {
    try {
        const logs = await MotionLog.findAll({
            limit: 10,
            order: [['detected_at', 'DESC']] 
        });
        res.status(200).json(logs);
    } catch (error) {
        res.status(500).json({ message: "Gagal ambil log" });
    }
};

// === 3. (BARU) CEK STATUS DEVICE UNTUK ESP32 (GET) ===
exports.getDeviceStatus = async (req, res) => {
    const { id } = req.params;
    try {
        // Raw Query agar lebih aman/langsung ke tabel devices
        const result = await db.query("SELECT status FROM devices WHERE id = ?", {
            replacements: [id],
            type: QueryTypes.SELECT
        });

        if (result.length > 0) {
            // Mengirim JSON: { "status": "active" } atau "inactive"
            res.json({ status: result[0].status });
        } else {
            res.status(404).json({ message: "Device not found" });
        }
    } catch (error) {
        console.error("Error getStatus:", error);
        res.status(500).json({ message: "Error Server" });
    }
};


// ... (kode lama detectMotion, getDeviceStatus, dll tetap ada) ...

// === AMBIL SEMUA DEVICES ===
exports.getAllDevices = async (req, res) => {
    try {
        const devices = await db.query("SELECT * FROM devices", {
            type: QueryTypes.SELECT
        });
        res.json(devices);
    } catch (error) {
        res.status(500).json({ message: "Error ambil data device" });
    }
};

// === AMBIL LOGS UNTUK ADMIN (LIMIT 50) ===
exports.getAllLogsAdmin = async (req, res) => {
    try {
        const logs = await db.query("SELECT * FROM motion_logs ORDER BY detected_at DESC LIMIT 50", {
            type: QueryTypes.SELECT
        });
        res.json(logs);
    } catch (error) {
        res.status(500).json({ message: "Error ambil logs" });
    }
};