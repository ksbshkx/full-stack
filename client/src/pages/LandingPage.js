import React from 'react';
import Header from '../components/Header';
import './LandingPage.css';

function LandingPage() {
  return (
    <div className="landing">
      <Header />

      <main className="landing__content">
        {/* Большой пиксельный логотип Q&A */}
        <div className="landing__logo-big">
          Q&A
        </div>

        <div className="landing__texts">
          <div className="landing__text-block">
            <p>
              <span className="landing__accent">Q&APDF</span> превращает любой{' '}
              <span className="landing__accent">PDF</span> в набор учебных
              карточек. Загрузите конспект, учебник или статью — искусственный
              интеллект выделит ключевые идеи и создаст карточки{' '}
              <span className="landing__accent">«вопрос — ответ»</span> для
              эффективного запоминания.
            </p>
          </div>

          <div className="landing__text-block">
            <p>
              Загрузите{' '}
              <span className="landing__accent">PDF</span>-файл, дождитесь
              генерации карточек, отредактируйте при необходимости — и начинайте
              учиться. Все наборы сохраняются в вашем аккаунте и доступны в любое
              время.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default LandingPage;
