import { describe, expect, it } from 'vitest';
import { examExercises, moduleExercises, trainingExercises } from './exercises';
import { moduleDefinitions } from './modules';

describe('content', () => {
  it('содержит все заявленные задания', () => {
    expect(trainingExercises).toHaveLength(46);
    expect(examExercises).toHaveLength(5);
    expect(moduleExercises.flat()).toHaveLength(51);
  });

  it('не повторяет id заданий', () => {
    const ids = moduleExercises.flat().map((exercise) => exercise.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('у каждого урока есть хотя бы одно задание', () => {
    for (const definition of moduleDefinitions) {
      for (const lessonId of definition.lessonIds) {
        expect(
          trainingExercises.some((exercise) => exercise.lessonId === lessonId),
          `нет заданий у ${lessonId}`,
        ).toBe(true);
      }
    }
  });

  it('у заданий есть тесты, подсказки и решение', () => {
    for (const exercise of moduleExercises.flat()) {
      expect(exercise.tests.length, exercise.id).toBeGreaterThan(0);
      expect(exercise.hints.length, exercise.id).toBeGreaterThanOrEqual(2);
      expect(exercise.solutionCode.trim().length, exercise.id).toBeGreaterThan(0);
      expect(exercise.explanation.trim().length, exercise.id).toBeGreaterThan(0);
      expect(exercise.statement.trim().length, exercise.id).toBeGreaterThan(0);
    }
  });

  it('не подсказывает ввод внутри input() в эталонных решениях', () => {
    for (const exercise of moduleExercises.flat()) {
      expect(exercise.solutionCode, exercise.id).not.toMatch(/\binput\s*\(\s*["']/u);
    }
  });

  it('экзаменационные задачи не привязаны к уроку', () => {
    for (const exercise of examExercises) {
      expect(exercise.lessonId).toBeNull();
      expect(exercise.exam).toBe(true);
    }
  });
});


