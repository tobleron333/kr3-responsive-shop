import { Fragment, useEffect, useMemo, useState } from 'react';
import { Navigate, Link, useParams } from 'react-router-dom';
import Accordion from 'react-bootstrap/Accordion';
import PageMeta from '../components/PageMeta';
import Breadcrumbs from '../components/Breadcrumbs';
import ResponsiveImage from '../components/ResponsiveImage';
import ProductCard from '../components/ProductCard';
import { useOrderModal } from '../components/OrderModal';
import { useShop } from '../context/ShopContext';
import { perfumes, perfumeOrder } from '../data/perfumes';
import { formatCurrency, formatDate, plural } from '../lib/format';

const sortLabels = { new: 'Сначала новые', high: 'Сначала высокие', low: 'Сначала низкие' };

export default function ProductPage() {
  const { id } = useParams();
  const perfume = id ? perfumes[id] : null;
  const { openOrder } = useOrderModal();
  const { profile, getRating, getReviews, addReview } = useShop();

  const [volume, setVolume] = useState(50);
  const [reviewSort, setReviewSort] = useState('new');
  const [visibleReviews, setVisibleReviews] = useState(3);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewName, setReviewName] = useState(profile?.name || '');
  const [reviewText, setReviewText] = useState('');
  const [reviewErrors, setReviewErrors] = useState({});
  const [reviewSuccess, setReviewSuccess] = useState(false);

  useEffect(() => {
    if (!perfume) return undefined;
    document.body.classList.add('has-buybar');
    return () => document.body.classList.remove('has-buybar');
  }, [perfume]);

  const rating = perfume ? getRating(id) : { average: 0, count: 0, distribution: [0, 0, 0, 0, 0] };
  const reviews = useMemo(() => {
    if (!perfume) return [];
    const list = getReviews(id);
    if (reviewSort === 'high') return [...list].sort((a, b) => b.rating - a.rating);
    if (reviewSort === 'low') return [...list].sort((a, b) => a.rating - b.rating);
    return list;
  }, [id, perfume, reviewSort, getReviews]);

  if (!perfume) return <Navigate to="/catalog" replace />;

  const volumes = Object.keys(perfume.volumePrices).map(Number).sort((a, b) => a - b);
  const currentPrice = perfume.volumePrices[volume] || perfume.price;
  const similar = perfumeOrder
    .filter((item) => item !== id)
    .sort((a, b) => {
      const aSame = perfumes[a].family === perfume.family ? 0 : 1;
      const bSame = perfumes[b].family === perfume.family ? 0 : 1;
      return aSame - bSame;
    })
    .slice(0, 3);

  const visible = reviews.slice(0, visibleReviews);
  const rest = reviews.length - visible.length;
  const averageLabel = String(rating.average).replace('.', ',');

  const submitReview = (event) => {
    event.preventDefault();
    const errors = {};
    if (!reviewName.trim() || reviewName.trim().length < 2) errors.name = 'Укажите имя — минимум 2 символа.';
    if (!reviewText.trim() || reviewText.trim().length < 20) errors.text = 'Расскажите чуть подробнее — минимум 20 символов.';
    setReviewErrors(errors);
    if (Object.keys(errors).length) return;

    addReview({ perfumeId: id, name: reviewName.trim(), rating: reviewRating, text: reviewText.trim() });
    setReviewText('');
    setReviewName('');
    setReviewRating(5);
    setReviewSort('new');
    setVisibleReviews(3);
    setReviewSuccess(true);
  };

  return (
    <>
      <PageMeta
        title={`${perfume.title} — купить аромат | Тихая нота`}
        description={`${perfume.title} — ${perfume.familyLabel.toLowerCase()} аромат от мастерской «Тихая нота». ${perfume.subtitle}`}
      />

      <div className="page-top">
        <div className="container">
          <Breadcrumbs items={[
            { label: 'Главная', to: '/' },
            { label: 'Каталог', to: '/catalog' },
            { label: perfume.title },
          ]} />
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="product-layout">
            <div className="product-media">
              <ResponsiveImage
                name={perfume.image}
                widths={[360, 720]}
                sizes="(max-width: 991px) 90vw, 45vw"
                alt={`Аромат «${perfume.title}»`}
                width="720"
                height="900"
                loading="eager"
              />
              {perfume.badge ? <span className={`badge ${perfume.badgeClass} product-card__badge`}>{perfume.badge}</span> : null}
            </div>

            <div className="product-info">
              <span className="eyebrow">{perfume.familyLabel} · {perfume.intensityLabel} · {perfume.seasonLabel}</span>
              <h1 className="product-title">{perfume.title}</h1>
              <p className="product-subtitle">{perfume.subtitle}</p>

              <div className="product-rating">
                <span className="rating">
                  <span className="stars" aria-hidden="true"><span className="stars__fill" style={{ width: `${rating.count ? (rating.average / 5) * 100 : 0}%` }} /></span>
                  <span className="rating__count">
                    {rating.count ? `${averageLabel} · ${rating.count} ${plural(rating.count, 'отзыв', 'отзыва', 'отзывов')}` : 'Пока нет отзывов'}
                  </span>
                </span>
                <button
                  className="product-rating__link"
                  type="button"
                  onClick={() => document.getElementById('reviews')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Читать отзывы
                </button>
              </div>

              <p className="product-price">
                <span>{formatCurrency(currentPrice)}</span>
                <small>/ {volume} мл</small>
              </p>

              <p className="product-description">{perfume.description}</p>

              <div className="volume-switch">
                {volumes.map((value) => (
                  <button
                    className={`volume-option${volume === value ? ' is-active' : ''}`}
                    type="button"
                    key={value}
                    aria-pressed={volume === value}
                    onClick={() => setVolume(value)}
                  >
                    {value} мл — {formatCurrency(perfume.volumePrices[value])}
                  </button>
                ))}
              </div>

              <div className="product-actions">
                <button className="btn btn-primary btn-lg" type="button" onClick={() => openOrder(id, volume, currentPrice)}>
                  Купить флакон
                </button>
                <Link className="btn btn-outline-primary btn-lg" to="/order?program=signature">Собрать свой аромат</Link>
              </div>

              <ul className="product-meta">
                <li><span>Концентрация</span><span>{perfume.concentration}</span></li>
                <li><span>Стойкость</span><span>{perfume.longevity}</span></li>
                <li><span>Шлейф</span><span>{perfume.sillage}</span></li>
                <li><span>Год выпуска</span><span>{perfume.year}</span></li>
              </ul>

              <div className="warning-note">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3 2.5 20h19L12 3Z" />
                  <path d="M12 9v5M12 17.2v.1" />
                </svg>
                <span>{perfume.warning}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="notesTitle">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Композиция</span>
              <h2 className="section-title" id="notesTitle">Пирамида нот</h2>
            </div>
            <p className="section-lead mb-0">Аромат раскрывается в три этапа: от первого вдоха до базы, которая остаётся на коже дольше всего.</p>
          </div>
          <div className="notes-grid">
            {[
              ['I', 'Верхние ноты', perfume.notes.top],
              ['II', 'Сердце', perfume.notes.heart],
              ['III', 'База', perfume.notes.base],
            ].map(([index, title, value]) => (
              <div className="note-card" key={index}>
                <span className="note-card__index">{index}</span>
                <h3 className="note-card__title">{title}</h3>
                <p className="note-card__value">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="storyTitle">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-12 col-lg-6">
              <span className="eyebrow">История</span>
              <h2 className="section-title" id="storyTitle">Как он появился</h2>
              <p className="lead-text">{perfume.story}</p>
              <p className="text-muted">Наносите на запястья и шею с расстояния 15–20 см. Не растирайте: так композиция раскрывается постепенно и живёт дольше.</p>
            </div>
            <div className="col-12 col-lg-6">
              <table className="specs">
                <caption className="visually-hidden">Характеристики аромата</caption>
                <tbody>
                  {[
                    ['Семейство', perfume.familyLabel],
                    ['Интенсивность', perfume.intensityLabel],
                    ['Сезон', perfume.seasonLabel],
                    ['Концентрация', perfume.concentration],
                    ['Стойкость', perfume.longevity],
                    ['Шлейф', perfume.sillage],
                    ['Год выпуска', perfume.year],
                    ['Объём', `${volumes.join(' / ')} мл`],
                  ].map(([label, value]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td data-label={label}>{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <ProductFaq />

      <section className="section" id="reviews" aria-labelledby="reviewsTitle">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Отзывы</span>
              <h2 className="section-title" id="reviewsTitle">Что говорят гости</h2>
            </div>
            <p className="section-lead mb-0">Отзывы оставляют покупатели после покупки или мастер-класса. Новые отзывы сохраняются в вашем браузере.</p>
          </div>

          <div className="reviews-layout">
            <div className="reviews-summary">
              <div className="reviews-summary__score">
                <strong>{rating.count ? averageLabel : '—'}</strong>
                <span>из 5</span>
              </div>
              <div className="stars" aria-hidden="true">
                <span className="stars__fill" style={{ width: `${rating.count ? (rating.average / 5) * 100 : 0}%` }} />
              </div>
              <p className="reviews-summary__count">{rating.count} {plural(rating.count, 'отзыв', 'отзыва', 'отзывов')}</p>
              <ul className="rating-bars">
                {[5, 4, 3, 2, 1].map((stars) => {
                  const count = rating.distribution[stars - 1] || 0;
                  const percent = rating.count ? Math.round((count / rating.count) * 100) : 0;
                  const labels = { 5: '5 звёзд', 4: '4 звезды', 3: '3 звезды', 2: '2 звезды', 1: '1 звезда' };
                  return (
                    <li className="rating-bar" key={stars}>
                      <span>{labels[stars]}</span>
                      <span className="rating-bar__track"><span className="rating-bar__fill" style={{ width: `${percent}%` }} /></span>
                      <span>{count}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div>
              <div className="reviews-list-head">
                <h3>Отзывы покупателей</h3>
                <div>
                  <label className="visually-hidden" htmlFor="review-sort">Сортировка отзывов</label>
                  <select
                    className="form-select"
                    id="review-sort"
                    value={reviewSort}
                    onChange={(event) => setReviewSort(event.target.value)}
                  >
                    {Object.entries(sortLabels).map(([value, label]) => (
                      <option value={value} key={value}>{label}</option>
                    ))}
                  </select>
                </div>
              </div>

              {visible.length === 0 ? (
                <p className="reviews-empty">Отзывов пока нет. Станьте первым, кто расскажет об этом аромате.</p>
              ) : (
                visible.map((review) => (
                  <article className="review-card" key={review.id}>
                    <div className="review-card__head">
                      <span className="review-avatar" aria-hidden="true">{review.name.trim().charAt(0).toUpperCase()}</span>
                      <h4 className="review-card__name">{review.name}</h4>
                      {review.verified ? <span className="verified-badge">✓ Проверенный покупатель</span> : null}
                      <time className="review-card__date" dateTime={review.date}>{formatDate(review.date)}</time>
                    </div>
                    <div className="review-card__stars" aria-label={`Оценка ${review.rating} из 5`}>
                      <span className="stars" aria-hidden="true"><span className="stars__fill" style={{ width: `${(review.rating / 5) * 100}%` }} /></span>
                    </div>
                    <p className="review-card__text">{review.text}</p>
                  </article>
                ))
              )}

              <button
                className="btn btn-outline-primary reviews-more"
                type="button"
                hidden={rest <= 0}
                onClick={() => setVisibleReviews((value) => value + 3)}
              >
                Показать ещё {rest > 0 ? `${rest} ${plural(rest, 'отзыв', 'отзыва', 'отзывов')}` : ''}
              </button>
            </div>
          </div>

          <form className="review-form-card" onSubmit={submitReview} noValidate>
            <h3>Оставить отзыв</h3>
            <p>Расскажите, как аромат раскрылся на вашей коже. Это поможет другим выбрать.</p>
            {reviewSuccess ? (
              <div className="success-message is-visible" role="status">Спасибо! Отзыв опубликован и сохранён в вашем браузере.</div>
            ) : null}

            <div className="mb-3">
              <span className="form-label d-block">Оценка</span>
              <div className="star-input" role="radiogroup" aria-label="Оценка аромата">
                {[5, 4, 3, 2, 1].map((value) => (
                  <Fragment key={value}>
                    <input
                      type="radio"
                      id={`star-${value}`}
                      name="review-rating"
                      value={value}
                      checked={reviewRating === value}
                      onChange={() => setReviewRating(value)}
                    />
                    <label htmlFor={`star-${value}`} aria-label={`${value} ${plural(value, 'звезда', 'звезды', 'звёзд')}`}>★</label>
                  </Fragment>
                ))}
              </div>
            </div>

            <div className="row g-3">
              <div className="col-12 col-md-6">
                <label className="form-label" htmlFor="review-name">Имя</label>
                <input
                  className="form-control"
                  id="review-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Как вас подписать"
                  value={reviewName}
                  aria-invalid={Boolean(reviewErrors.name)}
                  aria-describedby={reviewErrors.name ? 'review-name-error' : undefined}
                  onChange={(event) => { setReviewName(event.target.value); setReviewSuccess(false); }}
                  required
                />
                {reviewErrors.name ? <div className="field-error is-visible" id="review-name-error" role="alert">{reviewErrors.name}</div> : null}
              </div>
            </div>

            <div className="mt-3 mb-3">
              <label className="form-label" htmlFor="review-text">Отзыв</label>
              <textarea
                className="form-control"
                id="review-text"
                rows="4"
                placeholder="Например: аромат раскрылся через 20 минут, держится весь день..."
                value={reviewText}
                aria-invalid={Boolean(reviewErrors.text)}
                aria-describedby={reviewErrors.text ? 'review-text-error' : undefined}
                onChange={(event) => { setReviewText(event.target.value); setReviewSuccess(false); }}
                required
              />
              {reviewErrors.text ? <div className="field-error is-visible" id="review-text-error" role="alert">{reviewErrors.text}</div> : null}
            </div>

            <button className="btn btn-primary" type="submit">Опубликовать отзыв</button>
            <p className="summary-note">Отзыв сохранится в этом браузере и сразу появится в списке.</p>
          </form>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="similarTitle">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Рядом</span>
              <h2 className="section-title" id="similarTitle">Похожие ароматы</h2>
            </div>
            <Link className="section-link" to="/catalog">
              Весь каталог
              <svg className="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M1 8h13M10 3l5 5-5 5" /></svg>
            </Link>
          </div>
          <div className="products-grid">
            {similar.map((similarId) => (
              <ProductCard key={similarId} id={similarId} perfume={perfumes[similarId]} onOrder={openOrder} />
            ))}
          </div>
        </div>
      </section>

      <div className="sticky-buybar" aria-label="Быстрая покупка">
        <div className="sticky-buybar__price">
          <strong>{formatCurrency(currentPrice)}</strong>
          <span>{volume} мл</span>
        </div>
        <button className="btn btn-primary" type="button" onClick={() => openOrder(id, volume, currentPrice)}>
          Купить
        </button>
      </div>
    </>
  );
}

function ProductFaq() {
  return (
    <section className="section section--soft" aria-labelledby="productFaqTitle">
      <div className="container">
        <div className="row g-4 g-lg-5">
          <div className="col-12 col-lg-4">
            <span className="eyebrow">Перед покупкой</span>
            <h2 className="section-title" id="productFaqTitle">Частые вопросы</h2>
            <p className="section-lead">Не нашли ответ? Напишите на <a href="mailto:hello@quietnote.ru">hello@quietnote.ru</a> или загляните в бутик.</p>
          </div>
          <div className="col-12 col-lg-8">
            <Accordion defaultActiveKey="0" id="productFaq">
              <Accordion.Item eventKey="0">
                <Accordion.Header>Можно ли сначала попробовать?</Accordion.Header>
                <Accordion.Body>Да. В бутиках бесплатно наливают пробники на кожу, а набор из пяти ароматов по 2 мл стоит 1 200 ₽. Стоимость набора засчитывается в покупку полного флакона в течение месяца.</Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="1">
                <Accordion.Header>Почему у аромата несколько объёмов?</Accordion.Header>
                <Accordion.Body>Флакон 50 мл удобно носить с собой, 100 мл выгоднее по цене за миллилитр. Формула одинаковая — отличается только объём и стоимость.</Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="2">
                <Accordion.Header>Есть ли аллергены в составе?</Accordion.Header>
                <Accordion.Body>В каждом аромате есть натуральные эфирные масла — они могут вызывать индивидуальную реакцию. Полный состав указан на флаконе, а предупреждение — в карточке аромата. При чувствительной коже сначала сделайте тест.</Accordion.Body>
              </Accordion.Item>
              <Accordion.Item eventKey="3">
                <Accordion.Header>Как хранить флакон?</Accordion.Header>
                <Accordion.Body>Вдали от прямого солнца и тепла, желательно в оригинальной коробке. Так композиция останется стабильной 3–5 лет после вскрытия.</Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
