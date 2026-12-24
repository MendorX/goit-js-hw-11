# Пошук зображень · ДЗ №11

[Відкрити галерею](https://mendorx.github.io/goit-js-hw-11/)

Введи пошукове слово, наприклад `ocean`, і натисни **Search**. Щоб відкрити
велике фото, натисни на картку. Стрілки перемикають фотографії, а Escape
закриває перегляд.

Якщо з’явиться вікно **Connect to Pixabay**, введи власний ключ із
[документації Pixabay](https://pixabay.com/api/docs/#api_search_images). Він
залишається в пам’яті до оновлення сторінки.

## Локальний запуск

1. Встанови залежності командою `npm install`.
2. Скопіюй `.env.example` у `.env.local` у корені проєкту. Після
   `VITE_PIXABAY_API_KEY=` встав свій
   [ключ Pixabay](https://pixabay.com/api/docs/#api_search_images).
3. Запусти `npm run dev` і відкрий адресу, яку покаже Vite.

## Структура

- `src/js/pixabay-api.js` виконує запити через Axios і зберігає результати в
  пам’яті відкритої сторінки до 24 годин.
- `src/js/render-functions.js` додає картки, оновлює GLightbox і перемикає
  [індикатор завантаження](https://cssloaders.github.io/).
- `src/main.js` обробляє форму, перевіряє результати й показує сповіщення
  iziToast.

## Збірка

Для перевірки форматування виконай `npx prettier --check src`, для збірки —
`npm run build`. GitHub Actions публікує зміни з гілки `main` на GitHub Pages.
Якщо додати секрет репозиторію `VITE_PIXABAY_API_KEY`, він стане доступним у
браузері відвідувачам статичної сторінки, оскільки вона звертається до Pixabay
напряму.
