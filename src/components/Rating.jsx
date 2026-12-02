import { useShop } from '../context/ShopContext';
import { plural } from '../lib/format';

export default function Rating({ perfumeId, className = '' }) {
  const { getRating } = useShop();
  const rating = getRating(perfumeId);
  const percent = rating.count ? Math.max(0, Math.min(100, (rating.average / 5) * 100)) : 0;
  const average = String(rating.average).replace('.', ',');

  return (
    <span
      className={`rating ${rating.count ? '' : 'rating--empty'} ${className}`.trim()}
      aria-label={
        rating.count
          ? `Рейтинг ${average} из 5, отзывов: ${rating.count}`
          : 'Рейтинг пока не сформирован'
      }
    >
      <span className="stars" aria-hidden="true">
        <span className="stars__fill" style={{ width: `${percent}%` }} />
      </span>
      <span className="rating__count">
        {rating.count
          ? `${average} · ${rating.count} ${plural(rating.count, 'отзыв', 'отзыва', 'отзывов')}`
          : 'Пока нет отзывов'}
      </span>
    </span>
  );
}
