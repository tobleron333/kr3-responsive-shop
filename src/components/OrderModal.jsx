import { createContext, useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Modal from 'react-bootstrap/Modal';
import { perfumes } from '../data/perfumes';
import { useShop } from '../context/ShopContext';
import { formatCurrency } from '../lib/format';
import { imageUrl } from '../lib/assets';
import { normalizePhone, isPhoneValid } from '../lib/phone';

const OrderModalContext = createContext(null);

export function OrderModalProvider({ children }) {
  const [selection, setSelection] = useState(null);

  const openOrder = (perfumeId, volume = 50, price) => {
    const perfume = perfumes[perfumeId];
    if (!perfume) return;
    const selectedVolume = Number(volume) || 50;
    const selectedPrice = Number(price) || perfume.volumePrices[selectedVolume] || perfume.price;
    setSelection({ id: perfumeId, perfume, volume: selectedVolume, price: selectedPrice });
  };

  const closeOrder = () => setSelection(null);

  return (
    <OrderModalContext.Provider value={{ openOrder }}>
      {children}
      {selection ? (
        <OrderModal selection={selection} onClose={closeOrder} />
      ) : null}
    </OrderModalContext.Provider>
  );
}

export const useOrderModal = () => {
  const context = useContext(OrderModalContext);
  if (!context) throw new Error('useOrderModal должен использоваться внутри OrderModalProvider');
  return context;
};

function OrderModal({ selection, onClose }) {
  const { profile, addOrder, saveProfile } = useShop();
  const [form, setForm] = useState({ name: '', phone: '', comment: '' });
  const [errors, setErrors] = useState({});
  const [orderNumber, setOrderNumber] = useState(null);

  useEffect(() => {
    setForm({
      name: profile?.name || '',
      phone: profile?.phone || '',
      comment: '',
    });
    setErrors({});
    setOrderNumber(null);
  }, [selection]);

  const setField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: '' }));
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Укажите имя — минимум 2 символа.';
    }
    if (!isPhoneValid(form.phone)) {
      nextErrors.phone = 'Телефон в формате +7 (900) 000-00-00.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    const order = addOrder({
      perfumeId: selection.id,
      perfumeTitle: selection.perfume.title,
      volume: selection.volume,
      price: selection.price,
      name: form.name.trim(),
      phone: form.phone,
      comment: form.comment.trim(),
    });
    saveProfile({
      name: form.name.trim(),
      phone: form.phone,
      email: profile?.email || '',
    });
    setOrderNumber(order.id);
  };

  return (
    <Modal
      show
      onHide={onClose}
      centered
      aria-labelledby="order-modal-title"
      contentClassName="order-modal-content"
    >
      <Modal.Header closeButton closeLabel="Закрыть">
        <Modal.Title id="order-modal-title">
          {orderNumber ? 'Заказ принят' : 'Оформление заказа'}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <div className="order-product">
          <img
            src={imageUrl(selection.perfume.image, 360)}
            alt={selection.perfume.title}
            width="72"
            height="90"
            loading="lazy"
          />
          <div>
            <strong>{selection.perfume.title}</strong>
            <span>{selection.volume} мл · {formatCurrency(selection.price)}</span>
          </div>
        </div>

        {orderNumber ? (
          <>
            <div className="success-message is-visible">
              Заказ <strong>{orderNumber}</strong> принят. Мы свяжемся с вами, чтобы подтвердить объём и доставку.
              Следить за статусом можно в <Link to="/account" onClick={onClose}>личном кабинете</Link>.
            </div>
            <button className="btn btn-primary w-100 mt-3" type="button" onClick={onClose}>
              Понятно
            </button>
          </>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="mb-3">
              <label className="form-label" htmlFor="order-name">Имя</label>
              <input
                className="form-control"
                id="order-name"
                name="name"
                type="text"
                autoComplete="given-name"
                placeholder="Как к вам обращаться"
                value={form.name}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'order-name-error' : undefined}
                onChange={(event) => setField('name', event.target.value)}
                required
              />
              {errors.name ? (
                <div className="field-error is-visible" id="order-name-error" role="alert">{errors.name}</div>
              ) : null}
            </div>
            <div className="mb-3">
              <label className="form-label" htmlFor="order-phone">Телефон</label>
              <input
                className="form-control"
                id="order-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+7 (900) 000-00-00"
                value={form.phone}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'order-phone-error' : undefined}
                onChange={(event) => setField('phone', normalizePhone(event.target.value))}
                required
              />
              {errors.phone ? (
                <div className="field-error is-visible" id="order-phone-error" role="alert">{errors.phone}</div>
              ) : null}
            </div>
            <div className="mb-4">
              <label className="form-label" htmlFor="order-comment">Комментарий</label>
              <textarea
                className="form-control"
                id="order-comment"
                name="comment"
                rows="3"
                placeholder="Например, нужен пробник перед покупкой"
                value={form.comment}
                onChange={(event) => setField('comment', event.target.value)}
              />
            </div>
            <button className="btn btn-primary w-100" type="submit">Подтвердить заказ</button>
            <p className="summary-note">Оплата при получении или в бутике. Отправим подтверждение по телефону.</p>
          </form>
        )}
      </Modal.Body>
    </Modal>
  );
}
