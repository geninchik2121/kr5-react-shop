import { useState } from "react";
import { Link } from "react-router-dom";
import Status from "../components/Status.jsx";
import { rub, cartTotals } from "../utils/productUtils.js";
export default function CartPage({
  products,
  cart,
  setCart,
  promo,
  setPromo,
  loading,
  error,
  retry,
}) {
  const [code, setCode] = useState(promo ? "DONKED10" : "");
  const [message, setMessage] = useState(promo ? "Скидка 10% применена." : "");
  const { subtotal, discount, total } = cartTotals(cart, products, promo);
  const adjust = (id, delta) =>
    setCart((prev) =>
      prev
        .map((row) =>
          row.id === id ? { ...row, qty: Math.min(row.qty + delta, 99) } : row,
        )
        .filter((row) => row.qty > 0),
    );
  if (loading || error) return <Status {...{ loading, error, retry }} />;
  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link> / Корзина
      </nav>
      <div className="page-heading">
        <h1>Корзина</h1>
        <p>Управляйте количеством товаров и применяйте скидку.</p>
      </div>
      <div className="order-layout">
        <section className="panel">
          <h2>Ваши товары</h2>
          {!cart.length ? (
            <p>
              Корзина пуста. <Link to="/catalog">Открыть каталог →</Link>
            </p>
          ) : (
            <>
              {cart.map((row) => {
                const p = products.find((p) => p.id === row.id);
                if (!p) return null;
                return (
                  <article className="cart-row" key={row.id}>
                    <img
                      src={import.meta.env.BASE_URL + "images/" + p.image}
                      alt={p.title}
                      width="100"
                      height="75"
                    />
                    <div className="cart-row__info">
                      <h3>
                        <Link to={"/catalog/" + p.id}>{p.title}</Link>
                      </h3>
                      <p>
                        {rub(p.price)} × {row.qty}
                      </p>
                    </div>
                    <div className="cart-row__controls">
                      <button
                        className="button button--outline"
                        aria-label={"Уменьшить количество " + p.title}
                        onClick={() => adjust(p.id, -1)}
                      >
                        −
                      </button>
                      <button
                        className="button button--outline"
                        aria-label={"Увеличить количество " + p.title}
                        onClick={() => adjust(p.id, 1)}
                      >
                        +
                      </button>
                      <button
                        className="button button--outline"
                        onClick={() =>
                          setCart((prev) =>
                            prev.filter((item) => item.id !== p.id),
                          )
                        }
                      >
                        Удалить
                      </button>
                    </div>
                    <strong>{rub(p.price * row.qty)}</strong>
                  </article>
                );
              })}
              <button
                className="button button--outline"
                onClick={() => {
                  setCart([]);
                  setPromo(false);
                  setCode("");
                  setMessage("Корзина очищена.");
                }}
              >
                Очистить корзину
              </button>
            </>
          )}
        </section>
        <aside className="panel">
          <h2>Итого</h2>
          <p>
            Товары: <strong>{rub(subtotal)}</strong>
          </p>
          <p>
            Скидка: <strong>{rub(discount)}</strong>
          </p>
          <p className="detail-price">{rub(total)}</p>
          <div className="order-form__field">
            <label htmlFor="promo">Промокод</label>
            <input
              id="promo"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="DONKED10"
            />
          </div>
          <button
            type="button"
            className="button button--outline"
            onClick={() => {
              const valid = ["DONKED10", "PORT10"].includes(
                code.trim().toUpperCase(),
              );
              setPromo(valid);
              setMessage(
                valid ? "Скидка 10% применена." : "Промокод не найден.",
              );
            }}
          >
            Применить
          </button>
          <p role="status">{message}</p>
          {cart.length > 0 && (
            <Link className="button" to="/order?product=other">
              К оформлению
            </Link>
          )}
        </aside>
      </div>
    </>
  );
}
