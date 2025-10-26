import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = ({ isAdminMode, setIsAdminMode }) => {
  const location = useLocation();
  const isTaskDetailPage = location.pathname.includes('/task/');

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          📋 Task Manager
        </Link>
        
        <nav className="nav">
          {isTaskDetailPage && (
            <Link to="/" className="nav-link">
              ← Назад к задачам
            </Link>
          )}
          
          <div className="mode-switcher">
            <button 
              className={`mode-btn ${!isAdminMode ? 'active' : ''}`}
              onClick={() => setIsAdminMode(false)}
            >
              👤 Клиент
            </button>
            <button 
              className={`mode-btn ${isAdminMode ? 'active' : ''}`}
              onClick={() => setIsAdminMode(true)}
            >
              ⚙️ Админ
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;