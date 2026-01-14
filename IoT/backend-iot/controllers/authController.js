const db = require('../config/database'); 
const bcrypt = require('bcryptjs');
const { QueryTypes } = require('sequelize');
const { sendTelegramNotification } = require('../services/telegramService');

// === 1. REGISTER ===
exports.register = async (req, res) => {
    const { nama, email, password, role } = req.body; 

    try {
        const existingUser = await db.query("SELECT * FROM users WHERE email = ?", {
            replacements: [email],
            type: QueryTypes.SELECT
        });

        if (existingUser.length > 0) {
            return res.status(400).json({ message: "Email sudah terdaftar!" });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const userRole = role || 'user'; 

        await db.query("INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)", {
            replacements: [nama, email, hashedPassword, userRole],
            type: QueryTypes.INSERT
        });

        res.status(200).json({ message: "Register Berhasil! Silakan Login." });

    } catch (error) {
        console.error("Register Error:", error);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};



// === LOGIN ===
exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const users = await db.query("SELECT * FROM users WHERE email = ?", {
            replacements: [email],
            type: QueryTypes.SELECT
        });

        if (users.length === 0) return res.status(404).json({ message: "User tidak ditemukan!" });

        const user = users[0];
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: "Password Salah!" });

        // UPDATE STATUS KE STANDBY SAAT LOGIN
        await db.query("UPDATE devices SET status = 'standby' WHERE id = 1");
        
        // NOTIFIKASI TELEGRAM
        await sendTelegramNotification(`🔓 <b>User Login: ${user.nama}</b>\nSistem sekarang: <b>STANDBY</b>`);
        
        console.log("[INFO] User Login -> Status: STANDBY");

        res.status(200).json({
            message: "Login Berhasil",
            user: { id: user.id_user, nama: user.nama, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
};

// === LOGOUT ===
exports.logout = async (req, res) => {
    try {
        // UPDATE STATUS KE OFFLINE SAAT LOGOUT
        await db.query("UPDATE devices SET status = 'offline' WHERE id = 1");
        
        // NOTIFIKASI TELEGRAM
        await sendTelegramNotification(`🔒 <b>User Logout</b>\nSistem sekarang: <b>OFFLINE</b>`);

        console.log("[INFO] User Logout -> Status: OFFLINE");
        res.status(200).json({ message: "Logout Berhasil, Sistem Offline." });
    } catch (error) {
        res.status(500).json({ message: "Gagal Logout" });
    }
};

// === 4. CREATE USER BY ADMIN ===
exports.createUserByAdmin = async (req, res) => {
    const { nama, email, password, role } = req.body;

    try {
        if (role !== 'admin' && role !== 'user') {
            return res.status(400).json({ message: "Role tidak valid!" });
        }

        const existingUser = await db.query("SELECT * FROM users WHERE email = ?", {
            replacements: [email],
            type: QueryTypes.SELECT
        });

        if (existingUser.length > 0) return res.status(400).json({ message: "Email sudah ada!" });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        await db.query("INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)", {
            replacements: [nama, email, hashedPassword, role],
            type: QueryTypes.INSERT
        });

        res.status(200).json({ message: `User baru (${role}) berhasil dibuat!` });

    } catch (error) {
        console.error("Create User Error:", error);
        res.status(500).json({ message: "Gagal membuat user" });
    }
};

exports.getAllUsers = async (req, res) => {
    try {
        const users = await db.query("SELECT id_user, nama, email, role, created_at FROM users", {
            type: QueryTypes.SELECT
        });
        res.json(users);
    } catch (error) {
        console.error("Error Get Users:", error);
        res.status(500).json({ message: "Gagal mengambil data user" });
    }
};

exports.deleteUser = async (req, res) => {
    const { id } = req.params; 
    try {
        await db.query("DELETE FROM users WHERE id_user = ?", {
            replacements: [id],
            type: QueryTypes.DELETE
        });
        res.json({ message: "User berhasil dihapus!" });
    } catch (error) {
        console.error("Delete Error:", error);
        res.status(500).json({ message: "Gagal menghapus user" });
    }
};