# Свадебная открытка — GitHub Pages

Статический сайт без сборки и внешних библиотек. HTML-разметка, CSS и JavaScript разделены по отдельным файлам.

## Структура проекта

```text
wedding-invitation-github-pages/
├── index.html             # Только HTML-разметка
├── css/
│   ├── fonts.css           # Подключение шрифтов
│   ├── base.css            # Базовые стили, карточка, типографика, палитра и адаптивность
│   └── opening.css         # Заставка и анимация разъезжающихся колосьев
├── js/
│   └── main.js             # Открытие открытки (один клик, без повторного запуска)
├── fonts/
│   ├── gabriola.woff2      # Облегчённый шрифт (~50 КБ), его загружают браузеры
│   ├── gabriola.ttf        # Исходный шрифт (1,8 МБ), запасной вариант
│   └── README.txt
├── .nojekyll
└── README.md
```

## 1. Добавьте шрифт Gabriola

Скопируйте файл шрифта в папку `fonts` и назовите его **`gabriola.ttf`** (строчными буквами — на GitHub Pages регистр в путях важен). В `css/fonts.css` уже настроено подключение по адресу `../fonts/gabriola.ttf`.

Папка должна выглядеть так:

```text
fonts/
├── gabriola.woff2
└── gabriola.ttf
```

`gabriola.woff2` — урезанная копия `gabriola.ttf`: только латиница, кириллица и знаки препинания, без стилистических наборов, которые страница не использует. Вместо 1,8 МБ браузер загружает около 50 КБ, поэтому на мобильном интернете текст сразу отображается нужным шрифтом. `index.html` подгружает этот файл заранее (`<link rel="preload">`), а `gabriola.ttf` остаётся запасным вариантом для браузеров без поддержки WOFF2.

Если вы замените `gabriola.ttf`, пересоберите `gabriola.woff2` (нужен Python):

```bash
pip install fonttools brotli
pyftsubset fonts/gabriola.ttf --unicodes="U+0020-007E,U+00A0-00FF,U+0131,U+0152-0153,U+02BC,U+02C6,U+02DA,U+02DC,U+0400-045F,U+0490-0491,U+2000-206F,U+20AC,U+20BD,U+2116,U+2122,U+2212" --flavor=woff2 --name-IDs='*' --output-file=fonts/gabriola.woff2
```

Сам шрифт в комплект не включён. Перед публикацией проверьте, что лицензия файла разрешает веб-встраивание и публичное размещение.

## 2. Проверьте сайт локально

Откройте терминал в корне проекта и запустите:

```bash
python3 -m http.server 8000
```

Откройте `http://localhost:8000` в браузере. Для остановки сервера нажмите `Ctrl+C`.

## 3. Загрузите проект на GitHub

1. Создайте репозиторий, например `wedding-invitation`.
2. Загрузите **содержимое папки проекта** в корень репозитория. Не загружайте ZIP как единственный файл.
3. Проверьте, что `index.html` лежит в корне репозитория.

Через Git это можно сделать так:

```bash
git init
git add .
git commit -m "Add wedding invitation"
git branch -M main
git remote add origin https://github.com/ВАШ_ЛОГИН/wedding-invitation.git
git push -u origin main
```

Если репозиторий уже подключён, не выполняйте повторно `git init` и `git remote add`.

## 4. Включите GitHub Pages

В репозитории откройте **Settings → Pages → Build and deployment** и выберите:

- **Source:** `Deploy from a branch`
- **Branch:** `main`
- **Folder:** `/(root)`

Нажмите **Save**. Адрес опубликованного сайта появится на этой же странице. Обычно он имеет вид:

```text
https://ВАШ_ЛОГИН.github.io/wedding-invitation/
```

## Примечание по путям

Все локальные ресурсы подключаются относительными путями (`./css/...`, `./js/...`, `./fonts/...`), поэтому проект работает и в корне домена, и в подпапке GitHub Pages.
