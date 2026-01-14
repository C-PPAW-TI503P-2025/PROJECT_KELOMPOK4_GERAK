const { Sequelize } = require('sequelize');
require('dotenv').config();

const db = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT, // <--- TAMBAHAN PENTING: Baca port 3309
    dialect: 'mysql',          // <--- Kita "hardcode" di sini saja biar simpel
    logging: false,
    timezone: '+07:00'
});

module.exports = db;