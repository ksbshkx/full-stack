const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'llama3.2';

/**
 * Отправляет текст в Ollama
 * @param {string} text — текст из PDF
 * @returns {Array<{question: string, answer: string}>}
 */
async function generateCards(text) {
  // Обрезаем текст если слишком длинный
  const maxLength = 4000;
  const trimmedText = text.length > maxLength
    ? text.substring(0, maxLength) + '...'
    : text;

  const prompt = `Ты — помощник для создания учебных карточек. На основе текста ниже создай от 3 до 10 карточек "вопрос — ответ" для запоминания ключевых идей.

ВАЖНО: Ответь ТОЛЬКО валидным JSON-массивом, без пояснений, без markdown. Формат:
[{"question": "...", "answer": "..."}, {"question": "...", "answer": "..."}]

Текст:
${trimmedText}`;

  const response = await fetch(`${OLLAMA_URL}/api/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: OLLAMA_MODEL,
      prompt,
      stream: false,
      options: {
        temperature: 0.3,
      },
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Ollama ошибка (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const raw = data.response || '';

  // Парсим JSON из ответа модели
  const cards = parseCards(raw);

  if (cards.length === 0) {
    throw new Error('Модель не смогла сгенерировать карточки. Попробуйте другой PDF.');
  }

  return cards;
}

/**
 * Извлекает JSON-массив карточек из ответа модели
 */
function parseCards(raw) {
  try {
    // Пробуем найти JSON-массив в ответе
    const jsonMatch = raw.match(/\[[\s\S]*\]/);
    if (!jsonMatch) return [];

    const parsed = JSON.parse(jsonMatch[0]);

    if (!Array.isArray(parsed)) return [];

    // Фильтруем и валидируем
    return parsed
      .filter((item) => item.question && item.answer)
      .map((item) => ({
        question: String(item.question).trim(),
        answer: String(item.answer).trim(),
      }));
  } catch (err) {
    console.error('[Ollama] Ошибка парсинга ответа:', err.message);
    console.error('[Ollama] Сырой ответ:', raw.substring(0, 500));
    return [];
  }
}

module.exports = { generateCards };
