import { useState } from "react";
import { Link } from "react-router-dom";
import { categories, rub } from "../utils/productUtils.js";
export function ProductImage({ product, lazy = true }) {
  const base = import.meta.env.BASE_URL + "images/";
  return (
    <img
      src={base + product.image}
      srcSet={
        base +
        "product-" +
        product.id +
        "-small.webp 320w, " +
        base +
        product.image +
        " 640w"
      }
      sizes="(max-width: 650px) 90vw, 300px"
      alt={product.title}
      width="640"
      height="480"
      loading={lazy ? "lazy" : "eager"}
    />
  );
}
export default function ProductCard({ product: p, onAdd }) {
  const [notice, setNotice] = useState(false);
  return (
    <article className="product-card">
      {p.badge && <span className="product-card__badge">{p.badge}</span>}
      <Link className="product-card__image" to={"/catalog/" + p.id}>
        <ProductImage product={p} />
      </Link>
      <div className="product-card__body">
        <p className="product-card__category">
          {categories[p.category]} · ★ {p.rating}
        </p>
        <h3 className="product-card__title">{p.title}</h3>
        <p className="product-card__description">{p.description}</p>
        <p
          className={
            "product-card__stock" +
            (p.isAvailable ? "" : " product-card__stock--out")
          }
        >
          {p.isAvailable ? "В наличии" : "Под заказ"}
        </p>
        <div className="product-card__bottom">
          <strong className="product-card__price">{rub(p.price)}</strong>
          <Link className="button button--outline" to={"/catalog/" + p.id}>
            Подробнее
          </Link>
          <button
            type="button"
            className="button"
            disabled={!p.isAvailable}
            onClick={() => {
              onAdd(p);
              setNotice(true);
            }}
          >
            {p.isAvailable ? "В корзину" : "Нет в наличии"}
          </button>
        </div>
        <p role="status" className="cart-notice">
          {notice ? "Товар добавлен." : ""}
        </p>
      </div>
    </article>
  );
}
