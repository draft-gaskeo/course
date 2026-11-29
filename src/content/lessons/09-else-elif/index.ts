import Theory from './theory.mdx';
import type { Lesson } from '../../types';
import { exercisesByLesson } from '../../exercises';

export const lesson: Lesson = {
  id: '09-else-elif',
  moduleId: 'conditions',
  number: '4.2',
  title: 'else и elif',
  summary: 'Цепочки условий, вложенность и порядок проверок.',
  goals: [
    'использовать elif для нескольких вариантов',
    'выбирать правильный порядок условий',
    'не дублировать одинаковый код',
  ],
  durationMin: 16,
  Theory,
  exercises: exercisesByLesson['09-else-elif'] ?? [],
};

