import { NavLink, Link } from "react-router-dom";
export default function Header({ count }) {
  const links = [
    ["/", "Главная"],
    ["/catalog", "Каталог"],
    ["/cart", "Корзина"],
    ["/order", "Заявка"],
    ["/contacts", "Контакты"],
    ["/help", "Помощь"],
  ];
  const menu = () => (
    <ul className="site-nav__list">
      {links.map(([to, label]) => (
        <li className="site-nav__item" key={to}>
          <NavLink
            end={to === "/"}
            to={to}
            className={({ isActive }) =>
              "site-nav__link" + (isActive ? " site-nav__link--active" : "")
            }
          >
            {label}
            {to === "/cart" && <span className="count"> {count}</span>}
          </NavLink>
        </li>
      ))}
    </ul>
  );
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="site-header__logo">
          donkedMouse<span>.</span>
        </Link>
        <nav className="site-nav" aria-label="Основная навигация">
          {menu()}
        </nav>
        <details
          className="mobile-menu"
          onClick={(e) => {
            if (e.target.closest("a")) e.currentTarget.open = false;
          }}
        >
          <summary>Меню ☰</summary>
          <nav className="mobile-nav" aria-label="Мобильная навигация">
            {menu()}
          </nav>
        </details>
      </div>
    </header>
  );
}
