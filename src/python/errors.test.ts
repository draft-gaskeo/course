import { describe, expect, it } from 'vitest';
import { explainPythonError } from './errors';
import type { PythonError } from './types';

function error(overrides: Partial<PythonError> = {}): PythonError {
  return {
    kind: 'runtime',
    name: 'ValueError',
    message: "invalid literal for int() with base 10: 'привет'",
    line: 2,
    traceback: 'ValueError: ...',
    ...overrides,
  };
}

describe('explainPythonError', () => {
  it('объясняет int() на нечисловом вводе', () => {
    const explanation = explainPythonError(error());
    expect(explanation.title).toBe('Не число');
    expect(explanation.hint).toContain('int(input())');
    expect(explanation.hint).toContain('Строка 2');
  });

  it('объясняет float() на нечисловом вводе', () => {
    const explanation = explainPythonError(
      error({ message: "could not convert string to float: '12,5'" }),
    );
    expect(explanation.title).toBe('Не число');
    expect(explanation.hint).toContain('12.5');
  });

  it('объясняет отступы', () => {
    const explanation = explainPythonError(
      error({ kind: 'syntax', name: 'IndentationError', message: 'unexpected indent' }),
    );
    expect(explanation.title).toBe('Ошибка в отступах');
    expect(explanation.hint).toContain('4 пробела');
  });

  it('объясняет незакрытую кавычку', () => {
    const explanation = explainPythonError(
      error({
        kind: 'syntax',
        name: 'SyntaxError',
        message: 'unterminated string literal',
      }),
    );
    expect(explanation.title).toBe('Синтаксическая ошибка');
    expect(explanation.hint).toContain('кавычки');
  });

  it('объясняет таймаут', () => {
    const explanation = explainPythonError(
      error({ name: 'TimeoutError', message: 'timeout', line: undefined }),
    );
    expect(explanation.title).toContain('не остановилась');
    expect(explanation.hint).toContain('while');
  });

  it('объясняет неизвестное имя', () => {
    const explanation = explainPythonError(
      error({ name: 'NameError', message: "name 'speed' is not defined" }),
    );
    expect(explanation.hint).toContain('speed');
  });
});

