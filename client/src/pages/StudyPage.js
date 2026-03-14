import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import api from '../utils/api';
import './StudyPage.css';

function StudyPage() {
  const { setId } = useParams();
  const navigate = useNavigate();
  const [cards, setCards] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCards();
  }, [setId]);

  const fetchCards = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.get(`/cards/${setId}`);
      setCards(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const card = cards[currentIndex];
  const isLast = currentIndex === cards.length - 1;

  const handleCardClick = () => {
    setShowAnswer(!showAnswer);
  };

  const handleNext = () => {
    if (isLast) {
      navigate('/dashboard');
    } else {
      setCurrentIndex(currentIndex + 1);
      setShowAnswer(false);
    }
  };

  return (
    <div className="study">
      <Header />

      <main className="study__content">
        <div className="study__logo">Q&A</div>

        {loading && <p className="study__status">Загрузка карточек...</p>}
        {error && <p className="study__status study__status--error">{error}</p>}

        {!loading && cards.length === 0 && (
          <p className="study__status">В этом наборе нет карточек</p>
        )}

        {card && (
          <>
            <div className="study__progress">
              {currentIndex + 1} / {cards.length}
            </div>

            <div className="study__card" onClick={handleCardClick}>
              {showAnswer ? (
                <p className="study__card-text study__card-text--answer">
                  {card.answer}
                </p>
              ) : (
                <p className="study__card-text study__card-text--question">
                  {card.question}
                </p>
              )}
            </div>

            {!showAnswer && (
              <p className="study__hint">Нажмите на карточку, чтобы увидеть ответ</p>
            )}

            {showAnswer && (
              <button className="study__next-btn" onClick={handleNext}>
                {isLast ? 'Завершить →' : 'Следующая карточка →'}
              </button>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default StudyPage;
