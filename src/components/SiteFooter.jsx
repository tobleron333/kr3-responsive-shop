import { Link } from 'react-router-dom';

const whatsapp = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20l1.1-4.3A8.5 8.5 0 1 1 20.5 11.5Z" />
    <path d="M8.8 8.4c.3-.6.7-.6 1-.6h.4c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.2-.2.3 0 .6.5.9 1.2 1.6 2.1 2 .3.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.3.4 0 .3 0 1.1-.5 1.7-.5.6-1.3 1-2.1 1-1.7 0-4.1-1.4-5.5-3.6-.9-1.4-1.2-2.6-1.1-3.4 0-.4.1-.8.3-1.1Z" />
  </svg>
);

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="navbar-brand" to="/">
              <span className="brand-mark" aria-hidden="true">ТН</span>
              <span className="brand-text">
                <span className="brand-name">Тихая нота</span>
                <span className="brand-tagline">Парфюмерная мастерская</span>
              </span>
            </Link>
            <p>Авторские ароматы, мастер-классы и подарочные сертификаты. Москва, с 2022 года.</p>
            <div className="footer-socials">
              <a href="#" aria-label="Telegram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 4 3 11l5 2 2 6 3-4 5 3 3-14Z" />
                  <path d="m8 13 4 2" />
                </svg>
              </a>
              <a href="#" aria-label="VK">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 8c1 5 4 8 8 8h2v-4c2 2 3 3 5 4h3c-2-1-5-4-5-4s2-2 4-4h-3c-1 1-3 3-4 4V8H3Z" />
                </svg>
              </a>
              <a href="#" aria-label="WhatsApp">{whatsapp}</a>
            </div>
          </div>

          <div>
            <h2 className="footer-title">Разделы</h2>
            <ul className="footer-nav">
              <li><Link to="/catalog">Каталог</Link></li>
              <li><Link to="/quiz">Подбор аромата</Link></li>
              <li><Link to="/certificates">Сертификаты</Link></li>
              <li><Link to="/about">О мастерской</Link></li>
              <li><Link to="/contacts">Контакты</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-title">Мастерская</h2>
            <ul className="footer-nav">
              <li><Link to="/order">Мастер-классы</Link></li>
              <li><Link to="/account">Личный кабинет</Link></li>
              <li><Link to="/certificates">О сертификатах</Link></li>
              <li><Link to="/js-check">Проверка JavaScript</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-title">Контакты</h2>
            <ul className="footer-contact">
              <li>
                <a href="tel:+74951204545">📞 +7 (495) 120-45-45</a>
                <span>ежедневно, 11:00–22:00</span>
              </li>
              <li>
                <a href="mailto:hello@quietnote.ru">📬 hello@quietnote.ru</a>
                <span>ответим в течение дня</span>
              </li>
              <li>📍 Москва, ул. Покровка, 17<span>флагманский бутик</span></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Тихая нота. Все права защищены.</span>
          <span>Москва · ежедневно 11:00–22:00</span>
        </div>
      </div>
    </footer>
  );
}
