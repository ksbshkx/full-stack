const { Card, Set } = require('../models');

/**
 * GET /api/cards/:setId
 * Все карточки набора
 */
exports.getBySet = async (req, res, next) => {
  try {
    const set = await Set.findByPk(req.params.setId);
    if (!set) {
      return res.status(404).json({ error: 'Набор не найден' });
    }

    const cards = await Card.findAll({
      where: { setId: req.params.setId },
      order: [['createdAt', 'ASC']],
    });

    res.json(cards);
  } catch (err) {
    next(err);
  }
};

/**
 * POST /api/cards/:setId
 * Добавить карточку
 */
exports.create = async (req, res, next) => {
  try {
    const set = await Set.findByPk(req.params.setId);
    if (!set) {
      return res.status(404).json({ error: 'Набор не найден' });
    }

    const { question, answer } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({ error: 'Вопрос обязателен' });
    }
    if (!answer || !answer.trim()) {
      return res.status(400).json({ error: 'Ответ обязателен' });
    }

    const card = await Card.create({
      question: question.trim(),
      answer: answer.trim(),
      setId: req.params.setId,
    });

    res.status(201).json(card);
  } catch (err) {
    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({ error: err.errors[0].message });
    }
    next(err);
  }
};

/**
 * PUT /api/cards/:setId/:id
 * Редактировать карточку
 */
exports.update = async (req, res, next) => {
  try {
    const card = await Card.findOne({
      where: { id: req.params.id, setId: req.params.setId },
    });
    if (!card) {
      return res.status(404).json({ error: 'Карточка не найдена' });
    }

    const { question, answer } = req.body;

    if (question !== undefined && !question.trim()) {
      return res.status(400).json({ error: 'Вопрос не может быть пустым' });
    }
    if (answer !== undefined && !answer.trim()) {
      return res.status(400).json({ error: 'Ответ не может быть пустым' });
    }

    await card.update({
      ...(question !== undefined && { question: question.trim() }),
      ...(answer !== undefined && { answer: answer.trim() }),
    });

    res.json(card);
  } catch (err) {
    if (err.name === 'SequelizeValidationError') {
      return res.status(400).json({ error: err.errors[0].message });
    }
    next(err);
  }
};

/**
 * DELETE /api/cards/:setId/:id
 * Удалить карточку
 */
exports.remove = async (req, res, next) => {
  try {
    const card = await Card.findOne({
      where: { id: req.params.id, setId: req.params.setId },
    });
    if (!card) {
      return res.status(404).json({ error: 'Карточка не найдена' });
    }

    await card.destroy();
    res.json({ message: 'Карточка удалена' });
  } catch (err) {
    next(err);
  }
};
