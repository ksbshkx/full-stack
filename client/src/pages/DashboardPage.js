import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import PixelTitle from '../components/PixelTitle';
import api from '../utils/api';
import './DashboardPage.css';

function DashboardPage() {
  const [sets, setSets] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSets();
  }, []);

  const fetchSets = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await api.get('/sets');
      setSets(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filtered = sets.filter((s) =>
    s.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard">
      <Header showSetsBtn={false} />

      <main className="dashboard__content">
        <PixelTitle>Мои наборы</PixelTitle>

        <Link to="/upload" className="dashboard__create-btn">
          + Создать новый набор
        </Link>

        <div className="dashboard__search-row">
          <div className="dashboard__search">
            <input
              type="text"
              placeholder="Найти по названию"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="dashboard__search-input"
            />
            <span className="dashboard__search-icon">🔍</span>
          </div>
        </div>

        {loading && <p className="dashboard__status">Загрузка...</p>}
        {error && <p className="dashboard__status dashboard__status--error">{error}</p>}

        {!loading && !error && filtered.length === 0 && (
          <p className="dashboard__status">Наборов пока нет. Создайте первый!</p>
        )}

        <div className="dashboard__grid">
          {filtered.map((set) => (
            <Link
              to={`/preview/${set.id}`}
              key={set.id}
              className="dashboard__card"
            >
              <h3 className="dashboard__card-title">{set.title}</h3>
              <p className="dashboard__card-desc">{set.description}</p>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}

export default DashboardPage;
