import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';
import PageMeta from '../components/PageMeta';
import Breadcrumbs from '../components/Breadcrumbs';
import { useShop } from '../context/ShopContext';
import { programs, programOrder, timeSlots } from '../data/perfumes';
import { addDaysISO, formatCurrency, formatDate, plural, todayISO } from '../lib/format';
import { normalizePhone, isPhoneValid } from '../lib/phone';

export default function OrderPage() {
  const { profile, bookings, addBooking, saveProfile } = useShop();
  const [searchParams] = useSearchParams();
  const queryProgram = searchParams.get('program');
  const initialProgram = programs[queryProgram] ? queryProgram : 'signature';

  const [programId, setProgramId] = useState(initialProgram);
  const [date, setDate] = useState(addDaysISO(todayISO(), 1));
  const [time, setTime] = useState('');
  const [participants, setParticipants] = useState(programs[initialProgram].minPeople);
  const [form, setForm] = useState({ name: '', phone: '', email: '', comment: '', agree: false });
  const [errors, setErrors] = useState([]);
  const [booking, setBooking] = useState(null);

  const program = programs[programId];

  useEffect(() => {
    if (!profile) return;
    setForm((current) => ({
      ...current,
      name: current.name || profile.name || '',
      phone: current.phone || profile.phone || '',
      email: current.email || profile.email || '',
    }));
  }, [profile]);

  const busySlots = useMemo(() => {
    const isBusy = (slot) => {
      const seed = `${date}-${program.title}-${slot}`;
      let hash = 0;
      for (let index = 0; index < seed.length; index += 1) {
        hash = (hash * 31 + seed.charCodeAt(index)) % 997;
      }
      if (hash % 5 === 0) return true;
      return bookings.some((item) => !item.cancelled && item.date === date && item.time === slot);
    };
    const busy = new Set();
    timeSlots.forEach((slot) => { if (isBusy(slot)) busy.add(slot); });
    return busy;
  }, [date, program.title, bookings]);

  const total = program.price * participants;

  const selectProgram = (value) => {
    const next = programs[value];
    setProgramId(value);
    setParticipants((current) => Math.min(Math.max(current, next.minPeople), next.maxPeople));
    setTime('');
  };

  const changeDate = (value) => {
    setDate(value);
    setTime('');
  };

  const changeParticipants = (value) => {
    setParticipants(Number(value));
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = [];
    if (!date) nextErrors.push('Выберите дату мастер-класса.');
    if (!time) nextErrors.push('Выберите свободное время.');
    if (!form.name.trim() || form.name.trim().length < 2) nextErrors.push('Укажите имя — минимум 2 символа.');
    if (!isPhoneValid(form.phone)) nextErrors.push('Телефон в формате +7 (900) 000-00-00.');
    if (!form.agree) nextErrors.push('Нужно согласие на обработку данных.');
    setErrors(nextErrors);
    if (nextErrors.length) {
      document.getElementById('booking-error')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const record = addBooking({
      programId,
      programTitle: program.title,
      date,
      time,
      participants,
      total,
      name: form.name.trim(),
      phone: form.phone,
      email: form.email.trim(),
      comment: form.comment.trim(),
    });
    saveProfile({ name: form.name.trim(), phone: form.phone, email: form.email.trim() });
    setErrors([]);
    setBooking(record);
    setForm((current) => ({ ...current, agree: false, comment: '' }));
    setTime('');
    setDate(addDaysISO(todayISO(), 1));
    setParticipants(program.minPeople);
  };

  return (
    <>
      <PageMeta
        title="Мастер-классы — записаться | Тихая нота"
        description="Мастер-классы «Тихой ноты»: соберите свой аромат за 90 минут, парфюм для двоих или ароматическую свечу. Выберите дату и свободное время онлайн."
      />

      <div className="page-top">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'Мастер-классы' }]} />
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="row align-items-end g-3 mb-4 mb-lg-5">
            <div className="col-12 col-lg-7">
              <span className="eyebrow">Мастерская</span>
              <h1 className="section-title">Соберите аромат,<br />которого ещё нет</h1>
            </div>
            <div className="col-12 col-lg-5">
              <p className="section-lead mb-0">Выберите программу, дату и свободное время. Всё остальное — работа парфюмера и вашей интуиции.</p>
            </div>
          </div>

          <div className="booking-layout">
            <div>
              <form id="booking-form" onSubmit={submit} noValidate>
                <div className="booking-panel">
                  <h2 className="booking-panel__title"><span>01</span> Программа</h2>
                  <label className="form-label" htmlFor="booking-program">Мастер-класс</label>
                  <select className="form-select" id="booking-program" value={programId} onChange={(event) => selectProgram(event.target.value)}>
                    {programOrder.map((id) => (
                      <option value={id} key={id}>{programs[id].title} — {formatCurrency(programs[id].price)}</option>
                    ))}
                  </select>
                  <p className="form-text mt-2">{formatCurrency(program.price)} за участника · {program.duration} минут</p>
                  <div className="program-details">
                    <p>{program.description}</p>
                    <ul>
                      {program.includes.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                </div>

                <div className="booking-panel">
                  <h2 className="booking-panel__title"><span>02</span> Дата и время</h2>
                  <div className="row g-3 mb-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label" htmlFor="booking-date">Дата</label>
                      <input
                        className="form-control"
                        id="booking-date"
                        type="date"
                        min={todayISO()}
                        value={date}
                        onChange={(event) => changeDate(event.target.value)}
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label" htmlFor="booking-participants">Участники</label>
                      <select
                        className="form-select"
                        id="booking-participants"
                        value={participants}
                        onChange={(event) => changeParticipants(event.target.value)}
                      >
                        {Array.from({ length: program.maxPeople - program.minPeople + 1 }, (_, index) => program.minPeople + index).map((count) => (
                          <option value={count} key={count}>{count} {plural(count, 'участник', 'участника', 'участников')}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <span className="form-label d-block">Свободное время</span>
                  <div className="slot-grid" aria-live="polite">
                    {timeSlots.map((slot) => (
                      <button
                        className={`slot-btn${time === slot ? ' is-selected' : ''}`}
                        type="button"
                        key={slot}
                        disabled={busySlots.has(slot)}
                        aria-pressed={time === slot}
                        aria-label={`${slot} — ${busySlots.has(slot) ? 'занято' : 'свободно'}`}
                        onClick={() => setTime(slot)}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                  <p className="form-text mt-2">Время указано по Москве. Занятые слоты недоступны для выбора.</p>
                </div>

                <div className="booking-panel">
                  <h2 className="booking-panel__title"><span>03</span> Контакты</h2>
                  <div className="row g-3">
                    <div className="col-12 col-md-6">
                      <label className="form-label" htmlFor="booking-name">Имя</label>
                      <input
                        className="form-control"
                        id="booking-name"
                        type="text"
                        autoComplete="given-name"
                        placeholder="Как к вам обращаться"
                        value={form.name}
                        onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                        required
                      />
                    </div>
                    <div className="col-12 col-md-6">
                      <label className="form-label" htmlFor="booking-phone">Телефон</label>
                      <input
                        className="form-control"
                        id="booking-phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="+7 (900) 000-00-00"
                        value={form.phone}
                        onChange={(event) => setForm((current) => ({ ...current, phone: normalizePhone(event.target.value) }))}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label" htmlFor="booking-email">E-mail</label>
                      <input
                        className="form-control"
                        id="booking-email"
                        type="email"
                        autoComplete="email"
                        placeholder="example@mail.ru"
                        value={form.email}
                        onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label" htmlFor="booking-comment">Комментарий</label>
                      <textarea
                        className="form-control"
                        id="booking-comment"
                        rows="3"
                        placeholder="Аллергии, повод, пожелания по аромату"
                        value={form.comment}
                        onChange={(event) => setForm((current) => ({ ...current, comment: event.target.value }))}
                      />
                    </div>
                  </div>

                  <div className="form-check mt-3 mb-3">
                    <input
                      className="form-check-input"
                      id="booking-agree"
                      type="checkbox"
                      checked={form.agree}
                      onChange={(event) => setForm((current) => ({ ...current, agree: event.target.checked }))}
                      required
                    />
                    <label className="form-check-label" htmlFor="booking-agree">Согласен на обработку персональных данных</label>
                  </div>

                  {errors.length ? (
                    <div className="alert alert-danger" id="booking-error" role="alert">
                      {errors.map((error) => <div key={error}>{error}</div>)}
                    </div>
                  ) : null}

                  <button className="btn btn-primary btn-lg w-100" type="submit">Записаться</button>
                  <p className="summary-note text-center">Оплата на месте картой или наличными. Отменить запись можно в личном кабинете.</p>
                </div>
              </form>
            </div>

            <aside className="booking-summary" aria-labelledby="summaryTitle">
              <h2 className="booking-summary__title" id="summaryTitle">Ваша запись</h2>
              <ul className="summary-list">
                <li><span>Программа</span><span>{program.title}</span></li>
                <li><span>Дата</span><span>{formatDate(date)}</span></li>
                <li><span>Время</span><span>{time || 'Не выбрано'}</span></li>
                <li><span>Участники</span><span>{participants} {plural(participants, 'участник', 'участника', 'участников')}</span></li>
              </ul>
              <div className="summary-total">
                <span>Итого</span>
                <strong>{formatCurrency(total)}</strong>
              </div>
              <p className="summary-note">Материалы и флакон уже включены в стоимость. Если платите сертификатом — напишите об этом в комментарии.</p>
              <hr className="divider my-3" />
              <ul className="summary-list mb-0">
                <li><span>Длительность</span><span>{program.duration} минут</span></li>
                <li><span>Место</span><span>Покровка, 17</span></li>
                <li><span>Отмена</span><span>бесплатно за 24 часа</span></li>
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="howTitle">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Как это проходит</span>
              <h2 className="section-title" id="howTitle">Три шага до своего аромата</h2>
            </div>
            <p className="section-lead mb-0">Опыт не нужен: парфюмер объясняет ноты и помогает с дозировками.</p>
          </div>
          <div className="steps-grid">
            {[
              ['01', 'Знакомство', 'Слушаем 5–7 ключевых нот и выбираем направление: свежее, тёплое, древесное или гурманское.'],
              ['02', 'Сборка', 'Смешиваем ингредиенты по формуле. Парфюмер подсказывает, что усиливает шлейф, а что делает аромат тише.'],
              ['03', 'Флакон', 'Переливаем композицию в флакон 30 мл, подписываем его вашим именем и записываем формулу, чтобы повторить.'],
            ].map(([num, title, text]) => (
              <article className="step-card" key={num}>
                <span className="step-card__num">{num}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Modal show={Boolean(booking)} onHide={() => setBooking(null)} centered aria-labelledby="booking-modal-title">
        <Modal.Header closeButton closeLabel="Закрыть">
          <Modal.Title id="booking-modal-title">Запись оформлена</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <span className="eyebrow">Номер записи</span>
          <p className="product-price mb-3"><span>{booking?.id}</span></p>
          {booking ? (
            <ul className="summary-list">
              <li><span>Программа</span><span>{booking.programTitle}</span></li>
              <li><span>Дата</span><span>{formatDate(booking.date)}</span></li>
              <li><span>Время</span><span>{booking.time}</span></li>
              <li><span>Участники</span><span>{booking.participants} {plural(booking.participants, 'человек', 'человека', 'человек')}</span></li>
            </ul>
          ) : null}
          <div className="summary-total">
            <span>Итого</span>
            <strong>{booking ? formatCurrency(booking.total) : ''}</strong>
          </div>
          <p className="summary-note mb-0">Запись сохранена в браузере и уже видна в личном кабинете. Если планы изменятся — отмените её там же.</p>
        </Modal.Body>
        <Modal.Footer>
          <Link className="btn btn-primary" to="/account" onClick={() => setBooking(null)}>Личный кабинет</Link>
          <button className="btn btn-secondary" type="button" onClick={() => setBooking(null)}>Понятно</button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
