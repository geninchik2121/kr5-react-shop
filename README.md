# donkedMouse — контрольная работа №5

**Тема:** React или Vue SPA интернет-магазина (вариант React).

## Предметная область

donkedMouse — учебный интернет-магазин компьютерной периферии. В каталоге 12 вымышленных устройств из 4 категорий (клавиатуры, мыши, гарнитуры и мониторы). Карточки, цены, рейтинги и характеристики демонстрационные; товарные изображения созданы специально для проекта и размещены локально в WebP. Отсутствуют реальные платежи и серверная обработка заявок.

**Студент:** Овчинников Александр Сергеевич  
**Группа:** ЭФБО-13-25  
**GitHub:** geninchik2121



## Выбранный вариант

React 19 + Vite 7 + React Router 7, JavaScript/JSX. Функциональные компоненты, props, useState, useEffect, controlled inputs. Используется обычный CSS — Material UI не требуется.

## Запуск

Node.js 20.19+ или 22.12+ (проверено на Node.js 24). В корне проекта:

```bash
npm ci
npm run dev
```

Откройте http://localhost:5173/. Сборка: `npm run build`, проверка production-сборки: `npm run preview`, тесты: `npm test`. Папка node_modules не включена, устанавливается из package-lock.json.

## Структура

```text
kr5-react-shop/
├── public/products.json, images/
├── src/
│   ├── api/productsApi.js
│   ├── components/     # Header, ProductCard, ProductList,
│   │                   # CatalogControls, FormField, Status, DeliveryDialog
│   ├── pages/          # HomePage, CatalogPage, ProductPage, CartPage,
│   │                   # OrderPage, ContactsPage, HelpPage, ThanksPage, NotFoundPage
│   ├── utils/          # productUtils.js, formValidation.js
│   ├── App.jsx, App.css, index.css, main.jsx
├── tests/shop.test.js
├── .github/workflows/pages.yml
├── index.html, vite.config.js, package.json, package-lock.json
├── README.md
└── .gitignore
```

## Маршруты

| Путь (локально) | Страница |
|---|---|
| / | HomePage |
| /catalog | CatalogPage |
| /catalog/:productId | ProductPage, useParams |
| /catalog/999 | «Товар не найден» |
| /category/:category | Каталог выбранной категории |
| /order | OrderPage |
| /cart | CartPage |
| /help | HelpPage |
| /contacts | ContactsPage (условные контакты и переход к заявке) |
| /thanks | ThanksPage (демонстрационное подтверждение) |
| * | NotFoundPage (404) |

При npm run dev используется BrowserRouter: чистые URL. При сборке — HashRouter, чтобы прямые ссылки на GitHub Pages не привели к серверной 404 (например `/#/catalog/1`). Vite base: './' позволяет использовать подкаталог репозитория.

## Архитектура и данные

- App — хранит продукты, загрузку, ошибку, состояние корзины и промокода; передаёт props страницам.
- Header/NavLink — общая навигация и счётчик корзины. ProductCard и ProductList — переиспользуемые карточки и списки; CatalogControls — controlled-фильтры; FormField — label и ошибки; Status — skeleton, ошибка и повтор. DeliveryDialog — доступный модальный диалог с нативным `dialog`, закрытием Escape и кнопкой.
- public/products.json — массив 12 товаров с id, title, category, price, isAvailable, description, badge, rating, spec, image.
- API: `getProducts(signal)` делает fetch JSON, проверяет HTTP-статус и формат; `getProductById(id, signal)` ищет по id, возвращает null для отсутствующей модели. useEffect вызывает загрузку, AbortController отменяет её при размонтировании; при ошибке доступен повтор.
- `submitOrder()` имитирует асинхронный ответ, без передачи личных данных. При подключении backend следует заменить URL/функции API, а также выполнять серверную валидацию.
- productUtils.js: filterProducts через includes/filter и копию sort; cartTotals через reduce; relatedProducts — рекомендации по той же категории без текущего товара; addItem, cleanCart и безопасная работа с localStorage.
- formValidation.js: validateForm возвращает объект ошибок. OrderPage использует controlled value/checked, проверку имени, почты, 10–15 цифр в телефоне, товара, согласия; статус отправки и очистку. После успешной подготовки появляется ссылка на отдельную страницу подтверждения; данные пользователя не передаются в маршрут.

## Самостоятельные доработки

Корзина с количеством, удалением, очисткой и пересчётом; промокод DONKED10 (10%); localStorage; маршруты категории, контактов и помощи; модальный диалог доставки, полная таблица характеристик и похожие товары; переход к популярным товарам и возврат наверх; ошибки, retry, loader/skeleton, адаптивность, доступные подписи и фокус; имитация асинхронной заявки и отдельное подтверждение; 5 автоматических тестов.

## Проверка

1. `npm test` — данные, фильтры, похожие товары, корзина/промокод, валидация.
2. Откройте все маршруты таблицы, отдельно /catalog/1, /catalog/999, /unknown-page.
3. В каталоге: Axis → 3; категория Мыши вместе с Axis → пусто; сброс; сортировка и фильтр наличия.
4. Добавьте Axis K75 дважды → 12 980 ₽; DONKED10 → 11 682 ₽. Перезагрузка сохраняет состояние. Уменьшите количество, удалите и очистите.
5. В заявке проверьте пустую/неверную/корректную форму и переход к подтверждению; данных на сервер не отправляется.
6. Для демонстрации API-ошибки в DevTools Network заблокируйте products.json, обновите страницу. Снимите блокировку и нажмите «Повторить загрузку».
7. Откройте «Контакты» в шапке и подвале, выберите «Написать нам»; в карточке товара откройте «Условия доставки», закройте Escape и кнопкой, перейдите к похожему товару.
8. Проверьте ширину 360/430/600/768/1024/1440 и консоль. Особенность: скринридер-тестирование отдельно.

## Публикация

Готов workflow GitHub Actions: Settings → Pages → Source → GitHub Actions. Затем Actions → Deploy to GitHub Pages → Run workflow (или новый push main). Workflow выполняет npm ci, npm run build и публикует dist. Публичный адрес указан ниже.
## Репозиторий и публикация

- Репозиторий: https://github.com/geninchik2121/kr5-react-shop
- GitHub Pages: https://geninchik2121.github.io/kr5-react-shop/

Исходный код размещён в отдельном репозитории. Для публикации сайта включите GitHub Pages: Settings → Pages → GitHub Actions. После развёртывания проверьте ссылку.

## Защита

Объясните назначение основных файлов и покажите рабочие сценарии из раздела «Проверка». Ответы на контрольные вопросы находятся в DEFENSE.md этого проекта; общий комплект также содержит сводный файл «Ответы к защите.md».
