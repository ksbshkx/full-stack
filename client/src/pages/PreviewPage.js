import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import PixelTitle from '../components/PixelTitle';
import api from '../utils/api';
import './PreviewPage.css';

function PreviewPage() {
  const { setId } = useParams();
  const [cards, setCards] = useState([]);
  const [setInfo, setSetInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editQuestion, setEditQuestion] = useState('');
  const [editAnswer, setEditAnswer] = useState('');

  useEffect(() => {
    fetchSet();
  }, [setId]);

  const fetchSet = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.get(`/sets/${setId}`);
      setSetInfo(data);
      setCards(data.cards || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (card) => {
    setEditingId(card.id);
    setEditQuestion(card.question);
    setEditAnswer(card.answer);
  };

  const handleSaveEdit = async () => {
    try {
      const updated = await api.put(`/cards/${setId}/${editingId}`, {
        question: editQuestion,
        answer: editAnswer,
      });
      setCards(cards.map((c) => (c.id === editingId ? updated : c)));
      setEditingId(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
  };

  const handleDelete = async (cardId) => {
    try {
      await api.delete(`/cards/${setId}/${cardId}`);
      setCards(cards.filter((c) => c.id !== cardId));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="preview">
      <Header />

      <main className="preview__content">
        <PixelTitle>Предпросмотр</PixelTitle>

        {loading && <p className="preview__status">Загрузка...</p>}
        {error && <p className="preview__status preview__status--error">{error}</p>}

        <div className="preview__cards">
          {cards.map((card) => (
            <div key={card.id} className="preview__card">
              {editingId === card.id ? (
                <div className="preview__card-edit">
                  <textarea
                    className="preview__card-textarea"
                    value={editQuestion}
                    onChange={(e) => setEditQuestion(e.target.value)}
                    placeholder="Вопрос"
                  />
                  <textarea
                    className="preview__card-textarea"
                    value={editAnswer}
                    onChange={(e) => setEditAnswer(e.target.value)}
                    placeholder="Ответ"
                  />
                  <div className="preview__card-edit-actions">
                    <button className="preview__card-save-btn" onClick={handleSaveEdit}>
                      Сохранить
                    </button>
                    <button className="preview__card-cancel-btn" onClick={handleCancelEdit}>
                      Отмена
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="preview__card-question">{card.question}</h3>
                  <p className="preview__card-answer">{card.answer}</p>
                  <div className="preview__card-actions">
                    <button
                      className="preview__card-btn"
                      onClick={() => handleEdit(card)}
                      title="Редактировать"
                    >
                      ✏️
                    </button>
                    <button
                      className="preview__card-btn"
                      onClick={() => handleDelete(card.id)}
                      title="Удалить"
                    >
                      🗑️
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {!loading && cards.length > 0 && (
          <Link to={`/study/${setId}`} className="preview__study-link">
            Сохранить и перейти к обучению →
          </Link>
        )}
      </main>
    </div>
  );
}

export default PreviewPage;
