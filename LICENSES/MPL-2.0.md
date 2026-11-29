# Mozilla Public License 2.0

Проект поставляет runtime Pyodide, распространяемый по Mozilla Public License 2.0.

Полный текст лицензии доступен по адресу:

<https://mozilla.org/MPL/2.0/>

Исходный код Pyodide:

<https://github.com/pyodide/pyodide>

## Уведомление

This Source Code Form is subject to the terms of the Mozilla Public License, v. 2.0. If a copy of the MPL was not distributed with this file, You can obtain one at <https://mozilla.org/MPL/2.0/>.

## Изменения в поставляемых файлах

В `scripts/sync-pyodide.mjs` файлы `pyodide.mjs` и `pyodide.asm.mjs` копируются как `pyodide.js` и `pyodide.asm.js`; в загрузчике ссылка на `pyodide.asm.mjs` заменяется на `pyodide.asm.js`. Это необходимо для статических серверов, которые не отдают `.mjs` как JavaScript. Логика Pyodide не изменялась.
