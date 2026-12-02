import { Link } from 'react-router-dom';
import Accordion from 'react-bootstrap/Accordion';
import PageMeta from '../components/PageMeta';
import Breadcrumbs from '../components/Breadcrumbs';

export default function CertificatesPage() {
  return (
    <>
      <PageMeta
        title="Подарочные сертификаты — Тихая нота"
        description="Подарочные сертификаты «Тихой ноты» на аромат, мастер-класс или вечер для двоих. Действуют 12 месяцев, красиво упакованы."
      />
      <div className="page-top">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'Сертификаты' }]} />
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="row align-items-end g-3 mb-4 mb-lg-5">
            <div className="col-12 col-lg-7">
              <span className="eyebrow">Подарки</span>
              <h1 className="section-title">Подарок,<br />который звучит</h1>
            </div>
            <div className="col-12 col-lg-5">
              <p className="section-lead mb-0">Сертификат в конверте с сургучной печатью. Действует 12 месяцев — можно выбрать аромат или мастер-класс позже.</p>
            </div>
          </div>

          <div className="cert-grid">
            <article className="cert-card">
              <span className="cert-card__label">Сертификат</span>
              <p className="cert-card__sum">5 000 ₽</p>
              <h2>На аромат</h2>
              <p>Первый шаг: флакон 50 мл из коллекции или набор пробников и красивую упаковку.</p>
              <ul>
                <li>Любой аромат 50 мл</li>
                <li>Или набор из пяти пробников</li>
                <li>Подарочная упаковка</li>
              </ul>
              <Link className="btn btn-outline-primary" to="/contacts">Заказать сертификат</Link>
            </article>

            <article className="cert-card cert-card--featured">
              <span className="cert-card__label">Выбирают чаще всего</span>
              <p className="cert-card__sum">10 000 ₽</p>
              <h2>На мастер-класс</h2>
              <p>90 минут в мастерской: знакомство с нотами, сборка формулы и собственный флакон 30 мл.</p>
              <ul>
                <li>Мастер-класс «Собери свой аромат»</li>
                <li>Флакон 30 мл с именем</li>
                <li>Запись на любую свободную дату</li>
              </ul>
              <Link className="btn btn-primary" to="/contacts">Заказать сертификат</Link>
            </article>

            <article className="cert-card">
              <span className="cert-card__label">Сертификат</span>
              <p className="cert-card__sum">15 000 ₽</p>
              <h2>Для двоих</h2>
              <p>Вечер на двоих: программа «Парфюм для двоих», два флакона и фотография на память.</p>
              <ul>
                <li>Мастер-класс для двоих</li>
                <li>Два флакона 30 мл</li>
                <li>Чай или бокал игристого</li>
              </ul>
              <Link className="btn btn-outline-primary" to="/contacts">Заказать сертификат</Link>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="howCertTitle">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Как это устроено</span>
              <h2 className="section-title" id="howCertTitle">Три шага — и подарок готов</h2>
            </div>
            <p className="section-lead mb-0">Сертификат можно забрать в бутике или получить электронно — на ваш выбор.</p>
          </div>
          <div className="steps-grid">
            {[
              ['01', 'Выберите номинал', 'Напишите нам или зайдите в бутик. Подскажем, какой номинал подойдёт под повод и бюджет.'],
              ['02', 'Получите конверт', 'Оформим сертификат на бумаге с тиснением или пришлём PDF. Внутри — имя получателя и срок действия.'],
              ['03', 'Выберите момент', 'Получатель записывается на мастер-класс или выбирает аромат в течение 12 месяцев. Номинал можно дополнить.'],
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

      <section className="section" id="faq" aria-labelledby="certFaqTitle">
        <div className="container">
          <div className="row g-4 g-lg-5">
            <div className="col-12 col-lg-4">
              <span className="eyebrow">Вопросы</span>
              <h2 className="section-title" id="certFaqTitle">О сертификатах</h2>
              <p className="section-lead">Остались сомнения? Позвоните по телефону <a href="tel:+74951204545">+7 (495) 120-45-45</a>.</p>
            </div>
            <div className="col-12 col-lg-8">
              <Accordion defaultActiveKey="0" id="certFaq">
                <Accordion.Item eventKey="0">
                  <Accordion.Header>Сколько действует сертификат?</Accordion.Header>
                  <Accordion.Body>12 месяцев с даты покупки. Если срок подходит к концу, позвоните нам — продлим ещё на месяц без доплаты.</Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="1">
                  <Accordion.Header>Можно ли обменять номинал?</Accordion.Header>
                  <Accordion.Body>Да. Если подарок стоит дороже номинала, доплатите разницу в бутике. Если дешевле — остаток сохраняется на отдельном сертификате.</Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="2">
                  <Accordion.Header>Как записаться по сертификату?</Accordion.Header>
                  <Accordion.Body>Выберите мастер-класс на странице записи и укажите номер сертификата в комментарии. Или позвоните — запишем сами.</Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="3">
                  <Accordion.Header>Можно ли получить сертификат онлайн?</Accordion.Header>
                  <Accordion.Body>Да, пришлём PDF с уникальным номером в течение дня. Такой сертификат принимается так же, как бумажный.</Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--flush-top">
        <div className="container">
          <div className="cta-band">
            <span className="eyebrow" style={{ color: '#e8c08a' }}>Остались вопросы</span>
            <h2>Поможем выбрать подарок</h2>
            <p>Расскажите, для кого и по какому поводу — предложим номинал и упаковку. Отвечаем ежедневно с 11:00 до 22:00.</p>
            <div className="d-flex flex-wrap gap-2">
              <Link className="btn btn-primary btn-lg" to="/contacts">Связаться с нами</Link>
              <Link className="btn btn-outline-primary btn-lg" to="/order" style={{ '--bs-btn-color': '#f8efe2', '--bs-btn-border-color': 'rgba(251,244,232,.35)', '--bs-btn-hover-bg': '#f8efe2', '--bs-btn-hover-color': '#2a1c12' }}>
                Посмотреть мастер-классы
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
