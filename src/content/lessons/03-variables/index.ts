import Theory from './theory.mdx';
import type { Lesson } from '../../types';
import { exercisesByLesson } from '../../exercises';

export const lesson: Lesson = {
  id: '03-variables',
  moduleId: 'numbers',
  number: '2.1',
  title: 'Переменные',
  summary: 'Сохраняем значения в переменные и меняем их.',
  goals: [
    'создавать переменные и давать им понятные имена',
    'присваивать новое значение поверх старого',
    'выводить несколько значений одной командой',
  ],
  durationMin: 12,
  Theory,
  exercises: exercisesByLesson['03-variables'] ?? [],
};

