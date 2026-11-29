import Theory from './theory.mdx';
import type { Lesson } from '../../types';
import { exercisesByLesson } from '../../exercises';

export const lesson: Lesson = {
  id: '15-strings',
  moduleId: 'strings',
  number: '6.1',
  title: 'Строки и вывод',
  summary: 'Минимум строк: кавычки, склейка, f-strings и YES/NO.',
  goals: [
    'выводить строки и не добавлять лишний текст',
    'вставлять значения в текст через f-строку',
    'выводить YES или NO по условию',
  ],
  durationMin: 12,
  Theory,
  exercises: exercisesByLesson['15-strings'] ?? [],
};

