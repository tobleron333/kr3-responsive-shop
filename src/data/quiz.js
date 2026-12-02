export const quizQuestions = [
  {
    id: 'occasion',
    title: 'Для какого момента выбираете аромат?',
    options: [
      { value: 'daily', title: 'На каждый день', desc: 'Комфортный и ненавязчивый', explain: 'на каждый день' },
      { value: 'office', title: 'Для работы', desc: 'Сдержанный, чтобы не мешать', explain: 'для работы и встреч' },
      { value: 'evening', title: 'Для вечера', desc: 'Свидание или ужин', explain: 'для вечера' },
      { value: 'special', title: 'Для особого случая', desc: 'Хочется запомниться', explain: 'для особого случая' },
    ],
  },
  {
    id: 'mood',
    title: 'Какое настроение вам ближе?',
    options: [
      { value: 'calm', title: 'Тишина и покой', desc: 'Мягкие, пудровые ноты', explain: 'тишины и покоя' },
      { value: 'bright', title: 'Свежесть и энергия', desc: 'Цитрус, зелень, воздух', explain: 'свежести и энергии' },
      { value: 'mystery', title: 'Загадка и глубина', desc: 'Смолы, кожа, специи', explain: 'загадки и глубины' },
      { value: 'warm', title: 'Тепло и уют', desc: 'Мёд, дерево, амбра', explain: 'тепла и уюта' },
    ],
  },
  {
    id: 'family',
    title: 'Какие ноты вам нравятся?',
    options: [
      { value: 'woody', title: 'Дерево и смолы', desc: 'Кедр, сандал, ладан', explain: 'древесные ноты' },
      { value: 'floral', title: 'Цветы и пудра', desc: 'Роза, ирис, ромашка', explain: 'цветочные ноты' },
      { value: 'citrus', title: 'Цитрус и травы', desc: 'Мандарин, бергамот, чай', explain: 'цитрусовые ноты' },
      { value: 'gourmand', title: 'Мёд и ваниль', desc: 'Тёплые гурманские аккорды', explain: 'гурманские ноты' },
      { value: 'chypre', title: 'Мох и кожа', desc: 'Шипровые, взрослые ароматы', explain: 'шипровые ноты' },
    ],
  },
  {
    id: 'intensity',
    title: 'Насколько заметным должен быть аромат?',
    options: [
      { value: 'light', title: 'Едва уловимый', desc: 'Слышно только близко', explain: 'лёгкий шлейф' },
      { value: 'medium', title: 'Умеренный', desc: 'Заметен, но не громкий', explain: 'умеренный шлейф' },
      { value: 'rich', title: 'Насыщенный', desc: 'Оставляет след в комнате', explain: 'насыщенный шлейф' },
    ],
  },
];
