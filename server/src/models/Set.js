const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Set = sequelize.define('Set', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  title: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Название набора не может быть пустым',
      },
    },
  },
  description: {
    type: DataTypes.TEXT,
    defaultValue: '',
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'user_id',
  },
}, {
  tableName: 'sets',
  timestamps: true,
});

module.exports = Set;
