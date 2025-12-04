# Fruits in Choco - Landing Page

Новая версия сайта-визитки на React + TypeScript без интеграции с бэкендом.

## Установка

```bash
npm install
```

## Запуск

```bash
npm start
```

Откроется на [http://localhost:3000](http://localhost:3000)

## Сборка

```bash
npm run build
```

## Структура проекта

```
src/
├── components/         # Переиспользуемые компоненты
│   ├── Header/
│   ├── Footer/
│   └── EmblaCarousel/
├── pages/             # Страницы
│   └── Main/          # Главная страница с секциями
├── data/              # Моковые данные
├── types/             # TypeScript типы
├── utils/             # Утилиты
└── styles/            # Глобальные стили
```

## Замена изображений

Все изображения сейчас используют placeholder'ы. Замените их на реальные в:
- `src/data/mockData.ts` - для категорий, слайдов и отзывов
- Компоненты `AboutUs.tsx`, `HowToOrder.tsx`, `Advantages.tsx` - для статических изображений
