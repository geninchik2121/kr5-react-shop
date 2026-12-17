import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  filterProducts,
  relatedProducts,
  cartTotals,
  addItem,
  cleanCart,
} from "../src/utils/productUtils.js";
import { validateForm, initialForm } from "../src/utils/formValidation.js";
const products = JSON.parse(
  readFileSync(new URL("../public/products.json", import.meta.url)),
);
test("12 товаров, уникальные id и числовые цены", () => {
  assert.equal(products.length, 12);
  assert.equal(new Set(products.map((p) => p.id)).size, 12);
  assert.ok(products.every((p) => Number.isFinite(p.price)));
});
test("поиск, категория, наличие и сортировка не мутируют исходный массив", () => {
  const ids = products.map((p) => p.id);
  assert.equal(filterProducts(products, { search: "axis" }).length, 3);
  assert.equal(
    filterProducts(products, { category: "mouse", available: true }).length,
    2,
  );
  const sorted = filterProducts(products, { sort: "asc" });
  assert.ok(sorted.every((p, i) => !i || sorted[i - 1].price <= p.price));
  assert.deepEqual(
    products.map((p) => p.id),
    ids,
  );
  assert.equal(filterProducts(products, { search: "абракадабра" }).length, 0);
});
test("похожие товары — та же категория, без текущей модели", () => {
  const current = products.find((p) => p.id === 1);
  assert.deepEqual(
    relatedProducts(products, current).map((p) => p.id),
    [2, 3],
  );
  assert.equal(relatedProducts([], current).length, 0);
});
test("корзина: добавление, количество и скидка", () => {
  let cart = addItem([], 1);
  cart = addItem(cart, 1);
  assert.deepEqual(cart, [{ id: 1, qty: 2 }]);
  assert.deepEqual(cartTotals(cart, products, true), {
    subtotal: 12980,
    discount: 1298,
    total: 11682,
  });
  assert.deepEqual(
    cleanCart(
      [
        { id: 999, qty: 1 },
        { id: 6, qty: 1 },
      ],
      products,
    ),
    [],
  );
});
test("валидация заявки", () => {
  assert.equal(Object.keys(validateForm(initialForm)).length, 5);
  assert.deepEqual(
    validateForm({
      name: "Тест",
      email: "test@example.com",
      phone: "+7 900 000-00-00",
      product: "1",
      comment: "",
      consent: true,
    }),
    {},
  );
  assert.ok(validateForm({ ...initialForm, phone: "abc" }).phone);
});
