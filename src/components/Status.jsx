export default function Status({ loading, error, retry }) {
  if (loading)
    return (
      <section className="status-panel" aria-live="polite" aria-busy="true">
        <p>Загружаем данные…</p>
        <div className="product-grid" aria-hidden="true">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="skeleton" />
          ))}
        </div>
      </section>
    );
  if (error)
    return (
      <section className="panel status-panel" role="alert">
        <h2>Не удалось загрузить данные</h2>
        <p>{error}</p>
        <button className="button" onClick={retry}>
          Повторить загрузку
        </button>
      </section>
    );
  return null;
}
