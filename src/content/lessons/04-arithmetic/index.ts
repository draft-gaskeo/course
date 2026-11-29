import Theory from './theory.mdx';
import type { Lesson } from '../../types';
import { exercisesByLesson } from '../../exercises';

export const lesson: Lesson = {
  id: '04-arithmetic',
  moduleId: 'numbers',
  number: '2.2',
  title: 'Арифметика',
  summary: 'Целые и дробные числа, пять операций и остаток от деления.',
  goals: [
    'различать int и float',
    'использовать //, % и **',
    'понимать приоритет операций и скобки',
  ],
  durationMin: 16,
  Theory,
  exercises: exercisesByLesson['04-arithmetic'] ?? [],
};

