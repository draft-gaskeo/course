import type { Lesson, Module } from './types';
import { moduleDefinitions } from './modules';
import { lesson as lesson01 } from './lessons/01-first-program';
import { lesson as lesson02 } from './lessons/02-errors';
import { lesson as lesson03 } from './lessons/03-variables';
import { lesson as lesson04 } from './lessons/04-arithmetic';
import { lesson as lesson05 } from './lessons/05-output';
import { lesson as lesson06 } from './lessons/06-input';
import { lesson as lesson07 } from './lessons/07-many-inputs';
import { lesson as lesson08 } from './lessons/08-comparisons';
import { lesson as lesson09 } from './lessons/09-else-elif';
import { lesson as lesson10 } from './lessons/10-logic';
import { lesson as lesson11 } from './lessons/11-for-range';
import { lesson as lesson12 } from './lessons/12-accumulators';
import { lesson as lesson13 } from './lessons/13-sequences';
import { lesson as lesson14 } from './lessons/14-while';
import { lesson as lesson15 } from './lessons/15-strings';
import { lesson as lesson16 } from './lessons/16-camera-task';
import {
  allExercises,
  examExercises,
  trainingExercises,
} from './exercises';

const lessonRegistry: Record<string, Lesson> = {
  [lesson01.id]: lesson01,
  [lesson02.id]: lesson02,
  [lesson03.id]: lesson03,
  [lesson04.id]: lesson04,
  [lesson05.id]: lesson05,
  [lesson06.id]: lesson06,
  [lesson07.id]: lesson07,
  [lesson08.id]: lesson08,
  [lesson09.id]: lesson09,
  [lesson10.id]: lesson10,
  [lesson11.id]: lesson11,
  [lesson12.id]: lesson12,
  [lesson13.id]: lesson13,
  [lesson14.id]: lesson14,
  [lesson15.id]: lesson15,
  [lesson16.id]: lesson16,
};

export const modules: Module[] = moduleDefinitions.map((definition) => ({
  id: definition.id,
  title: definition.title,
  shortTitle: definition.shortTitle,
  description: definition.description,
  lessons: definition.lessonIds.map((lessonId) => {
    const lesson = lessonRegistry[lessonId];
    if (!lesson) throw new Error(`В курсе нет урока с id ${lessonId}`);
    return lesson;
  }),
}));

export const allLessons = modules.flatMap((module) => module.lessons);

export { allExercises, examExercises, trainingExercises };

export function getLessonById(id: string): Lesson | undefined {
  return allLessons.find((lesson) => lesson.id === id);
}

export function getModuleByLessonId(lessonId: string): Module | undefined {
  return modules.find((module) => module.lessons.some((lesson) => lesson.id === lessonId));
}

