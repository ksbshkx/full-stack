const { Set, Card } = require('../models');
const { Op } = require('sequelize');

/**
 * GET /api/sets
 * Список наборов текущего пользователя
 */
exports.getAll = async (req, res, next) => {
  try {
    const sets = await Set.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']],
      include: {
        model: Card,
        as: 'cards',
        attributes: ['id'],
      },
    });

    const result = sets.map((s) => ({
      ...s.toJSON(),
      cardCount: s.cards.length,
      cards: undefined,
    }));

    res.json(result);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/sets/search?q=
 * Поиск по названию
 */
exports.search = async (req, res, next) => {
  try {
    const q = req.query.q || '';
    const sets = await Set.findAll({
      where: {
        userId: req.user.id,
        title: { [Op.iLike]: `%${q}%` },
      },
      order: [['createdAt', 'DESC']],
    });
    res.json(sets);
  } catch (err) {
    next(err);
  }
};

/**
 * GET /api/sets/:id
 */
exports.getById = async (req, res, next) => {
  try {
    const set = await Set.findOne({
      where: { id: req.params.id, userId: req.user.id },
      include: { model: Card, as: 'cards' },
    });
    if (!set) {
      return res.status(404).json({ error: 'Набор не найден' });
    }
    res.json(set);
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/sets
 */
exports.create = async (req, res, next) => {
  try {
    const { title, description } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Название обязательно' });
    }

    const set = await Set.create({
      title: title.trim(),
      description: description || '',
      userId: req.user.id,
    });

    res.status(201).json(set);
  } catch (err) {
    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({ error: err.errors[0].message });
    }
    next(err);
  }
};

/**
 * PUT /api/sets/:id
 */
exports.update = async (req, res, next) => {
  try {
    const set = await Set.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!set) {
      return res.status(404).json({ error: 'Набор не найден' });
    }

    const { title, description } = req.body;

    if (title !== undefined && !title.trim()) {
      return res.status(400).json({ error: 'Название не может быть пустым' });
    }

    await set.update({
      ...(title !== undefined && { title: title.trim() }),
      ...(description !== undefined && { description }),
    });

    res.json(set);
  } catch (err) {
    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({ error: err.errors[0].message });
    }
    next(err);
  }
};

/**
 * DELETE /api/sets/:id
 */
exports.remove = async (req, res, next) => {
  try {
    const set = await Set.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!set) {
      return res.status(404).json({ error: 'Набор не найден' });
    }

    await set.destroy();
    res.json({ message: 'Набор удалён' });
  } catch (err) {
    next(err);
  }
};
