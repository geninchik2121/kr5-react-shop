import { categories } from "../utils/productUtils.js";
export default function CatalogControls({ filters, onChange, onReset }) {
  const change = (name, value) => onChange({ ...filters, [name]: value });
  return (
    <aside className="filters catalog-controls">
      <h2>Фильтры</h2>
      <div className="order-form__field">
        <label htmlFor="search">Поиск по названию</label>
        <input
          id="search"
          type="search"
          placeholder="Например, Axis"
          value={filters.search}
          onChange={(e) => change("search", e.target.value)}
        />
      </div>
      <div className="order-form__field">
        <label htmlFor="category">Категория</label>
        <select
          id="category"
          value={filters.category}
          onChange={(e) => change("category", e.target.value)}
        >
          <option value="">Все товары</option>
          {Object.entries(categories).map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div className="order-form__field">
        <label htmlFor="sort">Сортировка</label>
        <select
          id="sort"
          value={filters.sort}
          onChange={(e) => change("sort", e.target.value)}
        >
          <option value="default">По умолчанию</option>
          <option value="asc">Цена по возрастанию</option>
          <option value="desc">Цена по убыванию</option>
          <option value="title">По названию</option>
        </select>
      </div>
      <div className="checkbox">
        <input
          id="available"
          type="checkbox"
          checked={filters.available}
          onChange={(e) => change("available", e.target.checked)}
        />
        <label htmlFor="available">Только в наличии</label>
      </div>
      <button
        className="button button--outline"
        type="button"
        onClick={onReset}
      >
        Сбросить фильтры
      </button>
    </aside>
  );
}
