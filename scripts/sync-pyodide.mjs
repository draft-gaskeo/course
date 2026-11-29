import { cp, mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const sourceDir = join(root, 'node_modules', 'pyodide');
const targetDir = join(root, 'public', 'pyodide');
const marker = join(targetDir, '.version');

// .mjs-файлы переименовываем в .js: так Pyodide работает и на простых статических
// серверах вроде `python -m http.server`, которые не отдают application/javascript
// для расширения .mjs.
const copyFiles = ['pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json'];

async function readVersion() {
  const pkg = JSON.parse(await readFile(join(sourceDir, 'package.json'), 'utf8'));
  return pkg.version;
}

async function main() {
  let version;
  try {
    version = await readVersion();
  } catch {
    console.error(
      'Не найден пакет pyodide в node_modules. Сначала выполните: npm install --ignore-scripts',
    );
    process.exit(1);
  }

  const markerValue = `${version}-esm-to-js-1`;
  const required = ['pyodide.js', 'pyodide.asm.js', 'pyodide.asm.wasm', 'python_stdlib.zip', 'pyodide-lock.json'];
  let complete = true;
  for (const file of required) {
    const info = await stat(join(targetDir, file)).catch(() => null);
    if (!info?.isFile() || info.size === 0) complete = false;
  }
  try {
    const current = (await readFile(marker, 'utf8')).trim();
    if (complete && current === markerValue) {
      console.log(`Pyodide ${version} уже синхронизирован.`);
      return;
    }
  } catch {
    // маркера ещё нет — копируем
  }

  await rm(targetDir, { recursive: true, force: true });
  await mkdir(targetDir, { recursive: true });

  for (const file of copyFiles) {
    const source = join(sourceDir, file);
    const info = await stat(source).catch(() => null);
    if (!info) {
      console.error(`Не найден обязательный файл Pyodide: ${file}`);
      process.exit(1);
    }
    await cp(source, join(targetDir, file));
  }

  const loader = await readFile(join(sourceDir, 'pyodide.mjs'), 'utf8');
  const renamedLoader = loader.replaceAll('pyodide.asm.mjs', 'pyodide.asm.js');
  await writeFile(join(targetDir, 'pyodide.js'), renamedLoader, 'utf8');
  await cp(join(sourceDir, 'pyodide.asm.mjs'), join(targetDir, 'pyodide.asm.js'));

  await writeFile(marker, `${markerValue}\n`, 'utf8');
  console.log(`Pyodide ${version} скопирован в public/pyodide (ESM → .js).`);
}

await main();

