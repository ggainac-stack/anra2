# ANRA — сайт натуральной косметики

Статический сайт (HTML/CSS/JS, без сборки). Готов к публикации.

## Структура
- `index.html` — главная
- `catalog.html` — каталог
- `product.html` — карточка товара (`?id=<товар>`)
- `about.html` — о бренде
- `b2b.html` — опт и сотрудничество
- `certificates.html` — сертификаты и качество
- `stores.html` — где купить
- `blog.html` — блог и рецепты
- `anra.css`, `fonts.css` — стили
- `common.js`, `home.js`, `catalog.js`, `product.js`, `blog.js`, `articles.js`, `i18n.js` — логика
- `assets/` — изображения, видео, логотипы

## Публикация на GitHub Pages
1. Создайте репозиторий и загрузите все файлы из этой папки (вместе с папкой `assets/`).
2. Settings → Pages → Source: ветка `main`, папка `/ (root)` → Save.
3. Сайт откроется по адресу `https://<логин>.github.io/<репозиторий>/`.

## Заметки
- Фото/видео товаров подставляются автоматически по реестру в `common.js` (`PRODIMG`).
- Видео в баннере: главная — `assets/hero-video.mp4`, опт — `assets/prod-video.mp4`.
- Мультиязычность (RU/EN/FR/ZH) — `i18n.js`, переключение без перезагрузки.
