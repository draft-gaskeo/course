import type { Lesson, LessonStatus, Module } from '@/content/types';
import type { ProgressState } from './schema';

export function isExerciseSolved(progress: ProgressState, exerciseId: string): boolean {
  return Boolean(progress.exercises[exerciseId]?.solvedAt);
}

export function isTheoryRead(progress: ProgressState, lessonId: string): boolean {
  return Boolean(progress.theory[lessonId]);
}

export function getLessonStatus(lesson: Lesson, progress: ProgressState): LessonStatus {
  const theory = isTheoryRead(progress, lesson.id);
  const solved = lesson.exercises.filter((exercise) => isExerciseSolved(progress, exercise.id));
  const attempts = lesson.exercises.some(
    (exercise) => (progress.exercises[exercise.id]?.attempts ?? 0) > 0,
  );

  if (theory && solved.length === lesson.exercises.length) return 'completed';
  if (!theory && solved.length === 0 && !attempts) return 'not-started';
  if (theory && solved.length === 0 && !attempts) return 'theory-read';
  return 'in-progress';
}

export function getModuleStats(module: Module, progress: ProgressState) {
  const lessons = module.lessons.length;
  const completedLessons = module.lessons.filter(
    (lesson) => getLessonStatus(lesson, progress) === 'completed',
  ).length;
  const exercises = module.lessons.reduce((sum, lesson) => sum + lesson.exercises.length, 0);
  const solvedExercises = module.lessons.reduce(
    (sum, lesson) =>
      sum + lesson.exercises.filter((exercise) => isExerciseSolved(progress, exercise.id)).length,
    0,
  );
  return {
    lessons,
    completedLessons,
    exercises,
    solvedExercises,
    percent: lessons === 0 ? 0 : Math.round((completedLessons / lessons) * 100),
  };
}

export function getOverallStats(modules: Module[], progress: ProgressState) {
  let lessons = 0;
  let completedLessons = 0;
  let exercises = 0;
  let solvedExercises = 0;

  for (const module of modules) {
    const stats = getModuleStats(module, progress);
    lessons += stats.lessons;
    completedLessons += stats.completedLessons;
    exercises += stats.exercises;
    solvedExercises += stats.solvedExercises;
  }

  return {
    lessons,
    completedLessons,
    exercises,
    solvedExercises,
    percent: lessons === 0 ? 0 : Math.round((completedLessons / lessons) * 100),
  };
}

export function getContinueLesson(modules: Module[], progress: ProgressState): Lesson | null {
  if (progress.lastLessonId) {
    for (const module of modules) {
      const lesson = module.lessons.find((item) => item.id === progress.lastLessonId);
      if (lesson && getLessonStatus(lesson, progress) !== 'completed') return lesson;
    }
  }

  for (const module of modules) {
    for (const lesson of module.lessons) {
      if (getLessonStatus(lesson, progress) !== 'completed') return lesson;
    }
  }

  return modules[modules.length - 1]?.lessons.at(-1) ?? null;
}

export function getNextLesson(modules: Module[], lessonId: string): Lesson | null {
  const lessons = modules.flatMap((module) => module.lessons);
  const index = lessons.findIndex((lesson) => lesson.id === lessonId);
  if (index < 0) return null;
  return lessons[index + 1] ?? null;
}

export function getPreviousLesson(modules: Module[], lessonId: string): Lesson | null {
  const lessons = modules.flatMap((module) => module.lessons);
  const index = lessons.findIndex((lesson) => lesson.id === lessonId);
  if (index <= 0) return null;
  return lessons[index - 1] ?? null;
}

export function getModuleForLesson(modules: Module[], lessonId: string): Module | null {
  return modules.find((module) => module.lessons.some((lesson) => lesson.id === lessonId)) ?? null;
}

