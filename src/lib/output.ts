/** Нормализация вывода: прощает перевод строки и пробелы в конце, но не смысл. */
export function normalizeOutput(value: string): string {
  return value
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+$/u, ''))
    .join('\n')
    .replace(/\n+$/u, '');
}

export function compareOutput(actual: string, expected: string): boolean {
  return normalizeOutput(actual) === normalizeOutput(expected);
}

/** Показывает пробелы и пустые строки в отладочном выводе. */
export function formatOutputForDisplay(value: string): string {
  if (value === '') return '∅ (пустой вывод)';
  return value.replace(/ /gu, '·').replace(/\t/gu, '→\t');
}

