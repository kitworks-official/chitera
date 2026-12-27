# Chitera — SEO Setup

Документ описывает SEO-аудит, внедрённую инфраструктуру, порядок подтверждения владения и повторной публикации сайта.

- Сайт: https://chitera.surge.sh/
- Хостинг: Surge.sh
- Канонический адрес: `https://chitera.surge.sh/`
- Дата работ: 31.10.2026

---

## 1. Результаты первоначального аудита

### Архитектура проекта

- Проект — **одностраничный статический сайт** без сборщика, `package.json` и npm-скриптов.
- Публикуемая директория — **корень проекта** (в нём лежит `index.html`).
- Конфигурация Surge — файл `CNAME` со значением `chitera.surge.sh`. Отдельного `surge.json`/`.surge.yml` нет.
- Публикация выполняется CLI Surge (`surge <папка> chitera.surge.sh`); аккаунт Surge авторизован локально.
- Языки: русский (по умолчанию), английский и немецкий. Переключение выполняется на клиенте через JS и `localStorage`; отдельные URL для языков отсутствуют.
- Публичные страницы/маршруты: только `/` (одностраничник с якорями `#home`, `#features`, `#network`, `#interface`, `#offline`, `#playlists`, `#download`). Других индексируемых страниц нет.

### Что было в `<head>` до изменений

- `lang="ru"`, `charset="UTF-8"`, `viewport`, `theme-color`, favicon `icon.png`.
- Title: `Chitera — Музыка без лишнего`.
- Meta description (краткое описание приложения).
- **Отсутствовали:** canonical, meta robots, Open Graph, Twitter Cards, JSON-LD, robots.txt, sitemap.xml, OG-изображение.
- Тексты интерфейса подставлялись только через JS (`data-i18n`), поэтому в исходном HTML заголовки и описания были пустыми — краулеры без рендеринга JS не видели контента.

### Состояние опубликованной версии до работ

- `https://chitera.surge.sh/` — HTTP 200.
- `/robots.txt` — HTTP 200, но содержимое `User-agent: * / Disallow: /` (блокировка индексации).
- `/sitemap.xml` — 404.
- `/googlee5403e3a06aee74d.html` — 404 (файл ещё не был опубликован).
- OG-изображение — отсутствовало.

### Ключевое ограничение Surge

На бесплатных поддоменах `*.surge.sh` Surge **принудительно заменяет пользовательский `robots.txt`** на:

```
User-agent: *
Disallow: /
```

Это осознанная политика платформы (защита от линк-ферм), подтверждённая разработчиком Surge: https://github.com/sintaxi/surge/issues/288. На собственном домене (custom domain) файл `robots.txt` отдаётся как загружен.

**Следствие:** пока сайт живёт на `chitera.surge.sh`, поисковые роботы будут получать запрет обхода. Правильный `robots.txt` уже лежит в публикуемой директории и начнёт отдаваться автоматически после подключения собственного домена в Surge (без изменения хостинга).

---

## 2. Созданные и изменённые файлы

### Изменено

| Файл | Что изменено |
|---|---|
| `index.html` | SEO-метаданные в `<head>`, JSON-LD, статический русский текст вместо пустых `data-i18n`-заглушек (90 элементов). Дизайн, разметка, JS и функционал не менялись. |

### Создано

| Файл | Назначение |
|---|---|
| `robots.txt` | Разрешение обхода и ссылка на sitemap. |
| `sitemap.xml` | Карта сайта с единственным реальным URL. |
| `og-image.png` | Open Graph-изображение 1200×630 с оригинальной иконкой. |
| `.surgeignore` | Исключает служебные файлы (`SEO_SETUP.md`, сам `.surgeignore`) из публикации. |
| `SEO_SETUP.md` | Этот документ. |

### Не изменялось

- `googlee5403e3a06aee74d.html` — оригинальный файл Google, байт в байт (SHA-256 `0dc88ea4049034622f8df068cbac8adbccc49c22d5153e7f3e4f55f152c97ad1`).
- `CNAME`, `icon.png`, `screenshot_1.png`, `screenshot_2.png`, `screenshot_3.png` — без изменений.

---

## 3. Внедрённые SEO-механизмы

### Title и description

- Title: `Chitera — музыкальный плеер для Android и клиент YouTube Music` (63 символа).
- Description: `Chitera — музыкальное приложение для Android и клиент YouTube Music: быстрый поиск, плейлисты, офлайн-музыка и встроенный обход замедления YouTube.` (147 символов).
- Естественно покрывают запросы: Chitera, музыкальное приложение/плеер для Android, клиент YouTube Music, офлайн-музыка.
- Дубли title/description отсутствуют (на сайте одна страница).

### Canonical и meta robots

```html
<link rel="canonical" href="https://chitera.surge.sh/">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
```

Случайного `noindex` нет.

### Open Graph и Twitter Cards

