import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const links = [
  { to: '/', label: 'Главная' },
  { to: '/catalog', label: 'Каталог' },
  { to: '/quiz', label: 'Подбор аромата' },
  { to: '/certificates', label: 'Сертификаты' },
  { to: '/contacts', label: 'Контакты' },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const isActive = (to) => {
    if (to === '/') return location.pathname === '/';
    if (to === '/catalog') {
      return location.pathname === '/catalog' || location.pathname.startsWith('/product/');
    }
    return location.pathname.startsWith(to);
  };

  return (
    <header className="site-header">
      <nav className="navbar navbar-expand-lg site-nav" aria-label="Основная навигация">
        <div className="container navbar-container">
          <Link className="navbar-brand" to="/">
            <span className="brand-mark" aria-hidden="true">ТН</span>
            <span className="brand-text">
              <span className="brand-name">Тихая нота</span>
              <span className="brand-tagline">Парфюмерная мастерская</span>
            </span>
          </Link>

          <div className={`collapse navbar-collapse${open ? ' show' : ''}`} id="mainNavbar">
            <ul className="navbar-nav ms-auto">
              {links.map((link) => (
                <li className="nav-item" key={link.to}>
                  <Link
                    className={`nav-link${isActive(link.to) ? ' active' : ''}`}
                    to={link.to}
                    aria-current={isActive(link.to) ? 'page' : undefined}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="nav-actions">
            <Link className="nav-icon-link" to="/account" aria-label="Личный кабинет" title="Личный кабинет">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="8" r="3.2" />
                <path d="M5.5 19c.8-3.2 3.3-5 6.5-5s5.7 1.8 6.5 5" />
              </svg>
            </Link>
            <ThemeToggle />
            <button
              className="navbar-toggler"
              type="button"
              aria-controls="mainNavbar"
              aria-expanded={open}
              aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
              onClick={() => setOpen((value) => !value)}
            >
              <span className="navbar-toggler-icon"><span className="menu-line" /></span>
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}
