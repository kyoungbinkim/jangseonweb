import React, { useState } from 'react';
import './App.css';
import CMScreen from './CMScreen';
import HomeScreen, { YooshinMark } from './HomeScreen';
import Icon from './Icons';
import SalaryScreen from './SalaryScreen';

const pages = [
  { id: 'home', label: '홈', icon: 'home' },
  { id: 'cm', label: 'CM 대가 산출', icon: 'cm' },
  { id: 'salary', label: '연봉 산정', icon: 'salary' },
];

export default function App() {
  const [page, setPage] = useState('home');

  const navigate = (nextPage) => {
    setPage(nextPage);
    document.querySelector('.app-main')?.scrollTo?.({ top: 0 });
  };

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">본문으로 건너뛰기</a>
      <aside className="sidebar">
        <div className="sidebar__brand"><YooshinMark compact /></div>
        <nav aria-label="주요 메뉴">
          {pages.map((item) => (
            <button
              className={`nav-item ${page === item.id ? 'nav-item--active' : ''}`}
              key={item.id}
              onClick={() => navigate(item.id)}
              aria-current={page === item.id ? 'page' : undefined}
              aria-label={item.label}
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <p className="sidebar__footer">Engineering tools</p>
      </aside>
      <main className="app-main" id="main-content">
        {page === 'home' && <HomeScreen />}
        {page === 'cm' && <CMScreen />}
        {page === 'salary' && <SalaryScreen />}
      </main>
    </div>
  );
}
