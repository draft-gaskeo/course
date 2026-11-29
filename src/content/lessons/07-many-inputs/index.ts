import Theory from './theory.mdx';
import type { Lesson } from '../../types';
import { exercisesByLesson } from '../../exercises';

export const lesson: Lesson = {
  id: '07-many-inputs',
  moduleId: 'input',
  number: '3.2',
  title: 'Несколько значений',
  summary: 'Читаем несколько строк в нужном порядке и собираем ответ.',
  goals: [
    'читать несколько значений подряд',
    'не путать порядок ввода',
    'работать с дробными числами',
  ],
  durationMin: 14,
  Theory,
  exercises: exercisesByLesson['07-many-inputs'] ?? [],
};

