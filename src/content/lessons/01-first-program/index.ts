import Theory from './theory.mdx';
import type { Lesson } from '../../types';
import { exercisesByLesson } from '../../exercises';

export const lesson: Lesson = {
  id: '01-first-program',
  moduleId: 'first-steps',
  number: '1.1',
  title: 'Первая программа',
  summary: 'Запускаем первую программу, знакомимся с print() и строками.',
  goals: [
    'выводить текст через print()',
    'понимать, что строка — это текст в кавычках',
    'выполнять программу по строкам сверху вниз',
  ],
  durationMin: 12,
  Theory,
  exercises: exercisesByLesson['01-first-program'] ?? [],
};

