import { Link } from "react-router-dom";
export default function HelpPage() {
  return (
    <>
      <div className="page-heading">
        <h1>Помощь покупателю</h1>
        <p>Доставка, выбор и оформление заявки.</p>
      </div>
      <section className="faq panel">
        <details>
          <summary>Как оформить заказ?</summary>
          <p>Выберите устройство, добавьте его в корзину и заполните заявку.</p>
        </details>
        <details>
          <summary>Есть ли реальная оплата?</summary>
          <p>
            Нет, donkedMouse — учебный проект. Реальной оплаты или отправки данных нет.
          </p>
        </details>
        <details>
          <summary>Как применить промокод?</summary>
          <p>В корзине введите DONKED10 и нажмите «Применить» для скидки 10%.</p>
        </details>
        <Link to="/order" className="button">
          Оставить заявку
        </Link>
      </section>
    </>
  );
}
