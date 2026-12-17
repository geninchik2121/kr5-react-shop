import { Link } from "react-router-dom";
export default function NotFoundPage() {
  return (
    <div className="panel">
      <p className="eyebrow">404</p>
      <h1>Страница не найдена</h1>
      <p>Проверьте адрес или вернитесь к каталогу.</p>
      <Link className="button" to="/">
        На главную
      </Link>
    </div>
  );
}
