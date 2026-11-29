import Theory from './theory.mdx';
import type { Lesson } from '../../types';
import { exercisesByLesson } from '../../exercises';

export const lesson: Lesson = {
  id: '05-output',
  moduleId: 'numbers',
  number: '2.3',
  title: 'Округление и вывод',
  summary: 'round() для среднего, f-строки для текста и денег.',
  goals: [
    'выводить число с одним или двумя знаками после запятой',
    'использовать f-строки',
    'не путать round() и формат',
  ],
  durationMin: 14,
  Theory,
  exercises: exercisesByLesson['05-output'] ?? [],
};


