import Theory from './theory.mdx';
import type { Lesson } from '../../types';
import { exercisesByLesson } from '../../exercises';

export const lesson: Lesson = {
  id: '14-while',
  moduleId: 'loops',
  number: '5.4',
  title: 'Цикл while',
  summary: 'Цикл по условию, счётчик и защита от бесконечности.',
  goals: [
    'писать while с условием',
    'менять переменную внутри цикла',
    'понимать, когда цикл закончится',
  ],
  durationMin: 18,
  Theory,
  exercises: exercisesByLesson['14-while'] ?? [],
};

