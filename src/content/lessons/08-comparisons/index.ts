import Theory from './theory.mdx';
import type { Lesson } from '../../types';
import { exercisesByLesson } from '../../exercises';

export const lesson: Lesson = {
  id: '08-comparisons',
  moduleId: 'conditions',
  number: '4.1',
  title: 'Сравнения и if',
  summary: 'Boolean, операторы сравнения и первые ветвления.',
  goals: [
    'сравнивать числа и получать True/False',
    'писать if/else с отступами',
    'выбирать большее из двух значений',
  ],
  durationMin: 16,
  Theory,
  exercises: exercisesByLesson['08-comparisons'] ?? [],
};

