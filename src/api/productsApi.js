// API-интерфейс изолирует компоненты от формата хранилища.
// Позже URL можно заменить на настоящий backend без переписывания страниц.
export async function getProducts(signal) {
  const response = await fetch(import.meta.env.BASE_URL + "products.json", {
    signal,
  });
  if (!response.ok)
    throw new Error("Не удалось получить каталог (" + response.status + ")");
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error("Неверный формат каталога");
  return data;
}
export async function getProductById(productId, signal) {
  const products = await getProducts(signal);
  return (
    products.find((product) => String(product.id) === String(productId)) ?? null
  );
}
export function submitOrder() {
  // Имитация запроса: персональные данные не уходят в сеть.
  return new Promise((resolve) =>
    setTimeout(() => resolve({ status: "success" }), 500),
  );
}
