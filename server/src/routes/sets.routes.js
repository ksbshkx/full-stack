const { Router } = require('express');
const router = Router();
const auth = require('../middleware/auth');
const setsController = require('../controllers/sets.controller');


router.use(auth);

// GET    /api/sets — Список наборов текущего пользователя
router.get('/', setsController.getAll);

// GET    /api/sets/search?q= — Поиск
router.get('/search', setsController.search);

// GET    /api/sets/:id — Один набор
router.get('/:id', setsController.getById);

// POST   /api/sets — Создать набор
router.post('/', setsController.create);

// PUT    /api/sets/:id — Обновить набор
router.put('/:id', setsController.update);

// DELETE /api/sets/:id  — Удалить набор
router.delete('/:id', setsController.remove);

module.exports = router;