- `og:type=website`, `og:site_name=Chitera`, абсолютные `og:url` и `og:image`.
- Указаны размеры изображения (1200×630) и `og:image:alt`.
- `og:locale=ru_RU` и альтернативы `en_US`, `de_DE`.
- Twitter/X: `summary_large_image` с тем же изображением.
- OG-картинка: `https://chitera.surge.sh/og-image.png`, собрана из оригинального `icon.png` (без изменения иконки), в фирменной палитре сайта (`#0d0a1f`, `#b8a4ff`, `#f0b4ff`), с логотипом, названием и слоганом «Music. Nothing unnecessary.». Формат 1200×630 PNG, подходит для Telegram, Discord, Facebook, X.

### Favicon и метаданные

```html
<link rel="icon" href="icon.png" sizes="1024x1024">
<link rel="apple-touch-icon" href="icon.png">
<meta name="application-name" content="Chitera">
<meta name="theme-color" content="#0d0a1f">
```

### Кодировка и язык

- `<meta charset="UTF-8">`, файл в UTF-8.
- `<html lang="ru">` (язык по умолчанию). При переключении языка JS обновляет `document.documentElement.lang` на `en`/`de`.

### Мультиязычность и hreflang

Отдельных URL для языков нет: RU/EN/DE переключаются на клиенте, контент находится по одному адресу. Поэтому hreflang **намеренно не добавлен** — он должен ссылаться на реально существующие локализованные URL. После появления языковых разделов (например, `/en/`, `/de/`) hreflang нужно будет добавить по схеме:

```html
<link rel="alternate" hreflang="ru" href="https://chitera.surge.sh/">
<link rel="alternate" hreflang="en" href="https://chitera.surge.sh/en/">
<link rel="alternate" hreflang="de" href="https://chitera.surge.sh/de/">
<link rel="alternate" hreflang="x-default" href="https://chitera.surge.sh/">
```

### Structured Data (JSON-LD)

Размечено в `<head>`:

- `WebSite` — `url`, `name`, `description`, `inLanguage` (ru/en/de).
- `SoftwareApplication` — `name`, `alternateName` («Chitera Music Player»), `applicationCategory=MultimediaApplication`, `operatingSystem=Android`, `softwareVersion=1.6`, `downloadUrl`, скриншоты, `isAccessibleForFree`, `offers` (0 RUB), автор `Lynx`.

Использованы только данные с сайта: версия 1.6, Android, бесплатность, автор Lynx, ссылка на APK. Рейтинги, отзывы, количество установок, издатель-организация **не выдумывались**. `Organization` не добавлена, так как подтверждённых данных об организации нет.

### Статический контент для краулеров

Все элементы с `data-i18n` теперь содержат русский текст прямо в HTML. JS при загрузке подставляет текст выбранного языка, поэтому для пользователей поведение не изменилось, а поисковые роботы видят заголовки, описания и текст без выполнения JavaScript.

### robots.txt

```
User-agent: *
Allow: /

Sitemap: https://chitera.surge.sh/sitemap.xml
```

### sitemap.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://chitera.surge.sh/</loc>
    <lastmod>2026-10-31</lastmod>
  </url>
</urlset>
```

Содержит только реально существующую страницу. Служебные URL и ошибки не включены.

---

## 4. Файл подтверждения Google

- Оригинальное имя: `googlee5403e3a06aee74d.html`.
- Содержимое (53 байта, без изменений): `google-site-verification: googlee5403e3a06aee74d.html`.
- Размещён в корне публикуемой директории, поэтому доступен по адресу:
  `https://chitera.surge.sh/googlee5403e3a06aee74d.html`
- Файл не переименовывался и не редактировался (SHA-256 до и после совпадает).

---

## 5. Как отправить Sitemap в Google Search Console

1. Открыть https://search.google.com/search-console/ и добавить ресурс типа «URL-prefix»: `https://chitera.surge.sh/`.
2. Подтвердить владение методом «HTML-файл» — файл уже опубликован по адресу выше. Нажать «Проверить».
3. После подтверждения: раздел **Индексирование → Файлы Sitemap → Добавить новую карту сайта**.
4. Ввести `sitemap.xml` (полный адрес: `https://chitera.surge.sh/sitemap.xml`), нажать «Отправить».
5. Проверить статус «Успешно» и отсутствие ошибок.
6. Для ускорения: **Проверка URL** → ввести `https://chitera.surge.sh/` → «Запросить индексирование».

**Важно:** пока сайт на `chitera.surge.sh`, Google будет получать от Surge `Disallow: /`. Sitemap может быть прочитан, но индексация будет заблокирована robots.txt. Более того, сервис подтверждения владения тоже может не получить файл из-за этого запрета. Если подтверждение не проходит — единственное решение без смены хостинга: подключить собственный домен к этому же проекту Surge (см. раздел 8).

---

## 6. Как зарегистрировать Chitera в Bing Webmaster Tools

1. Открыть https://www.bing.com/webmasters/ и войти.
2. «Добавить сайт» → `https://chitera.surge.sh/`.
3. Подтвердить владение: проще всего импортировать сайт из Google Search Console либо добавить `<meta name="msvalidate.01">` / XML-файл.
4. В разделе **Sitemaps** отправить `https://chitera.surge.sh/sitemap.xml`.
5. Проверить отчёт об индексировании.

