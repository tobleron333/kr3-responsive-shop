import { useState } from 'react';
import PageMeta from '../components/PageMeta';
import Breadcrumbs from '../components/Breadcrumbs';
import { locations, mapSrc } from '../data/locations';

export default function ContactsPage() {
  const [selectedId, setSelectedId] = useState(locations[0].id);
  const selected = locations.find((item) => item.id === selectedId) || locations[0];

  const selectLocation = (location, scroll = false) => {
    setSelectedId(location.id);
    if (scroll) {
      document.getElementById('map-card')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <>
      <PageMeta
        title="Контакты и бутики — Тихая нота"
        description="Три бутика «Тихой ноты» в Москве: Покровка, Большая Никитская и Артплей. Телефон, e-mail, часы работы и карта."
      />
      <div className="page-top">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'Контакты' }]} />
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="row align-items-end g-3 mb-4 mb-lg-5">
            <div className="col-12 col-lg-7">
              <span className="eyebrow">Контакты</span>
              <h1 className="section-title">Приходите<br />слушать ароматы</h1>
            </div>
            <div className="col-12 col-lg-5">
              <p className="section-lead mb-0">В бутике можно бесплатно попробовать всю коллекцию и записаться на мастер-класс. Без записи и обязательств.</p>
            </div>
          </div>

          <div className="contacts-layout">
            <div>
              <ul className="contact-list">
                <li className="contact-item">
                  <span className="contact-item__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
                  </span>
                  <span>
                    <span className="contact-item__label">Телефон</span>
                    <span className="contact-item__value"><a href="tel:+74951204545">+7 (495) 120-45-45</a></span>
                  </span>
                </li>
                <li className="contact-item">
                  <span className="contact-item__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
                  </span>
                  <span>
                    <span className="contact-item__label">E-mail</span>
                    <span className="contact-item__value"><a href="mailto:hello@quietnote.ru">hello@quietnote.ru</a></span>
                  </span>
                </li>
                <li className="contact-item">
                  <span className="contact-item__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
                  </span>
                  <span>
                    <span className="contact-item__label">Часы работы</span>
                    <span className="contact-item__value">Ежедневно, 11:00–22:00</span>
                  </span>
                </li>
                <li className="contact-item">
                  <span className="contact-item__icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>
                  </span>
                  <span>
                    <span className="contact-item__label">Мастерская</span>
                    <span className="contact-item__value">Москва, ул. Покровка, 17, 2-й этаж</span>
                  </span>
                </li>
              </ul>

              <div className="socials">
                <a className="social-link" href="#" aria-label="Telegram">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M21 4 3 11l5 2 2 6 3-4 5 3 3-14Z" /><path d="m8 13 4 2" /></svg>
                  Telegram
                </a>
                <a className="social-link" href="#" aria-label="VK">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 8c1 5 4 8 8 8h2v-4c2 2 3 3 5 4h3c-2-1-5-4-5-4s2-2 4-4h-3c-1 1-3 3-4 4V8H3Z" /></svg>
                  VK
                </a>
                <a className="social-link" href="#" aria-label="WhatsApp">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20l1.1-4.3A8.5 8.5 0 1 1 20.5 11.5Z" /><path d="M8.8 8.4c.3-.6.7-.6 1-.6h.4c.2 0 .4.1.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.2-.2.3 0 .6.5.9 1.2 1.6 2.1 2 .3.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.3.4 0 .3 0 1.1-.5 1.7-.5.6-1.3 1-2.1 1-1.7 0-4.1-1.4-5.5-3.6-.9-1.4-1.2-2.6-1.1-3.4 0-.4.1-.8.3-1.1Z" /></svg>
                  WhatsApp
                </a>
              </div>

              <div className="alert alert-info mt-4" role="note">
                <strong>Для мастер-класса:</strong> приходите за 10 минут до начала. Всё необходимое — фартук, материалы и флакон — уже в мастерской.
              </div>
            </div>

            <div className="map-card" id="map-card">
              <iframe
                id="studio-map"
                src={mapSrc(selected)}
                title={`Карта: ${selected.name}, ${selected.address}`}
                width="100%"
                height="420"
                loading="lazy"
                allowFullScreen
              />
              <p className="map-caption">{selected.name} — {selected.address}</p>
              <div className="location-list">
                {locations.map((location) => (
                  <button
                    className={`location-btn${location.id === selected.id ? ' is-active' : ''}`}
                    type="button"
                    key={location.id}
                    aria-pressed={location.id === selected.id}
                    onClick={() => selectLocation(location)}
                  >
                    <span>
                      <strong>{location.name}</strong>
                      <small>{location.address}</small>
                    </span>
                    <span>На карте</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="locationsTitle">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Три адреса</span>
              <h2 className="section-title" id="locationsTitle">Наши бутики</h2>
            </div>
            <p className="section-lead mb-0">В каждом бутике можно послушать всю коллекцию, получить пробники и записаться на мастер-класс.</p>
          </div>

          <div className="locations-grid">
            {locations.map((location) => (
              <article className="location-card" key={location.id}>
                <h3>{location.name}</h3>
                <p>{location.address}<br />{location.metro}</p>
                <p>{location.hours}</p>
                <button className="btn btn-outline-primary btn-sm" type="button" onClick={() => selectLocation(location, true)}>
                  Показать на карте
                </button>
              </article>
            ))}
          </div>

          <div className="alert alert-warning mt-4" role="note">
            <strong>Обратите внимание:</strong> мастер-классы проходят только на Покровке, в мастерской на втором этаже. Бутики на Никитской и в Артплее — для покупок и дегустаций.
          </div>
        </div>
      </section>
    </>
  );
}
