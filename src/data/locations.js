export const locations = [
  {
    id: 'pokrovka',
    name: 'Покровка',
    address: 'ул. Покровка, 17, 2-й этаж',
    metro: 'м. Чистые пруды / Китай-город',
    hours: 'Ежедневно 11:00–22:00',
    lat: '55.7596',
    lon: '37.6474',
    note: 'Флагманский бутик и мастерская',
  },
  {
    id: 'nikitskaya',
    name: 'Никитская',
    address: 'ул. Большая Никитская, 12',
    metro: 'м. Арбатская / Библиотека им. Ленина',
    hours: 'Ежедневно 12:00–22:00',
    lat: '55.7562',
    lon: '37.6052',
    note: 'Бутик и дегустации',
  },
  {
    id: 'artplay',
    name: 'Артплей',
    address: 'ул. Нижняя Сыромятническая, 10, стр. 9',
    metro: 'м. Курская / Чкаловская',
    hours: 'Ежедневно 12:00–21:00',
    lat: '55.7523',
    lon: '37.6656',
    note: 'Бутик и дегустации',
  },
];

export const mapSrc = (location) =>
  `https://yandex.ru/map-widget/v1/?ll=${location.lon}%2C${location.lat}&z=16&pt=${location.lon},${location.lat},pm2rdm&l=map`;
