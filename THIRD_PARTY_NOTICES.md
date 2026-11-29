# Сторонние компоненты

Проект использует следующие сторонние библиотеки и ресурсы. Все они распространяются по своим лицензиям; перечисление ниже не меняет условия этих лицензий.

## Pyodide

- Версия: 314.0.8
- Лицензия: Mozilla Public License 2.0 (MPL-2.0)
- Исходный код: <https://github.com/pyodide/pyodide>
- Лицензия: <https://mozilla.org/MPL/2.0/>
- Что поставляется: `pyodide.js`, `pyodide.asm.js`, `pyodide.asm.wasm`, `python_stdlib.zip`, `pyodide-lock.json` в `public/pyodide` (генерируется при сборке).
- Изменения: файлы `pyodide.mjs` и `pyodide.asm.mjs` переименованы в `.js`, а в загрузчике `pyodide.js` ссылка на `pyodide.asm.mjs` заменена на `pyodide.asm.js`. Содержимое исполняемого кода не изменялось. Скрипт генерации и полный исходный код доступны в репозитории проекта; исходный Pyodide — по ссылке выше.
- Уведомление MPL 2.0: This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0. If a copy of the MPL was not distributed with this file, You can obtain one at <https://mozilla.org/MPL/2.0/>.

## JavaScript-библиотеки

| Компонент | Лицензия | Ссылка |
|---|---|---|
| React, React DOM | MIT | <https://github.com/facebook/react> |
| React Router | MIT | <https://github.com/remix-run/react-router> |
| CodeMirror 6 | MIT | <https://github.com/codemirror/dev> |
| MDX (`@mdx-js/*`) | MIT | <https://github.com/mdx-js/mdx> |
| `react-markdown` | MIT | <https://github.com/remarkjs/react-markdown> |
| `remark-gfm` | MIT | <https://github.com/remarkjs/remark-gfm> |
| `rehype-highlight` | MIT | <https://github.com/rehypejs/rehype-highlight> |
| highlight.js | BSD-3-Clause | <https://github.com/highlightjs/highlight.js> |
| Vite | MIT | <https://github.com/vitejs/vite> |
| TypeScript | Apache-2.0 | <https://github.com/microsoft/TypeScript> |
| Vitest | MIT | <https://github.com/vitest-dev/vitest> |
| Playwright | Apache-2.0 | <https://github.com/microsoft/playwright> |

Полные тексты лицензий находятся в пакетах в `node_modules` после установки зависимостей и на сайтах проектов.

## Изображения и шрифты

Иллюстрации в теории — собственные SVG-схемы проекта. Внешние изображения и шрифты не используются: интерфейс собирается на системных шрифтах.
