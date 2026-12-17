export default function FormField({ id, label, error, children }) {
  return (
    <div className="order-form__field">
      <label htmlFor={id}>{label}</label>
      {children}
      <small
        id={id + "-error"}
        className="field-error"
        role={error ? "alert" : undefined}
      >
        {error}
      </small>
    </div>
  );
}
