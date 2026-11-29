import Theory from './theory.mdx';
import type { Lesson } from '../../types';
import { exercisesByLesson } from '../../exercises';

export const lesson: Lesson = {
  id: '02-errors',
  moduleId: 'first-steps',
  number: '1.2',
  title: 'Ошибки — это нормально',
  summary: 'Учимся читать ошибки и исправлять код без паники.',
  goals: [
    'отличать SyntaxError от ошибки во время выполнения',
    'находить в сообщении строку с ошибкой',
    'исправлять кавычки, скобки и отступы',
  ],
  durationMin: 12,
  Theory,
  exercises: exercisesByLesson['02-errors'] ?? [],
};

