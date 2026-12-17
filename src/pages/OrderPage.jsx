import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { submitOrder } from "../api/productsApi.js";
import { initialForm, validateForm } from "../utils/formValidation.js";
import FormField from "../components/FormField.jsx";
export default function OrderPage({ products }) {
  const [query] = useSearchParams();
  const [values, setValues] = useState({
      ...initialForm,
      product: query.get("product") || "",
    }),
    [errors, setErrors] = useState({}),
    [sending, setSending] = useState(false),
    [message, setMessage] = useState(""),
    [prepared, setPrepared] = useState(false);
  const update = (name, value) => {
    const next = { ...values, [name]: value };
    setValues(next);
    if (errors[name])
      setErrors((prev) => ({ ...prev, [name]: validateForm(next)[name] }));
  };
  async function submit(e) {
    e.preventDefault();
    const next = validateForm(values);
    if (
      values.product &&
      values.product !== "other" &&
      !products.some((p) => String(p.id) === values.product)
    )
      next.product = "Выберите товар из списка.";
    setErrors(next);
    setMessage("");
    setPrepared(false);
    if (Object.keys(next).length) {
      document.getElementById(Object.keys(next)[0])?.focus();
      return;
    }
    setSending(true);
    try {
      await submitOrder();
      setMessage(
        "Заявка успешно подготовлена. Данные не отправлялись на сервер.",
      );
      setPrepared(true);
      setValues({ ...initialForm });
      setErrors({});
    } catch {
      setMessage("Не удалось подготовить заявку. Попробуйте снова.");
    } finally {
      setSending(false);
    }
  }
  const field = (id, label, type, autoComplete) => (
    <FormField id={id} label={label} error={errors[id]}>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        required
        value={values[id]}
        onChange={(e) => update(id, e.target.value)}
        aria-invalid={Boolean(errors[id])}
        aria-describedby={id + "-error"}
      />
    </FormField>
  );
  return (
    <>
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/">Главная</Link> / Заявка
      </nav>
      <div className="page-heading">
        <h1>Оформить заявку</h1>
        <p>Демонстрационная форма. Вводите только тестовые данные.</p>
      </div>
      <div className="order-layout">
        <section className="panel">
          <h2>Контактные данные</h2>
          <form className="order-form" noValidate onSubmit={submit}>
            <div className="form-grid">
              {field("name", "Имя *", "text", "given-name")}
              {field("email", "Электронная почта *", "email", "email")}
              {field("phone", "Телефон *", "tel", "tel")}
              <FormField
                id="product"
                label="Товар или тема *"
                error={errors.product}
              >
                <select
                  id="product"
                  name="product"
                  required
                  value={values.product}
                  onChange={(e) => update("product", e.target.value)}
                  aria-describedby="product-error"
                  aria-invalid={Boolean(errors.product)}
                >
                  <option value="">Выберите товар</option>
                  {products.map((p) => (
                    <option key={p.id} value={String(p.id)}>
                      {p.title}
                    </option>
                  ))}
                  <option value="other">Консультация / корзина</option>
                </select>
              </FormField>
            </div>
            <FormField id="comment" label="Комментарий">
              <textarea
                id="comment"
                name="comment"
                rows="4"
                value={values.comment}
                onChange={(e) => update("comment", e.target.value)}
              />
            </FormField>
            <div className="checkbox">
              <input
                id="consent"
                type="checkbox"
                required
                checked={values.consent}
                onChange={(e) => update("consent", e.target.checked)}
                aria-invalid={Boolean(errors.consent)}
                aria-describedby="consent-error"
              />
              <label htmlFor="consent">
                Согласен на обработку данных в демонстрационной форме *
              </label>
            </div>
            <small className="field-error" id="consent-error">
              {errors.consent}
            </small>
            <p className="muted">* Обязательные поля.</p>
            {message && (
              <p className="notice" role="status">
                {message}
              </p>
            )}
            {prepared && (
              <Link to="/thanks" state={{ prepared: true }}>
                Посмотреть подтверждение →
              </Link>
            )}
            <button className="button" type="submit" disabled={sending}>
              {sending ? "Подготавливаем…" : "Подготовить заявку"}
            </button>
          </form>
        </section>
        <aside className="panel order-summary">
          <h2>Что дальше?</h2>
          <ol>
            <li>Выбираете устройство.</li>
            <li>Заполняете форму.</li>
            <li>Получаете подтверждение учебной заявки.</li>
          </ol>
          <p>Приложение имитирует обработку заявки без запроса к серверу.</p>
          <Link to="/catalog">← Вернуться в каталог</Link>
        </aside>
      </div>
    </>
  );
}
