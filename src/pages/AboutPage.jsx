import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import Breadcrumbs from '../components/Breadcrumbs';
import ResponsiveImage from '../components/ResponsiveImage';

export default function AboutPage() {
  return (
    <>
      <PageMeta
        title="О мастерской — Тихая нота"
        description="История парфюмерной мастерской «Тихая нота»: с 2022 года, девять ароматов, три бутика в Москве и более 1 200 гостей на мастер-классах."
      />
      <div className="page-top">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'О мастерской' }]} />
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="row align-items-end g-3 mb-4 mb-lg-5">
            <div className="col-12 col-lg-7">
              <span className="eyebrow">О нас</span>
              <h1 className="section-title">Мастерская,<br />в которой слушают</h1>
            </div>
            <div className="col-12 col-lg-5">
              <p className="section-lead mb-0">Мы не продаём «идеальный аромат для всех». Мы помогаем найти тот, который становится вашим.</p>
            </div>
          </div>

          <div className="about-grid">
            <div className="about-media">
              <ResponsiveImage
                name="atelier"
                widths={[600, 1200]}
                sizes="(max-width: 991px) 100vw, 50vw"
                alt="Ателье «Тихая нота»: окно, полка с флаконами и стол парфюмера"
                width="1200"
                height="900"
              />
            </div>
            <div className="about-copy">
              <span className="eyebrow">С 2022 года</span>
              <h2>Началось с одной тихой ноты</h2>
              <p>
                В 2022 году мы сняли маленькое помещение на Покровке и сварили первый аромат —
                ирис, сандал и почти неслышная пудра. Название придумали раньше формулы:
                хотелось сделать запах, который можно не замечать, но который всегда с тобой.
              </p>
              <p>
                Сегодня в коллекции девять композиций, три бутика и мастерская, куда приходят
                не за покупкой, а за своим запахом. Мы сами разрабатываем формулы, закупаем
                ингредиенты и варим свечи — поэтому знаем о каждом флаконе всё.
              </p>
              <blockquote>«Хороший аромат не кричит. Он просто вовремя оказывается рядом».</blockquote>
            </div>
          </div>

          <div className="numbers-grid mt-5">
            <div className="number-card"><strong>2022</strong><span>год основания</span></div>
            <div className="number-card"><strong>9</strong><span>авторских ароматов</span></div>
            <div className="number-card"><strong>3</strong><span>бутика в Москве</span></div>
            <div className="number-card"><strong>1 200</strong><span>гостей на мастер-классах</span></div>
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="processTitle">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Процесс</span>
              <h2 className="section-title" id="processTitle">Как рождается аромат</h2>
            </div>
            <p className="section-lead mb-0">От первой идеи до флакона на полке проходит от трёх месяцев до года.</p>
          </div>
          <div className="steps-grid">
            {[
              ['01', 'Идея и референсы', 'Начинаем с образа: комната, время года, человек. Собираем мудборд из запахов, тканей и фотографий.'],
              ['02', 'Формула', 'Пробуем десятки сочетаний. Важно не только «как пахнет», но и как раскрывается через час и через шесть.'],
              ['03', 'Настаивание', 'Готовая композиция отдыхает несколько недель, чтобы ноты «поженились». После — розлив и подпись.'],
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

      <section className="section" aria-labelledby="principlesTitle">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Принципы</span>
              <h2 className="section-title" id="principlesTitle">Во что мы верим</h2>
            </div>
          </div>
          <div className="advantages">
            {[
              ['01', 'Без гендера', 'Мы не делим ароматы на «мужские» и «женские». Делим на те, что вам идут, и те, что нет.'],
              ['02', 'Без давления', 'На мастер-классе никто не заставляет покупать флакон. Можно уйти только со своей формулой.'],
              ['03', 'Малые партии', 'Варим небольшими партиями, чтобы аромат оставался свежим, а состав — предсказуемым.'],
              ['04', 'Честный состав', 'Пишем все ингредиенты на флаконе и предупреждаем об аллергенах. Без «парфюмерной композиции» мелким шрифтом.'],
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

      <section className="section section--flush-top">
        <div className="container">
          <div className="cta-band">
            <span className="eyebrow" style={{ color: '#e8c08a' }}>Приходите знакомиться</span>
            <h2>Лучше один раз вдохнуть</h2>
            <p>Загляните в бутик на Покровке или запишитесь на мастер-класс. Покажем коллекцию и нальём пробники.</p>
            <div className="d-flex flex-wrap gap-2">
              <Link className="btn btn-primary btn-lg" to="/contacts">Найти бутик</Link>
              <Link className="btn btn-outline-primary btn-lg" to="/order" style={{ '--bs-btn-color': '#f8efe2', '--bs-btn-border-color': 'rgba(251,244,232,.35)', '--bs-btn-hover-bg': '#f8efe2', '--bs-btn-hover-color': '#2a1c12' }}>
                Записаться на мастер-класс
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
