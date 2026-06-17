const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Store = sequelize.define('Store', {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false },
  address: { type: DataTypes.STRING(400) },
  // ownerId links to a User with role = 'store_owner' (set up via associations in models/index.js)
}, { timestamps: true });

module.exports = Store;
