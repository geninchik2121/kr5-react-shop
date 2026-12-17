import { Link } from "react-router-dom";
export default function HelpPage() {
  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link> / Помощь
      </nav>
      <div className="page-heading">
        <h1>Помощь покупателю</h1>
        <p>Доставка, выбор и оформление заявки.</p>
      </div>
      <section className="faq panel" aria-label="Частые вопросы">
        <details>
          <summary>Как оформить заказ?</summary>
          <p>Выберите устройство, добавьте его в корзину и заполните заявку.</p>
        </details>
        <details>
          <summary>Есть ли реальная оплата?</summary>
          <p>
            Нет, donkedMouse — учебный проект. Реальной оплаты или отправки
            данных нет.
          </p>
        </details>
        <details>
          <summary>Как выбрать устройство?</summary>
          <p>
            Откройте каталог, найдите категорию и сравните характеристики в
            карточках.
          </p>
        </details>
        <details>
          <summary>Что значит «Под заказ»?</summary>
          <p>
            В демонстрационных данных товар временно недоступен. Можно оставить
            заявку на консультацию.
          </p>
        </details>
        <details>
          <summary>Как применить промокод?</summary>
          <p>
            В корзине введите DONKED10 и нажмите «Применить» для скидки 10%.
          </p>
        </details>
        <div className="actions">
          <Link to="/order" className="button">
            Оставить заявку
          </Link>
          <Link to="/contacts" className="button button--outline">
            Контакты
          </Link>
        </div>
      </section>
    </>
  );
}
