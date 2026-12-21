# Lumin Shop

- Самое важное правило! Все переиспользуемые методы, функции и интерфейсы выносятся отдельно, чтоб не было повторений в файлах и сохранялся самый важный принцип реактивного программирования.

- Основной функционал выносить в отдельные хуки в папке `shared/hooks`, чтоб компоненты слишком не разростались

- Константы, которые в будущем возможно нужно будет изменять вручную: конфиги, настройки и т.д..

- Все повторяющиеся стили (цвет текста, бэкграунда, кнопок и т.д.) выносить отдельно в global.css и переиспользовать с соответсвующим именем с помощью tailwind.

- За форматирование файлов отвечает Prettier, чтоб код был читаемый

---

Организация импортов (Barrel Exports)

- Создание index.ts: Если директория содержит 3 и более модулей или компонентов, предназначенных для использования в других частях проекта, создай в ней файл index.ts с реэкспортом (export { ... } from './...') публичных сущностей.
- Внешние импорты: При импорте модулей из такой директории в другие части проекта всегда импортируй их через корень директории (через index.ts), а не напрямую из вложенных файлов.
	- ✅ Правильно: import { Button, Input } from '@/components/ui';
	- ❌ Неправильно: import { Button } from '@/components/ui/Button';
- Внутренние импорты: Файлы внутри одной директории должны импортировать друг друга напрямую (./Button), а не через ./index, чтобы избежать циклических зависимостей.
- Исключения: Не создавай index.ts в директориях маршрутизации (например, app/ или pages/ в Next.js) и не смешивай в одном index.ts серверный и клиентский код ('use client').

---

- `app/` — Next.js App Router. В `app/(root)/` лежат публичные страницы с общим каркасом. Страницы остаются короткими и связывают сервисы с компонентами.
- `shared/components/` — общие компоненты разметки, витрины и интерактивного интерфейса. `shared/components/ui/` — примитивы UI. Серверный рендеринг используется по умолчанию. Клиентские границы ставятся у интерактивных компонентов. Компоненты, необходимые только одному разделу, размещаются рядом с соответствии с его именем в отдельной папке внутри `shared/components/name`.
- `shared/data/` — демонстрационные записи и справочники. `shared/lib/` — небольшие функции без зависимостей от UI. `shared/store/` — общее состояние Zustand.
- `services/` — граница доступа к данным и интеграциям. Подключайте будущий API через этот слой. Каталог пользовательского интерфейса зависит от типов и сервиса, конкретный источник можно заменить.
- `types/` — общие модели и контракты магазина. `public/` — локальные ресурсы. Импорты из корня идут через `@/*`.
- Сохраняйте подтверждённые публичные URL с завершающим слешем. Карта находится в `docs/public-pages.md`. В пилотном каталоге три товара с SEO-метаданными. Отправка заявок включается через серверный флаг. Оплата и доставка подключаются отдельными задачами.
- Проверки перед сдачей: `npm run lint`, `npm run typecheck`, `npm run build` и затронутые сценарии в браузере.

Эталон оформления — [публичная витрина Lumin](https://lumin-shop-dusky.vercel.app/). Сохраняйте её сетку, адаптив, типографику, цвета, фотографии и иконки. Точный исходный CSS лежит в `app/styles/storefront.css`, разметка хранится в компонентах React, а исходные данные пилотных товаров лежат в `shared/data/reference-products.json`, согласованные ресурсы — в `public/assets/`. Сверяйте результат на десктопе и мобильном при одном состоянии интерфейса.

Стек проекта — Next.js App Router, TypeScript, Tailwind CSS и Zustand. Добавляйте библиотеки для форм, запросов и аутентификации по мере появления соответствующих сценариев.

## Серверная часть

Архитектурный ориентир — [next-pizza-copy](https://github.com/AGTim7/next-pizza-copy). Сервер работает внутри Next.js.

- `prisma/` хранит схему, миграции, сид и единый клиент PostgreSQL.
- `app/api/` содержит HTTP-маршруты. `app/actions.ts` содержит Server Actions для операций интерфейса.
- `shared/lib/*.server.ts` содержит серверную логику. `services/` сохраняет контракт витрины и связывает её с источником данных.
- Заказы рассчитываются в копейках, проверяются по актуальным SKU и сохраняются транзакционно.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
