const express = require('express');
const router = express.Router(); 
const authController = require('../controllers/authController');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/logout', authController.logout); // <--- Tambahkan ini juga
router.get('/users', authController.getAllUsers);

module.exports = router;