import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';
import Breadcrumbs from '../components/Breadcrumbs';
import {
  demoProduct,
  formatPrice,
  calculateDiscount,
  calculateFinalPrice,
  getProductStatus,
  createProductSummary,
} from '../lib/product';

export default function JsCheckPage() {
  const discount = calculateDiscount(demoProduct.price, demoProduct.discountPercent);
  const finalPrice = calculateFinalPrice(demoProduct.price, demoProduct.discountPercent);
  const status = getProductStatus(demoProduct);
  const summary = createProductSummary(demoProduct);

  useEffect(() => {
    console.log('Файл JavaScript подключён');
    console.table(demoProduct);
    console.log('Скидка:', discount);
    console.log('Итоговая цена:', finalPrice);
    console.log('Статус:', status);
    console.log('Краткое описание:', summary);
  }, [discount, finalPrice, status, summary]);

  return (
    <>
      <PageMeta
        title="Проверка JavaScript — Тихая нота"
        description="Демонстрационный блок JavaScript: объект товара, операторы, функции цены, скидки, статуса и краткого описания."
      />
      <div className="page-top">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'Проверка JavaScript' }]} />
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="row align-items-end g-3 mb-4 mb-lg-5">
            <div className="col-12 col-lg-7">
              <span className="eyebrow">Диагностика</span>
              <h1 className="section-title">Проверка<br />JavaScript</h1>
            </div>
            <div className="col-12 col-lg-5">
              <p className="section-lead mb-0">
                Демонстрационный блок для проверки объекта товара, операторов и пяти функций.
                Результаты также выводятся в консоль браузера.
              </p>
            </div>
          </div>

          <div className="js-check-grid">
            <article className="js-check-card">
              <h2>Объект товара</h2>
              <ul className="summary-list">
                <li><span>id</span><span>{demoProduct.id} — number</span></li>
                <li><span>title</span><span>{demoProduct.title} — string</span></li>
                <li><span>category</span><span>{demoProduct.category} — string</span></li>
                <li><span>price</span><span>{demoProduct.price} — number</span></li>
                <li><span>discountPercent</span><span>{demoProduct.discountPercent} — number</span></li>
                <li><span>rating</span><span>{demoProduct.rating} — number</span></li>
                <li><span>isAvailable</span><span>{String(demoProduct.isAvailable)} — boolean</span></li>
              </ul>
            </article>

            <article className="js-check-card">
              <h2>Результаты функций</h2>
              <ul className="summary-list">
                <li><span>formatPrice(price)</span><span>{formatPrice(demoProduct.price)}</span></li>
                <li><span>calculateDiscount(price, 10)</span><span>{discount}</span></li>
                <li><span>calculateFinalPrice(price, 10)</span><span>{finalPrice}</span></li>
                <li><span>getProductStatus(product)</span><span>{status}</span></li>
                <li><span>createProductSummary(product)</span><span>{summary}</span></li>
              </ul>
              <p className="summary-note">Операторы: арифметические (скидка и итог), сравнение (наличие), логические (&&).</p>
            </article>
          </div>

          <div className="js-check-card mt-4">
            <h2>Безопасный вывод на страницу</h2>
            <p className="js-message">JavaScript подключён корректно.</p>
            <pre className="product-output">{summary}</pre>
            <p className="summary-note">
              В React текст выводится через JSX и экранируется автоматически — это безопасная
              альтернатива `textContent`. `dangerouslySetInnerHTML` не используется.
            </p>
            <Link className="btn btn-outline-primary" to="/catalog">Вернуться в каталог</Link>
          </div>
        </div>
      </section>
    </>
  );
}