Bing также соблюдает robots.txt, поэтому действует то же ограничение Surge.

---

## 7. Как зарегистрировать Chitera в Яндекс Вебмастере

1. Открыть https://webmaster.yandex.ru/ и войти.
2. «Добавить сайт» → `https://chitera.surge.sh/`.
3. Подтвердить владение: HTML-файл, meta-тег или DNS.
4. Раздел **Индексирование → Файлы Sitemap** → добавить `https://chitera.surge.sh/sitemap.xml`.
5. Проверить «Диагностику сайта» и статус robots.txt.

Яндекс также учитывает robots.txt — ограничение Surge сохраняется.

---

## 8. Что владелец должен сделать самостоятельно

1. **Подтвердить владение в Google Search Console** (файл уже опубликован, нужен только клик «Подтвердить»).
2. **Отправить sitemap** в Google, Bing и Яндексе.
3. **Решить проблему robots.txt** — единственное корректное решение без смены хостинга: подключить собственный домен к этому же проекту Surge (Surge поддерживает custom domains бесплатно). После подключения:
   - `robots.txt` начнёт отдаваться из проекта;
   - в Search Console/Яндексе нужно добавить новый домен как ресурс;
   - заменить все абсолютные URL (`canonical`, OG, JSON-LD, sitemap, robots) на новый домен;
   - проверить перенаправления со старого адреса, если он нужен.
4. **Не менять файл** `googlee5403e3a06aee74d.html` и не удалять его из публикуемой директории.
5. При обновлении контента обновлять `<lastmod>` в `sitemap.xml`.
6. При появлении языковых URL добавить hreflang (раздел 3).

---

## 9. Как повторно публиковать сайт через Surge

Публикуемая директория — корень проекта. Служебные файлы исключены через `.surgeignore` (синтаксис как у `.gitignore`).

```bash
# из корня проекта
surge . chitera.surge.sh
```

Проверка перед деплоем:

```bash
# все обязательные файлы на месте
ls index.html robots.txt sitemap.xml og-image.png googlee5403e3a06aee74d.html
```

После деплоя проверить:

```bash
curl -I https://chitera.surge.sh/
curl -I https://chitera.surge.sh/googlee5403e3a06aee74d.html
curl    https://chitera.surge.sh/robots.txt
curl    https://chitera.surge.sh/sitemap.xml
curl -I https://chitera.surge.sh/og-image.png
```

Домен и `CNAME` менять не нужно. Новый поддомен не создавать.

### Примечание о кэше Surge

Surge кэширует файлы на edge-нодах и обычно обновляет их при публикации. Если после деплоя отдаётся старая версия, можно очистить кэш:

```bash
surge chitera.surge.sh debug bust
```

Для `robots.txt` на `*.surge.sh` это не поможет: файл подменяется платформой на уровне политики.

---

## 10. Чек-лист после публикации

- [x] `/` отдаёт HTTP 200 и обновлённый HTML.
- [x] `/googlee5403e3a06aee74d.html` — HTTP 200, содержимое совпадает байт в байт.
- [x] `/sitemap.xml` — HTTP 200, валидный XML.
- [x] `/og-image.png` — HTTP 200, PNG 1200×630.
- [x] canonical указывает на `https://chitera.surge.sh/`.
- [x] meta robots не содержит `noindex`.
- [ ] `/robots.txt` разрешает обход — **заблокировано политикой Surge для `*.surge.sh`**; заработает на custom domain.

---

## 11. Результаты публикации (31.10.2026)

Опубликовано из корня проекта командой `surge . chitera.surge.sh` (10 публичных файлов; `SEO_SETUP.md` и `.surgeignore` исключены).

| URL | HTTP | Проверка |
|---|---|---|
| https://chitera.surge.sh/ | 200 | title, description, canonical, OG, Twitter, JSON-LD присутствуют |
| https://chitera.surge.sh/googlee5403e3a06aee74d.html | 200 | 53 байта, SHA-256 `0dc88ea4049034622f8df068cbac8adbccc49c22d5153e7f3e4f55f152c97ad1`, совпадает с оригиналом |
| https://chitera.surge.sh/sitemap.xml | 200 | валидный XML, один URL |
| https://chitera.surge.sh/og-image.png | 200 | PNG 1200×630 |
| https://chitera.surge.sh/robots.txt | 200 | **отдаётся подменённый Surge `Disallow: /`** (ограничение платформы) |
| https://chitera.surge.sh/SEO_SETUP.md | 404 | служебный файл не публикуется |
| https://chitera.surge.sh/.surgeignore | 404 | служебный файл не публикуется |

Дополнительно проверено в браузере: страница рендерится, переключение RU/EN/DE работает, `document.documentElement.lang` обновляется, ошибок JS нет (кроме предсуществующих 404 на `screenshot_4.png`/`screenshot_5.png`, для которых в коде есть base64-фолбэк).
