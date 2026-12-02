import { Link } from 'react-router-dom';
import Carousel from 'react-bootstrap/Carousel';
import Accordion from 'react-bootstrap/Accordion';
import PageMeta from '../components/PageMeta';
import ResponsiveImage from '../components/ResponsiveImage';
import ProductCard from '../components/ProductCard';
import { perfumes } from '../data/perfumes';
import { useOrderModal } from '../components/OrderModal';

const slides = [
  {
    image: 'hero-1',
    badge: 'Фирменный',
    badgeClass: 'bg-info',
    title: 'Тихая нота',
    meta: 'Древесный · 9 800 ₽ · 50 мл',
  },
  {
    image: 'hero-2',
    badge: 'Лимитированная серия',
    badgeClass: 'bg-danger',
    title: 'Бархатный август',
    meta: 'Цветочный · 12 900 ₽ · 50 мл',
  },
  {
    image: 'hero-3',
    badge: 'Хит',
    badgeClass: 'bg-warning',
    title: 'Тёмный мёд',
    meta: 'Гурманский · 14 900 ₽ · 50 мл',
  },
];

const popular = ['paper-smoke', 'velvet-august', 'quiet-note'];

export default function HomePage() {
  const { openOrder } = useOrderModal();

  return (
    <>
      <PageMeta
        title="Тихая нота — парфюмерная мастерская и бутик в Москве"
        description="«Тихая нота» — парфюмерная мастерская и бутик в Москве. Девять авторских ароматов, мастер-классы по созданию парфюма и подарочные сертификаты."
      />

      <section className="hero">
        <div className="container">
          <div className="row align-items-center g-4 g-lg-5">
            <div className="col-12 col-lg-6">
              <span className="eyebrow hero-eyebrow">Парфюмерная мастерская · Москва</span>
              <h1 className="display-title">
                Аромат,<br />который <span className="accent">помнит</span> вас
              </h1>
              <p className="hero-subtitle">
                Девять авторских композиций, собственная лаборатория и мастер-классы,
                где вы собираете парфюм под себя. Не просто запах — ваша тихая нота.
              </p>
              <div className="hero-actions">
                <Link className="btn btn-primary btn-lg" to="/catalog">Выбрать аромат</Link>
                <Link className="btn btn-outline-primary btn-lg" to="/order">Записаться на мастер-класс</Link>
              </div>
              <div className="hero-stats">
                <div><strong>9</strong><span>авторских ароматов</span></div>
                <div><strong>3</strong><span>бутика в Москве</span></div>
                <div><strong>90</strong><span>минут на мастер-класс</span></div>
              </div>
            </div>

            <div className="col-12 col-lg-6">
              <Carousel
                id="heroCarousel"
                className="hero-carousel"
                interval={4500}
                pause={false}
                indicators
                controls
                prevLabel="Предыдущий аромат"
                nextLabel="Следующий аромат"
                aria-label="Ароматы «Тихой ноты»"
              >
                {slides.map((slide, index) => (
                  <Carousel.Item key={slide.image}>
                    <ResponsiveImage
                      name={slide.image}
                      widths={[360, 720]}
                      sizes="(max-width: 991px) 90vw, 45vw"
                      alt={`Флакон аромата «${slide.title}»`}
                      width="720"
                      height="900"
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                    <Carousel.Caption>
                      <span className={`badge ${slide.badgeClass}`}>{slide.badge}</span>
                      <h2>{slide.title}</h2>
                      <p>{slide.meta}</p>
                    </Carousel.Caption>
                  </Carousel.Item>
                ))}
              </Carousel>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="advantagesTitle">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Почему мы</span>
              <h2 className="section-title" id="advantagesTitle">Мастерская, а не витрина</h2>
            </div>
            <p className="section-lead mb-0">
              Мы сами разрабатываем формулы, варим свечи и проводим мастер-классы.
              Поэтому знаем о каждом флаконе всё.
            </p>
          </div>

          <div className="advantages">
            {[
              ['01', 'Своя лаборатория', 'Композиции создаются в Москве, а не заказываются у посредников. Каждая партия — небольшая и свежая.'],
              ['02', 'Натуральные материалы', 'Более 40 ингредиентов: эфирные масла, абсолю и синтетические молекулы для стойкости.'],
              ['03', 'Мастер-классы', 'За 90 минут вы соберёте собственный аромат и уйдёте с флаконом 30 мл и его формулой.'],
              ['04', 'Бутики рядом', 'Три точки в центре Москвы: Покровка, Никитская и Артплей. Можно прийти и послушать ароматы вживую.'],
            ].map(([num, title, text]) => (
              <article className="advantage" key={num}>
                <span className="advantage__num">{num}</span>
                <h3 className="advantage__title">{title}</h3>
                <p className="advantage__text">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="popularTitle">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Коллекция</span>
              <h2 className="section-title" id="popularTitle">Ароматы, которые выбирают</h2>
            </div>
            <Link className="section-link" to="/catalog">
              Весь каталог
              <svg className="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                <path d="M1 8h13M10 3l5 5-5 5" />
              </svg>
            </Link>
          </div>
          <div className="products-grid">
            {popular.map((id) => (
              <ProductCard key={id} id={id} perfume={perfumes[id]} onOrder={openOrder} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quizTeaserTitle">
        <div className="container">
          <div className="about-grid">
            <div className="about-media">
              <ResponsiveImage
                name="masterclass"
                widths={[600, 1200]}
                sizes="(max-width: 991px) 100vw, 50vw"
                alt="Стол парфюмерной мастерской с флаконами и колбами"
                width="1200"
                height="900"
              />
            </div>
            <div className="about-copy">
              <span className="eyebrow">Подбор за минуту</span>
              <h2 id="quizTeaserTitle">Не знаете, какой аромат ваш?</h2>
              <p>
                Ответьте на четыре вопроса о моменте, настроении и любимых нотах.
                Мы предложим основную композицию и два альтернативных варианта — без давления
                и «продажи любой ценой».
              </p>
              <blockquote>«Хороший аромат не кричит. Он просто вовремя оказывается рядом».</blockquote>
              <div className="d-flex flex-wrap gap-2">
                <Link className="btn btn-primary" to="/quiz">Пройти подбор</Link>
                <Link className="btn btn-outline-primary" to="/order">Записаться на мастер-класс</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="aboutTeaserTitle">
        <div className="container">
          <div className="about-grid">
            <div className="about-copy">
              <span className="eyebrow">О мастерской</span>
              <h2 id="aboutTeaserTitle">Началось с одной тихой ноты</h2>
              <p>
                В 2022 году мы сняли маленькое помещение на Покровке и сварили первый аромат —
                ирис, сандал и почти неслышная пудра. Сегодня в коллекции девять композиций,
                три бутика и мастерская, куда приходят не за покупкой, а за своим запахом.
              </p>
              <p>
                Мы не делим ароматы на «мужские» и «женские» и не гонимся за трендами.
                Вместо этого слушаем, как человек хочет звучать.
              </p>
              <Link className="section-link" to="/about">
                Читать нашу историю
                <svg className="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M1 8h13M10 3l5 5-5 5" />
                </svg>
              </Link>
            </div>
            <div className="about-media">
              <ResponsiveImage
                name="atelier"
                widths={[600, 1200]}
                sizes="(max-width: 991px) 100vw, 50vw"
                alt="Ателье «Тихая нота»: полка с флаконами и окно"
                width="1200"
                height="900"
              />
            </div>
          </div>

          <div className="numbers-grid mt-5">
            <div className="number-card"><strong>9</strong><span>авторских ароматов</span></div>
            <div className="number-card"><strong>3</strong><span>бутика в Москве</span></div>
            <div className="number-card"><strong>40+</strong><span>ингредиентов в лаборатории</span></div>
            <div className="number-card"><strong>1 200</strong><span>гостей на мастер-классах</span></div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <span className="eyebrow" style={{ color: '#e8c08a' }}>Подарочные сертификаты</span>
            <h2>Подарите не вещь, а впечатление</h2>
            <p>
              Сертификат на мастер-класс, аромат или целую коллекцию. Красивая карточка
              в конверте и целый год на то, чтобы выбрать свой момент.
            </p>
            <div className="d-flex flex-wrap gap-2">
              <Link className="btn btn-primary btn-lg" to="/certificates">Выбрать сертификат</Link>
              <Link
                className="btn btn-outline-primary btn-lg"
                to="/contacts"
                style={{ '--bs-btn-color': '#f8efe2', '--bs-btn-border-color': 'rgba(251,244,232,.35)', '--bs-btn-hover-bg': '#f8efe2', '--bs-btn-hover-color': '#2a1c12' }}
              >
                Спросить у нас
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--flush-top" aria-labelledby="faqTitle">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-12 col-lg-4">
              <span className="eyebrow">Вопросы</span>
              <h2 className="section-title" id="faqTitle">Коротко о важном</h2>
              <p className="section-lead">Если чего-то не нашли, напишите или позвоните — отвечаем в течение дня.</p>
              <Link className="section-link mt-2" to="/contacts">
                Все контакты
                <svg className="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M1 8h13M10 3l5 5-5 5" />
                </svg>
              </Link>
            </div>
            <div className="col-12 col-lg-8">
              <Accordion defaultActiveKey="0" id="faqAccordion">
                <Accordion.Item eventKey="0">
                  <Accordion.Header>Сколько держится аромат?</Accordion.Header>
                  <Accordion.Body>
                    Зависит от концентрации и кожи: лёгкие цитрусовые — 3–5 часов, насыщенные
                    экстракты — 10–12. Точную стойкость каждого аромата мы указываем в карточке.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="1">
                  <Accordion.Header>Можно ли заказать пробник?</Accordion.Header>
                  <Accordion.Body>
                    Да, в бутиках есть наборы из пяти пробников по 2 мл. Набор стоит 1 200 ₽,
                    а его стоимость засчитывается в покупку полного флакона в течение месяца.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="2">
                  <Accordion.Header>Нужен ли опыт для мастер-класса?</Accordion.Header>
                  <Accordion.Body>
                    Нет. Парфюмер ведёт вас от первого вдоха до готового флакона: объясняет ноты,
                    помогает с дозировками и не даёт «пересолить» композицию.
                  </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="3">
                  <Accordion.Header>Как доставляете заказы?</Accordion.Header>
                  <Accordion.Body>
                    По Москве — курьером за 1–2 дня, по России — СДЭК или Почтой России.
                    При заказе от 10 000 ₽ доставка по Москве бесплатная.
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
