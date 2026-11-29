import Theory from './theory.mdx';
import type { Lesson } from '../../types';
import { exercisesByLesson } from '../../exercises';

export const lesson: Lesson = {
  id: '13-sequences',
  moduleId: 'loops',
  number: '5.3',
  title: 'Последовательность из N чисел',
  summary: 'Читаем N чисел и обрабатываем их за один проход.',
  goals: [
    'сначала считать N, затем N значений',
    'находить максимум вручную',
    'комбинировать сумму, счётчик и условие',
  ],
  durationMin: 18,
  Theory,
  exercises: exercisesByLesson['13-sequences'] ?? [],
};

