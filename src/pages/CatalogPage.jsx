import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Offcanvas from 'react-bootstrap/Offcanvas';
import PageMeta from '../components/PageMeta';
import Breadcrumbs from '../components/Breadcrumbs';
import ProductCard from '../components/ProductCard';
import { useOrderModal } from '../components/OrderModal';
import { perfumes, perfumeOrder, families, intensities, seasons } from '../data/perfumes';
import { formatCurrency, plural } from '../lib/format';

const initialFilters = {
  family: 'all',
  intensity: 'all',
  season: 'all',
  min: 0,
  max: 15000,
};

const priceLabel = (state) => {
  if (state.min <= 0 && state.max >= 15000) return null;
  return `${formatCurrency(state.min)} — ${state.max >= 15000 ? 'без ограничений' : formatCurrency(state.max)}`;
};

export default function CatalogPage() {
  const { openOrder } = useOrderModal();
  const [filters, setFilters] = useState(initialFilters);
  const [sort, setSort] = useState('default');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const allItems = perfumeOrder.map((id) => ({ id, ...perfumes[id] }));

  const filtered = useMemo(() => {
    const items = allItems.filter((perfume) => {
      const familyMatch = filters.family === 'all' || perfume.family === filters.family;
      const intensityMatch = filters.intensity === 'all' || perfume.intensity === filters.intensity;
      const seasonMatch = filters.season === 'all'
        || perfume.seasons.includes('all')
        || perfume.seasons.includes(filters.season);
      const priceMatch = perfume.price >= filters.min && perfume.price <= filters.max;
      return familyMatch && intensityMatch && seasonMatch && priceMatch;
    });

    if (sort === 'price-asc') return [...items].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') return [...items].sort((a, b) => b.price - a.price);
    if (sort === 'title') return [...items].sort((a, b) => a.title.localeCompare(b.title, 'ru'));
    return items;
  }, [allItems, filters, sort]);

  const activeFilters = [
    filters.family !== 'all',
    filters.intensity !== 'all',
    filters.season !== 'all',
    filters.min > 0 || filters.max < 15000,
  ].filter(Boolean).length;

  const reset = () => {
    setFilters(initialFilters);
    setSort('default');
  };

  const chips = [];
  if (filters.family !== 'all') chips.push({ key: 'family', label: families[filters.family] });
  if (filters.intensity !== 'all') chips.push({ key: 'intensity', label: intensities[filters.intensity] });
  if (filters.season !== 'all') chips.push({ key: 'season', label: seasons[filters.season] });
  const price = priceLabel(filters);
  if (price) chips.push({ key: 'price', label: price });

  const removeChip = (key) => {
    if (key === 'price') {
      setFilters((current) => ({ ...current, min: 0, max: 15000 }));
    } else {
      setFilters((current) => ({ ...current, [key]: 'all' }));
    }
  };

  const filterForm = (
    <FilterForm
      filters={filters}
      setFilters={setFilters}
      onReset={reset}
      onApply={() => setFiltersOpen(false)}
      count={filtered.length}
    />
  );

  return (
    <>
      <PageMeta
        title="Каталог ароматов — Тихая нота"
        description="Девять авторских ароматов «Тихой ноты»: древесные, цветочные, цитрусовые, гурманские и шипровые. Фильтры по семейству, интенсивности, сезону и цене."
      />

      <div className="page-top">
        <div className="container">
          <Breadcrumbs items={[{ label: 'Главная', to: '/' }, { label: 'Каталог' }]} />
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="row align-items-end g-3 mb-4 mb-lg-5">
            <div className="col-12 col-lg-7">
              <span className="eyebrow">Коллекция</span>
              <h1 className="section-title">Девять ароматов —<br />и ни одного лишнего</h1>
            </div>
            <div className="col-12 col-lg-5">
              <p className="section-lead mb-0">
                Каждый аромат можно послушать в бутике, заказать флакон 50 или 100 мл
                или забрать набор пробников.
              </p>
            </div>
          </div>

          <div className="alert alert-info mb-4" role="note">
            <strong>Совет:</strong> если сомневаетесь, начните с набора из пяти пробников —
            его стоимость засчитывается в покупку полного флакона.
          </div>

          <div className="catalog-layout row g-4 g-lg-5">
            <div className="col-12 col-lg-3">
              <Offcanvas
                show={filtersOpen}
                onHide={() => setFiltersOpen(false)}
                responsive="lg"
                placement="start"
                className="filters"
                id="catalogFilters"
                aria-labelledby="filtersTitle"
              >
                <Offcanvas.Header closeButton closeLabel="Закрыть фильтры">
                  <Offcanvas.Title id="filtersTitle" className="filters__title">Фильтры</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>{filterForm}</Offcanvas.Body>
              </Offcanvas>
            </div>

            <div className="col-12 col-lg-9">
              <div className="catalog-toolbar">
                <div className="d-flex align-items-center gap-3">
                  <button
                    className="btn btn-outline-primary filters-toggle"
                    type="button"
                    aria-controls="catalogFilters"
                    aria-expanded={filtersOpen}
                    onClick={() => setFiltersOpen(true)}
                  >
                    <svg className="btn-icon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
                      <path d="M2 4h12M4 8h8M6 12h4" />
                    </svg>
                    Фильтры
                    <span className="filters-toggle__count" hidden={activeFilters === 0}>{activeFilters}</span>
                  </button>
                  <span className="catalog-toolbar__count" aria-live="polite">
                    <strong>{filtered.length}</strong> из {allItems.length} ароматов
                  </span>
                </div>
                <div className="catalog-toolbar__right">
                  <label className="visually-hidden" htmlFor="catalog-sort">Сортировка</label>
                  <select
                    className="form-select"
                    id="catalog-sort"
                    value={sort}
                    onChange={(event) => setSort(event.target.value)}
                  >
                    <option value="default">По умолчанию</option>
                    <option value="price-asc">Сначала дешевле</option>
                    <option value="price-desc">Сначала дороже</option>
                    <option value="title">По названию</option>
                  </select>
                </div>
              </div>

              <div className="filter-chips" hidden={chips.length === 0}>
                {chips.map((chip) => (
                  <span className="filter-chip" key={chip.key}>
                    {chip.label}
                    <button
                      type="button"
                      aria-label={`Убрать фильтр: ${chip.label}`}
                      onClick={() => removeChip(chip.key)}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>

              <div className="products-grid" id="catalogGrid">
                {filtered.map((perfume) => (
                  <ProductCard key={perfume.id} id={perfume.id} perfume={perfume} onOrder={openOrder} headingLevel="h2" />
                ))}
              </div>

              {filtered.length === 0 ? (
                <div className="catalog-empty">
                  <h2>Ничего не нашлось</h2>
                  <p>Попробуйте изменить фильтры: возможно, подходящий аромат просто спрятался.</p>
                  <button className="btn btn-outline-primary" type="button" onClick={reset}>
                    Сбросить фильтры
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="cta-band">
            <span className="eyebrow" style={{ color: '#e8c08a' }}>Не можете выбрать?</span>
            <h2>Четыре вопроса — и мы подскажем</h2>
            <p>
              Подбор занимает меньше минуты. Покажем основную рекомендацию и два альтернативных
              аромата, а потом предложим послушать их в бутике.
            </p>
            <Link className="btn btn-primary btn-lg" to="/quiz">Пройти подбор</Link>
          </div>
        </div>
      </section>
    </>
  );
}

function FilterForm({ filters, setFilters, onReset, onApply, count }) {
  const update = (field, value) => setFilters((current) => ({ ...current, [field]: value }));

  return (
    <>
      <div className="filters__group">
        <label className="form-label" htmlFor="filterFamily">Семейство</label>
        <select className="form-select" id="filterFamily" value={filters.family} onChange={(event) => update('family', event.target.value)}>
          <option value="all">Все семейства</option>
          {Object.entries(families).map(([value, label]) => (
            <option value={value} key={value}>{label}</option>
          ))}
        </select>
      </div>

      <div className="filters__group">
        <label className="form-label" htmlFor="filterIntensity">Интенсивность</label>
        <select className="form-select" id="filterIntensity" value={filters.intensity} onChange={(event) => update('intensity', event.target.value)}>
          <option value="all">Любая</option>
          {Object.entries(intensities).map(([value, label]) => (
            <option value={value} key={value}>{label}</option>
          ))}
        </select>
      </div>

      <div className="filters__group">
        <label className="form-label" htmlFor="filterSeason">Сезон</label>
        <select className="form-select" id="filterSeason" value={filters.season} onChange={(event) => update('season', event.target.value)}>
          <option value="all">Круглый год</option>
          {Object.entries(seasons).map(([value, label]) => (
            <option value={value} key={value}>{label}</option>
          ))}
        </select>
      </div>

      <div className="filters__group">
        <label className="form-label" htmlFor="filterPriceMin">Цена, ₽</label>
        <div className="filters__price">
          <input
            className="form-control"
            id="filterPriceMin"
            type="number"
            min="0"
            max="15000"
            step="100"
            value={filters.min}
            inputMode="numeric"
            aria-label="Минимальная цена"
            onChange={(event) => update('min', Number(event.target.value) || 0)}
          />
          <span>—</span>
          <input
            className="form-control"
            id="filterPriceMax"
            type="number"
            min="0"
            max="15000"
            step="100"
            value={filters.max}
            inputMode="numeric"
            aria-label="Максимальная цена"
            onChange={(event) => update('max', Number(event.target.value) || 15000)}
          />
        </div>
        <p className="filters__hint">Указана цена флакона 50 мл.</p>
      </div>

      <div className="filters__actions">
        <button className="btn btn-primary d-lg-none" type="button" onClick={onApply}>
          Показать {count} {plural(count, 'аромат', 'аромата', 'ароматов')}
        </button>
        <button className="btn btn-secondary" type="button" onClick={onReset}>Сбросить фильтры</button>
      </div>
    </>
  );
}
