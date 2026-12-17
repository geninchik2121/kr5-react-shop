export const initialForm = {
  name: "",
  email: "",
  phone: "",
  product: "",
  comment: "",
  consent: false,
};
export function validateForm(form) {
  const errors = {};
  if (form.name.trim().length < 2)
    errors.name = "Введите имя (не менее двух символов).";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()))
    errors.email = "Введите корректный e-mail.";
  const digits = form.phone.replace(/\D/g, "");
  if (
    !/^\+?[\d\s()-]+$/.test(form.phone.trim()) ||
    digits.length < 10 ||
    digits.length > 15
  )
    errors.phone = "Введите телефон: 10–15 цифр.";
  if (!form.product) errors.product = "Выберите товар или тему.";
  if (!form.consent) errors.consent = "Подтвердите согласие.";
  return errors;
}
