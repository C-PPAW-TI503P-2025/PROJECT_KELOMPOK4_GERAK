const express = require('express');
const router = express.Router();

// PENTING: Import kedua controller
const authController = require('../controllers/authController');
const motionController = require('../controllers/motionController');

// ==========================================
// 1. AUTH ROUTES (Login & User Management)
// ==========================================
router.post('/register', authController.register);                  // User daftar sendiri
router.post('/login', authController.login);                        // Login (User & Admin)
router.post('/logout', authController.logout);
router.post('/auth/create-user', authController.createUserByAdmin); // Admin membuat user baru
router.get('/auth/users', authController.getAllUsers);              // Admin melihat daftar user
router.delete('/auth/users/:id', authController.deleteUser);        // Admin menghapus user

// ==========================================
// 2. IOT ROUTES (Sensor & Logs)
// ==========================================
router.post('/motion', motionController.detectMotion);        // ESP32 lapor gerakan
router.get('/motion-logs', motionController.getLogs);         // User biasa lihat log (Limit 10)

// Route Khusus Admin (Fitur Baru)
router.get('/admin/logs', motionController.getAllLogsAdmin);  // Admin lihat log lengkap (Limit 50)
router.get('/admin/devices', motionController.getAllDevices); // Admin lihat status semua alat

// ==========================================
// 3. DEVICE STATUS (Sync ESP32 <-> Web)
// ==========================================
router.get('/device/:id/status', motionController.getDeviceStatus); // ESP32 bertanya statusnya apa
router.post('/device/update', motionController.updateDeviceStatus); // React menyuruh ganti status

module.exports = router;