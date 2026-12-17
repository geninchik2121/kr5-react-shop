export const categories = {
  keyboard: "Клавиатуры",
  mouse: "Мыши",
  headset: "Наушники",
  monitor: "Мониторы",
};
export const rub = (value) =>
  new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(value);
export function filterProducts(
  products,
  { search = "", category = "", sort = "default", available = false } = {},
) {
  const result = products.filter(
    (p) =>
      p.title.toLowerCase().includes(search.trim().toLowerCase()) &&
      (!category || p.category === category) &&
      (!available || p.isAvailable),
  );
  if (sort === "asc") return [...result].sort((a, b) => a.price - b.price);
  if (sort === "desc") return [...result].sort((a, b) => b.price - a.price);
  if (sort === "title")
    return [...result].sort((a, b) => a.title.localeCompare(b.title));
  return result;
}
// Другие модели той же категории, без текущего товара.
export function relatedProducts(products, product) {
  return products.filter(
    (p) => p.category === product.category && p.id !== product.id,
  );
}
export function cartTotals(cart, products, promo) {
  const subtotal = cart.reduce(
    (sum, row) =>
      sum +
      (products.find((p) => p.id === row.id && p.isAvailable)?.price ?? 0) *
        row.qty,
    0,
  );
  const discount = promo ? Math.round(subtotal * 0.1) : 0;
  return { subtotal, discount, total: subtotal - discount };
}
export function loadStorage(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
export function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* недоступное хранилище */
  }
}
export function addItem(cart, id) {
  return cart.some((row) => row.id === id)
    ? cart.map((row) =>
        row.id === id ? { ...row, qty: Math.min(row.qty + 1, 99) } : row,
      )
    : [...cart, { id, qty: 1 }];
}
export function cleanCart(cart, products) {
  return Array.isArray(cart)
    ? cart.filter(
        (row) =>
          Number.isInteger(row?.qty) &&
          row.qty > 0 &&
          row.qty <= 99 &&
          products.some((p) => p.id === row.id && p.isAvailable),
      )
    : [];
}
