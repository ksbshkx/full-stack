const { Set, Card } = require('../models');
const { extractText } = require('../services/pdfService');
const { generateCards } = require('../services/ollamaService');

/**
 * POST /api/upload/pdf
 */
exports.uploadPdf = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'PDF-файл не загружен' });
    }

    console.log('[Upload] Извлечение текста из PDF...');
    const text = await extractText(req.file.buffer);
    console.log(`[Upload] Извлечено ${text.length} символов`);

    console.log('[Upload] Генерация карточек через Ollama...');
    const generatedCards = await generateCards(text);
    console.log(`[Upload] Сгенерировано ${generatedCards.length} карточек`);

    const title = req.file.originalname.replace('.pdf', '') || 'Набор из PDF';
    const set = await Set.create({
      title,
      description: `Сгенерировано из файла "${req.file.originalname}". Карточек: ${generatedCards.length}`,
      userId: req.user.id,
    });

    const cardsData = generatedCards.map((card) => ({
      question: card.question,
      answer: card.answer,
      setId: set.id,
    }));

    const cards = await Card.bulkCreate(cardsData);

    res.status(201).json({
      message: 'PDF обработан, карточки сгенерированы',
      set,
      cards,
    });
  } catch (err) {
    console.error('[Upload] Ошибка:', err.message);
    next(err);
  }
};
