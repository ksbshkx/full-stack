const { Router } = require('express');
const router = Router();
const auth = require('../middleware/auth');
const cardsController = require('../controllers/cards.controller');

router.use(auth);

// GET    /api/cards/:setId — Карточки набора
router.get('/:setId', cardsController.getBySet);

// POST   /api/cards/:setId — Добавить карточку
router.post('/:setId', cardsController.create);

// PUT    /api/cards/:setId/:id — Редактировать карточку
router.put('/:setId/:id', cardsController.update);

// DELETE /api/cards/:setId/:id — Удалить карточку
router.delete('/:setId/:id', cardsController.remove);

module.exports = router;
