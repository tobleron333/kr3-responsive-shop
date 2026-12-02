export const formatCurrency = (value) =>
  `${new Intl.NumberFormat('ru-RU').format(Math.round(value))} ₽`;

export const todayISO = () => {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  return new Date(now.getTime() - offset * 60000).toISOString().slice(0, 10);
};

export const addDaysISO = (iso, days) => {
  const date = new Date(`${iso}T12:00:00`);
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
};

export const formatDate = (iso) => {
  if (!iso) return '—';
  return new Date(`${iso}T12:00:00`).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

export const formatShortDate = (iso) => {
  if (!iso) return '—';
  return new Date(`${iso}T12:00:00`).toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'short',
  });
};

export const plural = (count, one, few, many) => {
  const n = Math.abs(count) % 100;
  const n1 = n % 10;
  if (n > 10 && n < 20) return many;
  if (n1 > 1 && n1 < 5) return few;
  if (n1 === 1) return one;
  return many;
};

const pad = (value) => String(value).padStart(2, '0');

export const randomCode = (prefix) => {
  const number = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${pad(new Date().getMonth() + 1)}${number}`;
};
