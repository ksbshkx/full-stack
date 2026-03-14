import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Header.css';

function Header({ showSetsBtn = true }) {
  const { isAuth, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <Link to={isAuth ? '/dashboard' : '/'} className="header__logo">
        Q&APDF
      </Link>

      <nav className="header__nav">
        {isAuth ? (
          <>
            {showSetsBtn && (
              <Link to="/dashboard" className="header__btn header__btn--sets">
                Мои наборы
              </Link>
            )}
            <div className="header__avatar" onClick={handleLogout} title="Выйти">
              {user?.username?.charAt(0).toUpperCase() || 'U'}
            </div>
          </>
        ) : (
          <Link to="/register" className="header__btn header__btn--signin">
            Sign in
          </Link>
        )}
      </nav>
    </header>
  );
}

export default Header;
