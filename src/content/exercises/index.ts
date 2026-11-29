import type { Exercise } from '../types';
import { module1Exercises } from './module-1';
import { module2Exercises } from './module-2';
import { module3Exercises } from './module-3';
import { module4Exercises } from './module-4';
import { module5Exercises } from './module-5';
import { module6Exercises } from './module-6';
import { module7Exercises } from './module-7';

export const moduleExercises = [
  module1Exercises,
  module2Exercises,
  module3Exercises,
  module4Exercises,
  module5Exercises,
  module6Exercises,
  module7Exercises,
];

export const allExercises: Exercise[] = moduleExercises.flat();
export const examExercises = allExercises.filter((exercise) => exercise.exam);
export const trainingExercises = allExercises.filter((exercise) => !exercise.exam);

export const exercisesByLesson: Record<string, Exercise[]> = Object.fromEntries(
  Object.entries(
    trainingExercises.reduce<Record<string, Exercise[]>>((acc, exercise) => {
      if (!exercise.lessonId) return acc;
      acc[exercise.lessonId] ??= [];
      acc[exercise.lessonId].push(exercise);
      return acc;
    }, {}),
  ),
);

export function getExercise(id: string): Exercise | undefined {
  return allExercises.find((exercise) => exercise.id === id);
}

