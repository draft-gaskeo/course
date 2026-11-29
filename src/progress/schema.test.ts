import { describe, expect, it } from 'vitest';
import {
  createEmptyProgress,
  isProgressState,
  parseProgress,
  sanitizeImportedProgress,
} from './schema';

describe('progress schema', () => {
  it('создаёт пустой прогресс с корректными датами', () => {
    const progress = createEmptyProgress(new Date('2026-01-02T10:00:00.000Z'));
    expect(progress.version).toBe(1);
    expect(progress.startedAt).toBe('2026-01-02T10:00:00.000Z');
    expect(progress.exercises).toEqual({});
    expect(isProgressState(progress)).toBe(true);
  });

  it('не принимает мусор вместо прогресса', () => {
    expect(parseProgress('{')).toBeNull();
    expect(parseProgress('{"version": 2}')).toBeNull();
    expect(isProgressState({ version: 1 })).toBe(false);
  });

  it('парсит сохранённый прогресс и нормализует поля', () => {
    const raw = JSON.stringify({
      version: 1,
      startedAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-02T00:00:00.000Z',
      lastLessonId: '01-first-program',
      theory: { '01-first-program': '2026-01-02T00:00:00.000Z', broken: 'не дата' },
      exercises: {
        'm1-hello': { attempts: 2, solvedAt: '2026-01-02T00:00:00.000Z' },
        bad: { attempts: -3 },
      },
      exam: { bestScore: 9 },
    });

    const parsed = parseProgress(raw);
    expect(parsed).not.toBeNull();
    expect(parsed?.theory.broken).toBeUndefined();
    expect(parsed?.exercises.bad?.attempts).toBe(0);
    expect(parsed?.exam.bestScore).toBe(3);
  });

  it('при импорте отбрасывает неизвестные уроки и задания', () => {
    const state = createEmptyProgress();
    const result = sanitizeImportedProgress(
      {
        ...state,
        theory: { '01-first-program': '2026-01-01T00:00:00.000Z', unknown: '2026-01-01T00:00:00.000Z' },
        exercises: {
          'm1-hello': { attempts: 1, solvedAt: '2026-01-01T00:00:00.000Z' },
          unknown: { attempts: 1 },
        },
      },
      new Set(['01-first-program']),
      new Set(['m1-hello']),
    );

    expect(result.state?.theory).toEqual({
      '01-first-program': '2026-01-01T00:00:00.000Z',
    });
    expect(result.state?.exercises).toEqual({
      'm1-hello': { attempts: 1, solvedAt: '2026-01-01T00:00:00.000Z' },
    });
    expect(result.warnings.length).toBe(2);
  });

  it('возвращает предупреждение для чужого файла', () => {
    const result = sanitizeImportedProgress({ hello: 'world' }, new Set(), new Set());
    expect(result.state).toBeNull();
    expect(result.warnings[0]).toContain('не похож');
  });
});

