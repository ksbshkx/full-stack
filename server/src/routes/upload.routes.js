const { Router } = require('express');
const multer = require('multer');
const router = Router();
const auth = require('../middleware/auth');
const uploadController = require('../controllers/upload.controller');

// Настройка multer
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 20 * 1024 * 1024 }, // 20 MB
  fileFilter: (_req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Только PDF-файлы'));
    }
  },
});

// POST /api/upload/pdf 
router.post('/pdf', auth, upload.single('file'), uploadController.uploadPdf);

module.exports = router;
