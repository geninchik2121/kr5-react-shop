import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import CatalogControls from "../components/CatalogControls.jsx";
import ProductList from "../components/ProductList.jsx";
import Status from "../components/Status.jsx";
import { filterProducts, categories } from "../utils/productUtils.js";
export default function CatalogPage(props) {
  const { category } = useParams();
  if (category && !Object.hasOwn(categories, category))
    return (
      <div className="panel">
        <h1>Категория не найдена</h1>
        <Link to="/catalog">Весь каталог</Link>
      </div>
    );
  return (
    <CatalogView key={category || "all"} category={category || ""} {...props} />
  );
}
function CatalogView({ category, products, onAdd, loading, error, retry }) {
  const initial = { search: "", category, sort: "default", available: false };
  const [filters, setFilters] = useState(initial);
  const result = filterProducts(products, filters);
  const reset = () => setFilters({ ...initial, category: "" });
  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link> / Каталог
      </nav>
      <div className="page-heading">
        <h1>{category ? categories[category] : "Каталог"}</h1>
        <p>Найдите устройство по названию, категории и цене.</p>
      </div>
      <Status {...{ loading, error, retry }} />
      {!loading && !error && (
        <div className="catalog-layout">
          <CatalogControls
            filters={filters}
            onChange={setFilters}
            onReset={reset}
          />
          <section className="catalog-results" aria-label="Результаты каталога">
            <p role="status">
              Найдено: {result.length} из {products.length}
            </p>
            {result.length ? (
              <ProductList products={result} onAdd={onAdd} />
            ) : (
              <div className="panel">
                <h2>Ничего не найдено</h2>
                <p>Измените запрос или сбросьте фильтры.</p>
                <button className="button" onClick={reset}>
                  Сбросить фильтры
                </button>
              </div>
            )}
          </section>
        </div>
      )}
    </>
  );
}
