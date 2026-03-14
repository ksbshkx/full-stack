import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Header from '../components/Header';
import './AuthPage.css';

function RegisterPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    setError('');

    if (!username || !password || !confirmPassword) {
      setError('Все поля обязательны');
      return;
    }

    if (password !== confirmPassword) {
      setError('Пароли не совпадают');
      return;
    }

    if (password.length < 6) {
      setError('Пароль должен быть не менее 6 символов');
      return;
    }

    setLoading(true);
    try {
      await register(username, password, confirmPassword);
      navigate('/login');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <Header />

      <main className="auth-page__content">
        <div className="auth-card">
          <h2 className="auth-card__title">Регистрация</h2>

          {error && <p className="auth-card__error">{error}</p>}

          <input
            className="auth-card__input"
            type="text"
            placeholder="Введите имя пользователя"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            className="auth-card__input"
            type="password"
            placeholder="Создайте пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <input
            className="auth-card__input"
            type="password"
            placeholder="Подтвердите пароль"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button
            className="auth-card__btn"
            type="button"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Регистрация...' : 'Зарегистрироваться'}
          </button>

          <p className="auth-card__footer">
            Уже есть аккаунт?{' '}
            <Link to="/login" className="auth-card__link">
              Войдите
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}

export default RegisterPage;
