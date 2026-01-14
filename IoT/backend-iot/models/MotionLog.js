const { DataTypes } = require('sequelize');
const db = require('../config/database');

const MotionLog = db.define('motion_logs', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    device_id: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    detected_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    value: {
        type: DataTypes.INTEGER,
        defaultValue: 1
    },
    is_notified: {
        type: DataTypes.TINYINT,
        defaultValue: 0
    }
}, {
    tableName: 'motion_logs',
    timestamps: false // Karena kita sudah pakai detected_at manual
});

module.exports = MotionLog;