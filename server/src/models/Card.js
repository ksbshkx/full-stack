const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Card = sequelize.define('Card', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  question: {
    type: DataTypes.TEXT,
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Вопрос не может быть пустым',
      },
    },
  },
  answer: {
    type: DataTypes.TEXT,
    allowNull: false,
    validate: {
      notEmpty: {
        msg: 'Ответ не может быть пустым',
      },
    },
  },
  setId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'set_id',
  },
}, {
  tableName: 'cards',
  timestamps: true,
});

module.exports = Card;
