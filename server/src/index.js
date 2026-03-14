require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const authRoutes = require('./routes/auth.routes');
const setsRoutes = require('./routes/sets.routes');
const cardsRoutes = require('./routes/cards.routes');
const uploadRoutes = require('./routes/upload.routes');
const errorHandler = require('./middleware/errorHandler');
const { sequelize } = require('./models');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.use('/api/auth', authRoutes);
app.use('/api/sets', setsRoutes);
app.use('/api/cards', cardsRoutes);
app.use('/api/upload', uploadRoutes);

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.use((_req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

app.use(errorHandler);

const start = async () => {
  try {
    await sequelize.authenticate();
    console.log('[Q&APDF] Подключение к PostgreSQL установлено');

    await sequelize.sync({ alter: true });
    console.log('[Q&APDF] Таблицы синхронизированы');

    app.listen(PORT, () => {
      console.log(`[Q&APDF] Сервер запущен на http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('[Q&APDF] Ошибка запуска:', err);
    process.exit(1);
  }
};

start();

module.exports = app;