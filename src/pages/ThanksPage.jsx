import { Link, useLocation } from "react-router-dom";

export default function ThanksPage() {
  const { state } = useLocation();
  return (
    <div className="page-heading">
      <h1>
        {state?.prepared ? "Заявка подготовлена" : "Подтверждение заявки"}
      </h1>
      <p>
        Это учебная страница подтверждения. Данные не отправляются на сервер.
      </p>
      <div className="actions">
        <Link className="button" to="/catalog">
          Вернуться в каталог
        </Link>
        <Link className="button button--outline" to="/order">
          Новая заявка
        </Link>
      </div>
    </div>
  );
}
