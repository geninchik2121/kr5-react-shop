import { Link } from "react-router-dom";
import ProductList from "../components/ProductList.jsx";
import { ProductImage } from "../components/ProductCard.jsx";
import Status from "../components/Status.jsx";
import { categories } from "../utils/productUtils.js";
export default function HomePage({ products, onAdd, loading, error, retry }) {
  return (
    <>
      <section className="hero">
        <div className="hero__copy">
          <p className="eyebrow">Периферия для вашего пространства</p>
          <h1>
            Собери сетап.
            <br />
            Работай и играй.
          </h1>
          <p>
            Клавиатуры, мыши, наушники и мониторы, которые делают каждый день за
            компьютером комфортнее.
          </p>
          <div className="actions">
            <Link to="/catalog" className="button">
              Открыть каталог →
            </Link>
            <button
              type="button"
              className="button button--hero"
              disabled={loading || Boolean(error)}
              onClick={() =>
                document.getElementById("popular")?.scrollIntoView()
              }
            >
              Популярное
            </button>
          </div>
        </div>
        <div className="hero__visual">
          {products[0] ? (
            <ProductImage product={products[0]} lazy={false} />
          ) : (
            <img
              src={import.meta.env.BASE_URL + "images/product-1.webp"}
              alt="Механическая клавиатура"
              width="640"
              height="480"
            />
          )}
          <span>AXIS K75 · МЕХАНИКА</span>
        </div>
      </section>
      <Status {...{ loading, error, retry }} />
      {!loading && !error && (
        <>
          <section className="section">
            <div className="section__heading">
              <h2>Что ищете?</h2>
              <Link to="/catalog" className="text-link">
                Весь каталог →
              </Link>
            </div>
            <div className="category-grid">
              {Object.entries(categories).map(([key, title]) => (
                <Link
                  className="category-card"
                  to={"/category/" + key}
                  key={key}
                >
                  {products.find((p) => p.category === key) && (
                    <ProductImage
                      product={products.find((p) => p.category === key)}
                    />
                  )}
                  <strong>
                    {title} <span>→</span>
                  </strong>
                </Link>
              ))}
            </div>
          </section>
          <section className="section" id="popular">
            <div className="section__heading">
              <h2>Популярные товары</h2>
              <Link to="/catalog">Смотреть все →</Link>
            </div>
            <ProductList
              products={products.filter((p) => [1, 4, 7, 10].includes(p.id))}
              onAdd={onAdd}
            />
          </section>
        </>
      )}
      <section className="section">
        <h2>Всё необходимое для сетапа</h2>
        <div className="benefits">
          <article>
            <h3>Отобранные устройства</h3>
            <p>Понятные характеристики для работы и игр.</p>
          </article>
          <article>
            <h3>Поможем с выбором</h3>
            <p>Сравнивайте модели и задавайте вопросы.</p>
          </article>
          <article>
            <h3>Простой заказ</h3>
            <p>Соберите корзину и подготовьте учебную заявку.</p>
          </article>
        </div>
      </section>
      <section className="help-banner">
        <div>
          <h2>Не знаете, что выбрать?</h2>
          <p>Расскажите о задачах — поможем собрать подходящий комплект.</p>
        </div>
        <Link className="button" to="/order?product=other">
          Оставить заявку
        </Link>
      </section>
    </>
  );
}
