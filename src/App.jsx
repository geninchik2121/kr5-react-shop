import { useEffect, useState } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { getProducts } from "./api/productsApi.js";
import {
  loadStorage,
  saveStorage,
  addItem,
  cleanCart,
} from "./utils/productUtils.js";
import Header from "./components/Header.jsx";
import HomePage from "./pages/HomePage.jsx";
import CatalogPage from "./pages/CatalogPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import OrderPage from "./pages/OrderPage.jsx";
import HelpPage from "./pages/HelpPage.jsx";
import ContactsPage from "./pages/ContactsPage.jsx";
import ThanksPage from "./pages/ThanksPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import "./App.css";
export default function App() {
  const [products, setProducts] = useState([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [attempt, setAttempt] = useState(0);
  const [cart, setCart] = useState(() => {
    const data = loadStorage("port-cart-v5", []);
    return Array.isArray(data)
      ? data.filter(
          (row) =>
            Number.isInteger(row?.id) &&
            Number.isInteger(row?.qty) &&
            row.qty > 0 &&
            row.qty <= 99,
        )
      : [];
  });
  const [promo, setPromo] = useState(
    () => loadStorage("port-promo-v5", false) === true,
  );
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const titles = {
      "/": "Главная",
      "/catalog": "Каталог",
      "/cart": "Корзина",
      "/order": "Заявка",
      "/contacts": "Контакты",
      "/help": "Помощь",
      "/thanks": "Подтверждение заявки",
    };
    document.title =
      "donkedMouse — " +
      (titles[location.pathname] ||
        (location.pathname.startsWith("/catalog/") ||
        location.pathname.startsWith("/category/")
          ? "Каталог"
          : "Страница не найдена"));
  }, [location.pathname]);
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError("");
    getProducts(controller.signal)
      .then((data) => {
        setProducts(data);
        setCart((prev) => cleanCart(prev, data));
        setLoading(false);
      })
      .catch((e) => {
        if (e.name !== "AbortError") {
          setError(e.message);
          setLoading(false);
        }
      });
    return () => controller.abort();
  }, [attempt]);
  useEffect(() => saveStorage("port-cart-v5", cart), [cart]);
  useEffect(() => saveStorage("port-promo-v5", promo), [promo]);
  const onAdd = (p) => {
    if (p.isAvailable) setCart((prev) => addItem(prev, p.id));
  };
  const shared = {
    products,
    onAdd,
    loading,
    error,
    retry: () => setAttempt((n) => n + 1),
  };
  return (
    <>
      <a
        href="#main"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        К основному содержимому
      </a>
      <Header count={cart.reduce((sum, row) => sum + row.qty, 0)} />
      <main id="main" className="container" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage {...shared} />} />
          <Route path="/catalog" element={<CatalogPage {...shared} />} />
          <Route
            path="/category/:category"
            element={<CatalogPage {...shared} />}
          />
          <Route
            path="/catalog/:productId"
            element={<ProductPage products={products} onAdd={onAdd} />}
          />
          <Route
            path="/order"
            element={<OrderPage key={location.search} products={products} />}
          />
          <Route
            path="/cart"
            element={
              <CartPage {...shared} {...{ cart, setCart, promo, setPromo }} />
            }
          />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
          <Route path="/thanks" element={<ThanksPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <Link to="/" className="site-header__logo">
              donkedMouse<span>.</span>
            </Link>
            <p>Учебный магазин компьютерной периферии.</p>
          </div>
          <div>
            <Link to="/help">Доставка и оплата</Link>
            <Link to="/contacts">Связаться с нами</Link>
            <button
              type="button"
              className="footer-top"
              onClick={() => window.scrollTo({ top: 0 })}
            >
              Наверх ↑
            </button>
          </div>
          <p>© 2026 donkedMouse · Учебный проект</p>
        </div>
      </footer>
    </>
  );
}
