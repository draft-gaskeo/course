import Theory from './theory.mdx';
import type { Lesson } from '../../types';
import { exercisesByLesson } from '../../exercises';

export const lesson: Lesson = {
  id: '12-accumulators',
  moduleId: 'loops',
  number: '5.2',
  title: 'Накопление',
  summary: 'Сумма, счётчик, среднее и максимум в цикле.',
  goals: [
    'инициализировать накопитель до цикла',
    'обновлять сумму и счётчик на каждом шаге',
    'считать среднее после цикла',
  ],
  durationMin: 18,
  Theory,
  exercises: exercisesByLesson['12-accumulators'] ?? [],
};

