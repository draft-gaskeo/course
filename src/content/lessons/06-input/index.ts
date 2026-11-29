import Theory from './theory.mdx';
import type { Lesson } from '../../types';
import { exercisesByLesson } from '../../exercises';

export const lesson: Lesson = {
  id: '06-input',
  moduleId: 'input',
  number: '3.1',
  title: 'Ввод: input()',
  summary: 'Получаем данные от пользователя и превращаем строки в числа.',
  goals: [
    'читать строку через input()',
    'преобразовывать её в int или float',
    'понимать, откуда берётся ValueError',
  ],
  durationMin: 14,
  Theory,
  exercises: exercisesByLesson['06-input'] ?? [],
};

