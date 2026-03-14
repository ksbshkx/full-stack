const pdfParse = require('pdf-parse');

/**
 * Извлекает текст из PDF-буфера
 * @param {Buffer} buffer — содержимое PDF-файла
 * @returns {string} — извлечённый текст
 */
async function extractText(buffer) {
  const data = await pdfParse(buffer);
  const text = data.text.trim();

  if (!text) {
    throw new Error('Не удалось извлечь текст из PDF. Возможно, файл содержит только изображения.');
  }

  return text;
}

module.exports = { extractText };
