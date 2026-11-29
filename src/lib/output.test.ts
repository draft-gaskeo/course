import { describe, expect, it } from 'vitest';
import { compareOutput, formatOutputForDisplay, normalizeOutput } from './output';

describe('normalizeOutput', () => {
  it('приводит CRLF к LF', () => {
    expect(normalizeOutput('a\r\nb')).toBe('a\nb');
  });

  it('убирает пробелы в конце строк и лишние пустые строки', () => {
    expect(normalizeOutput('один  \nдва\t\n\n\n')).toBe('один\nдва');
  });

  it('не трогает пробелы в начале и внутри строки', () => {
    expect(normalizeOutput('  один два  ')).toBe('  один два');
  });
});

describe('compareOutput', () => {
  it('считает вывод совпадающим после нормализации', () => {
    expect(compareOutput('YES\r\n', 'YES')).toBe(true);
  });

  it('различает регистр и лишний текст', () => {
    expect(compareOutput('yes', 'YES')).toBe(false);
    expect(compareOutput('YES!', 'YES')).toBe(false);
  });

  it('сохраняет значимые пустые строки внутри ответа', () => {
    expect(compareOutput('a\n\nb', 'a\nb')).toBe(false);
  });
});

describe('formatOutputForDisplay', () => {
  it('показывает пустой вывод явно', () => {
    expect(formatOutputForDisplay('')).toContain('пустой вывод');
  });

  it('помечает пробелы', () => {
    expect(formatOutputForDisplay('a b')).toBe('a·b');
  });
});

