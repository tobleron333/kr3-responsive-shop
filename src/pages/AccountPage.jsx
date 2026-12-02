import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import Breadcrumbs from '../components/Breadcrumbs';
import ResponsiveImage from '../components/ResponsiveImage';
import { useShop } from '../context/ShopContext';
import { perfumes } from '../data/perfumes';
import { formatCurrency, formatDate, plural } from '../lib/format';
import { normalizePhone, isPhoneValid } from '../lib/phone';

const statusMap = {
  upcoming: { label: 'Предстоит', className: 'status-badge--upcoming' },
  done: { label: 'Прошёл', className: 'status-badge--done' },
  cancelled: { label: 'Отменён', className: 'status-badge--cancelled' },
};

export default function AccountPage() {
  const {
    profile, orders, bookings, login, logout, cancelBooking,
    getBookingStatus, getBonusPoints, getStats,
  } = useShop();

  const [activeTab, setActiveTab] = useState('orders');
  const [form, setForm] = useState({ name: '', phone: '' });
  const [loginError, setLoginError] = useState('');
  const [errors, setErrors] = useState({});

  const stats = getStats();
  const bonus = getBonusPoints();

  const submitLogin = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) nextErrors.name = true;
    if (!isPhoneValid(form.phone)) nextErrors.phone = true;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setLoginError('Проверьте имя и телефон: телефон в формате +7 (900) 000-00-00.');
      return;
    }
    login({ name: form.name.trim(), phone: form.phone });
    setLoginError('');
  };

  const cancel = (id) => {
    if (window.confirm('Отменить запись? Освободившееся время смогут занять другие гости.')) {
      cancelBooking(id);
    }
  };

  if (!profile) {
    return (
      <>
        <PageMeta
          title="Личный кабинет — Тихая нота"
          description="Личный кабинет «Тихой ноты»: заказы, записи на мастер-классы и бонусные баллы. Вход по имени и телефону."
        />
        <div className="page-top">
          <div className="container">
            <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'Личный кабинет' }]} />
          </div>
        </div>
        <section className="section">
          <div className="container">
            <div className="auth-card">
              <span className="eyebrow">Личный кабинет</span>
              <h1>Вход по телефону</h1>
              <p>Введите имя и телефон — этого достаточно. Профиль хранится только в вашем браузере.</p>
              <form onSubmit={submitLogin} noValidate>
                <div className="mb-3">
                  <label className="form-label" htmlFor="login-name">Имя</label>
                  <input
                    className="form-control"
                    id="login-name"
                    type="text"
                    autoComplete="name"
                    placeholder="Как к вам обращаться"
                    value={form.name}
                    aria-invalid={Boolean(errors.name)}
                    onChange={(event) => { setForm((current) => ({ ...current, name: event.target.value })); setErrors((current) => ({ ...current, name: false })); }}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="login-phone">Телефон</label>
                  <input
                    className="form-control"
                    id="login-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder="+7 (900) 000-00-00"
                    value={form.phone}
                    aria-invalid={Boolean(errors.phone)}
                    onChange={(event) => { setForm((current) => ({ ...current, phone: normalizePhone(event.target.value) })); setErrors((current) => ({ ...current, phone: false })); }}
                    required
                  />
                </div>
                {loginError ? <div className="alert alert-danger" id="login-error" role="alert">{loginError}</div> : null}
                <button className="btn btn-primary w-100" type="submit">Войти</button>
                <p className="summary-note">Данные хранятся локально и не передаются на сервер. Выйти можно в любой момент.</p>
              </form>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageMeta
        title="Личный кабинет — Тихая нота"
        description="Заказы, записи на мастер-классы и бонусные баллы в личном кабинете «Тихой ноты»."
      />
      <div className="page-top">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'Личный кабинет' }]} />
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="account-head">
            <div>
              <span className="eyebrow">Личный кабинет</span>
              <h1>Здравствуйте, {profile.name}</h1>
              <p>{profile.phone || 'Телефон не указан'}</p>
            </div>
            <button className="btn btn-outline-primary" type="button" onClick={logout}>Выйти</button>
          </div>

          <div className="account-stats">
            <div className="account-stat"><strong>{stats.orders}</strong><span>заказов</span></div>
            <div className="account-stat"><strong>{stats.bookings}</strong><span>предстоящих записей</span></div>
            <div className="account-stat"><strong>{stats.bonuses}</strong><span>бонусных баллов</span></div>
          </div>

          <div className="nav nav-tabs account-tabs" role="tablist">
            {[
              ['orders', 'Мои заказы'],
              ['bookings', 'Мастер-классы'],
              ['bonuses', 'Бонусы'],
            ].map(([key, label]) => (
              <button
                className={`nav-link${activeTab === key ? ' active' : ''}`}
                type="button"
                role="tab"
                id={`tab-${key}-button`}
                key={key}
                aria-selected={activeTab === key}
                aria-controls={`tab-${key}`}
                onClick={() => setActiveTab(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="tab-content">
            <div className={`tab-pane fade${activeTab === 'orders' ? ' show active' : ''}`} id="tab-orders" role="tabpanel" aria-labelledby="tab-orders-button">
              <h2 className="visually-hidden">Мои заказы</h2>
              {orders.length === 0 ? (
                <div className="account-empty">
                  <p>Заказов пока нет. Выберите аромат в каталоге — и он появится здесь.</p>
                  <Link className="btn btn-outline-primary" to="/catalog">Перейти в каталог</Link>
                </div>
              ) : orders.map((order) => (
                <article className="record-card" key={order.id}>
                  <div className="record-card__media">
                    <ResponsiveImage
                      name={perfumes[order.perfumeId]?.image || 'perfume-1'}
                      widths={[360]}
                      sizes="92px"
                      alt={order.perfumeTitle}
                      width="92"
                      height="92"
                    />
                  </div>
                  <div>
                    <h3 className="record-card__title">{order.perfumeTitle}</h3>
                    <p className="record-card__meta">
                      {order.volume} мл · {formatCurrency(order.price)}<br />
                      Заказ {order.id} от {formatDate(order.createdAt.slice(0, 10))}
                    </p>
                  </div>
                  <div className="record-card__side">
                    <span className="status-badge status-badge--done">Принят</span>
                    <span className="record-card__total">{formatCurrency(order.price)}</span>
                    <div className="record-card__actions">
                      <Link className="btn btn-outline-primary" to={`/product/${order.perfumeId}`}>Оставить отзыв</Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className={`tab-pane fade${activeTab === 'bookings' ? ' show active' : ''}`} id="tab-bookings" role="tabpanel" aria-labelledby="tab-bookings-button">
              <h2 className="visually-hidden">Мастер-классы</h2>
              {bookings.length === 0 ? (
                <div className="account-empty">
                  <p>Записей на мастер-класс пока нет. Соберите свой аромат в мастерской.</p>
                  <Link className="btn btn-outline-primary" to="/order">Выбрать программу</Link>
                </div>
              ) : bookings.map((booking) => {
                const status = getBookingStatus(booking);
                const info = statusMap[status];
                return (
                  <article className="record-card" key={booking.id}>
                    <div className="record-card__media">
                      <ResponsiveImage
                        name={booking.programId === 'signature' ? 'masterclass' : 'atelier'}
                        widths={[600]}
                        sizes="92px"
                        alt={booking.programTitle}
                        width="92"
                        height="92"
                      />
                    </div>
                    <div>
                      <h3 className="record-card__title">{booking.programTitle}</h3>
                      <p className="record-card__meta">
                        {formatDate(booking.date)}, {booking.time}<br />
                        {booking.participants} {plural(booking.participants, 'участник', 'участника', 'участников')} · запись {booking.id}
                      </p>
                    </div>
                    <div className="record-card__side">
                      <span className={`status-badge ${info.className}`}>{info.label}</span>
                      <span className="record-card__total">{formatCurrency(booking.total)}</span>
                      <div className="record-card__actions">
                        {status === 'upcoming' ? (
                          <button className="btn btn-outline-primary" type="button" onClick={() => cancel(booking.id)}>Отменить</button>
                        ) : null}
                        {status === 'done' ? (
                          <Link className="btn btn-outline-primary" to="/order">Записаться снова</Link>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className={`tab-pane fade${activeTab === 'bonuses' ? ' show active' : ''}`} id="tab-bonuses" role="tabpanel" aria-labelledby="tab-bonuses-button">
              <h2 className="visually-hidden">Бонусы</h2>
              <div className="bonus-card">
                <div>
                  <h3>Баллы за покупки и мастер-классы</h3>
                  <p>Мы возвращаем 5% от суммы заказов и записей. 1 балл = 1 ₽, оплатить можно до половины покупки.</p>
                </div>
                <div className="bonus-card__points">
                  <strong>{bonus}</strong>
                  <span>баллов</span>
                </div>
              </div>
              <ul className="bonus-rules">
                <li>Баллы начисляются автоматически после оформления заказа или записи.</li>
                <li>Списать баллы можно в бутике или при подтверждении заказа по телефону.</li>
                <li>Баллы не сгорают в течение года с момента начисления.</li>
                <li>За отменённые записи баллы не начисляются.</li>
              </ul>
              <div className="d-flex flex-wrap gap-2 mt-3">
                <Link className="btn btn-primary" to="/catalog">Выбрать аромат</Link>
                <Link className="btn btn-outline-primary" to="/order">Записаться на мастер-класс</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
