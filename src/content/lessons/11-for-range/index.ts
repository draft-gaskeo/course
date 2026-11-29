import Theory from './theory.mdx';
import type { Lesson } from '../../types';
import { exercisesByLesson } from '../../exercises';

export const lesson: Lesson = {
  id: '11-for-range',
  moduleId: 'loops',
  number: '5.1',
  title: 'Цикл for и range',
  summary: 'Повторяем действия заданное число раз.',
  goals: [
    'понимать, какие числа выдаёт range',
    'писать цикл for с отступом',
    'выводить последовательности и суммы',
  ],
  durationMin: 18,
  Theory,
  exercises: exercisesByLesson['11-for-range'] ?? [],
};

