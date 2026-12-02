import { Link } from 'react-router-dom';
import PageMeta from '../components/PageMeta';

export default function NotFoundPage() {
  return (
    <>
      <PageMeta
        title="Страница не найдена — Тихая нота"
        description="Такой страницы на сайте «Тихая нота» нет."
      />
      <section className="section">
        <div className="container">
          <div className="auth-card text-center">
            <span className="eyebrow">404</span>
            <h1>Страница не найдена</h1>
            <p>Возможно, аромат уже снят с производства, а страница — с сайта.</p>
            <div className="d-flex flex-wrap justify-content-center gap-2">
              <Link className="btn btn-primary" to="/">На главную</Link>
              <Link className="btn btn-outline-primary" to="/catalog">В каталог</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
