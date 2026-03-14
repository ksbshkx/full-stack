const sequelize = require('../config/database');
const User = require('./User');
const Set = require('./Set');
const Card = require('./Card');

User.hasMany(Set, { foreignKey: 'userId', as: 'sets', onDelete: 'CASCADE' });
Set.belongsTo(User, { foreignKey: 'userId', as: 'user' });

Set.hasMany(Card, { foreignKey: 'setId', as: 'cards', onDelete: 'CASCADE' });
Card.belongsTo(Set, { foreignKey: 'setId', as: 'set' });

module.exports = { sequelize, User, Set, Card };