import { Link } from 'react-router-dom';
import ResponsiveImage from './ResponsiveImage';
import Rating from './Rating';
import { formatCurrency } from '../lib/format';

export default function ProductCard({ id, perfume, onOrder, headingLevel = 'h3' }) {
  const Heading = headingLevel;
  return (
    <article className="product-card">
      <Link className="product-card__media" to={`/product/${id}`}>
        <ResponsiveImage
          name={perfume.image}
          widths={[360, 720]}
          sizes="(max-width: 575px) 100vw, (max-width: 991px) 50vw, 33vw"
          alt={`Аромат «${perfume.title}»`}
          width="400"
          height="500"
        />
        {perfume.badge ? (
          <span className={`badge ${perfume.badgeClass} product-card__badge`}>{perfume.badge}</span>
        ) : null}
      </Link>
      <div className="product-card__body">
        <p className="product-card__family">
          {perfume.familyLabel} · {perfume.intensityLabel}
        </p>
        <Heading className="product-card__title">
          <Link to={`/product/${id}`}>{perfume.title}</Link>
        </Heading>
        <p className="product-card__notes">{perfume.cardNotes}</p>
        <div className="product-card__meta">
          <span className="product-card__price">от {formatCurrency(perfume.price)}</span>
          <Rating perfumeId={id} />
        </div>
        <div className="product-card__actions">
          <Link className="btn btn-outline-primary btn-sm" to={`/product/${id}`}>
            Подробнее
          </Link>
          <button
            className="btn btn-primary btn-sm"
            type="button"
            onClick={() => onOrder(id, 50, perfume.price)}
          >
            Заказать
          </button>
        </div>
      </div>
    </article>
  );
}
