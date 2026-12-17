import { Link } from "react-router-dom";

export default function ContactsPage() {
  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link> / Контакты
      </nav>
      <div className="page-heading">
        <h1>Связь с donkedMouse</h1>
        <p>Мы поможем с выбором клавиатуры, мыши, монитора или гарнитуры.</p>
      </div>
      <div className="order-layout">
        <section className="panel">
          <h2>Контакты</h2>
          <p>
            Учебный интернет-магазин. Контакты условные, магазин не ведёт
            реальных продаж.
          </p>
          <dl>
            <dt>Город</dt>
            <dd>Москва</dd>
            <dt>Время консультаций</dt>
            <dd>Пн–Пт, 10:00–18:00 (пример)</dd>
            <dt>Электронная почта</dt>
            <dd>donkedmouse@example.com (пример)</dd>
          </dl>
          <Link className="button" to="/order?product=other">
            Написать нам
          </Link>
        </section>
        <aside className="panel">
          <h2>Вопросы и ответы</h2>
          <p>Узнайте, как устроена демонстрационная заявка.</p>
          <Link to="/help">Перейти к разделу помощи →</Link>
        </aside>
      </div>
    </>
  );
}
