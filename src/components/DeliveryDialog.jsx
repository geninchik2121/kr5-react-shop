import { useId, useRef } from "react";

export default function DeliveryDialog() {
  const dialog = useRef(null);
  const headingId = useId();
  return (
    <>
      <button
        type="button"
        className="button button--outline"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        Условия доставки
      </button>
      <dialog className="modal-box" ref={dialog} aria-labelledby={headingId}>
        <h2 id={headingId}>Условия доставки</h2>
        <p>
          Самовывоз и доставка обсуждаются при оформлении заявки. Это учебный
          магазин, реальной оплаты нет.
        </p>
        <form method="dialog">
          <button type="submit" className="button">
            Закрыть
          </button>
        </form>
      </dialog>
    </>
  );
}
