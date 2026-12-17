import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../api/productsApi.js";
import { ProductImage } from "../components/ProductCard.jsx";
import Status from "../components/Status.jsx";
import { categories, rub } from "../utils/productUtils.js";
export default function ProductPage({ onAdd }) {
  const { productId } = useParams();
  return <ProductDetails key={productId} id={productId} onAdd={onAdd} />;
}
function ProductDetails({ id, onAdd }) {
  const [p, setP] = useState(null),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [attempt, setAttempt] = useState(0),
    [notice, setNotice] = useState("");
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    getProductById(id, controller.signal)
      .then((data) => {
        setP(data);
        setLoading(false);
      })
      .catch((e) => {
        if (e.name !== "AbortError") {
          setError(e.message);
          setLoading(false);
        }
      });
    return () => controller.abort();
  }, [id, attempt]);
  if (loading || error)
    return (
      <Status
        loading={loading}
        error={error}
        retry={() => setAttempt((n) => n + 1)}
      />
    );
  if (!p)
    return (
      <div className="panel">
        <h1>Товар не найден</h1>
        <p>Такой модели нет в каталоге.</p>
        <Link className="button" to="/catalog">
          Вернуться в каталог
        </Link>
      </div>
    );
  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link> / <Link to="/catalog">Каталог</Link> /{" "}
        {p.title}
      </nav>
      <section className="product-detail">
        <div className="product-detail__visual">
          <ProductImage product={p} lazy={false} />
        </div>
        <div className="product-detail__info">
          <p className="eyebrow">{categories[p.category]}</p>
          <h1>{p.title}</h1>
          <p className="lead">{p.description}</p>
          <p>
            ★ {p.rating} / 5 · {p.isAvailable ? "В наличии" : "Под заказ"}
          </p>
          <p className="detail-price">{rub(p.price)}</p>
          <div className="actions">
            <button
              className="button"
              disabled={!p.isAvailable}
              onClick={() => {
                onAdd(p);
                setNotice("Товар добавлен в корзину.");
              }}
            >
              {p.isAvailable ? "В корзину" : "Нет в наличии"}
            </button>
            <Link
              className="button button--outline"
              to={"/order?product=" + p.id}
            >
              Оставить заявку
            </Link>
          </div>
          <p role="status" className="cart-notice">
            {notice}
          </p>
        </div>
      </section>
      <section className="section">
        <h2>Характеристики</h2>
        <div className="table-wrapper">
          <table className="spec-table">
            <caption>Параметры {p.title}</caption>
            <thead>
              <tr>
                <th scope="col">Параметр</th>
                <th scope="col">Значение</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Категория", categories[p.category]],
                ["Модель", p.title],
                ["Характеристики", p.spec],
                ["Гарантия", "12 месяцев"],
              ].map(([label, value]) => (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
