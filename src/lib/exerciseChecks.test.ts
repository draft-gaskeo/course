import { describe, expect, it } from 'vitest';
import type { Exercise } from '@/content/types';
import { checkExerciseRequirements } from './exerciseChecks';

function makeExercise(overrides: Partial<Exercise> = {}): Exercise {
  return {
    id: 'test',
    lessonId: null,
    title: 'Тест',
    difficulty: 1,
    statement: '',
    inputFormat: '',
    outputFormat: '',
    examples: [],
    starterCode: '',
    tests: [],
    hints: [],
    solutionCode: '',
    explanation: '',
    ...overrides,
  };
}

describe('checkExerciseRequirements', () => {
  const exercise = makeExercise({
    requiredVariables: [
      { name: 'name', label: 'Переменная name', type: 'str', value: 'Аня' },
      { name: 'speed', label: 'Переменная speed', type: 'int', value: 60 },
    ],
    requiredPatterns: [{ pattern: 'print\\s*\\(name', message: 'Печать через name' }],
  });

  it('принимает переменные с нужными значениями', () => {
    const results = checkExerciseRequirements(
      exercise,
      'name = "Аня"\nspeed = 60\nprint(name, speed)',
      { name: 'Аня', speed: 60 },
    );
    expect(results.every((result) => result.passed)).toBe(true);
  });

  it('не принимает жёстко зашитый вывод без переменных', () => {
    const results = checkExerciseRequirements(exercise, 'print("Аня", 60)', {});
    expect(results.filter((result) => !result.passed)).toHaveLength(3);
  });

  it('проверяет тип и значение', () => {
    const results = checkExerciseRequirements(exercise, 'speed = "60"', { speed: '60' });
    const speed = results.find((result) => result.label === 'Переменная speed');
    expect(speed?.passed).toBe(false);
    expect(speed?.hint).toContain('int');
  });

  it('проверяет обязательную конструкцию в коде', () => {
    const results = checkExerciseRequirements(exercise, 'print(60)', { name: 'Аня', speed: 60 });
    const print = results.find((result) => result.label === 'Печать через name');
    expect(print?.passed).toBe(false);
  });
});

