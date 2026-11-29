import Theory from './theory.mdx';
import type { Lesson } from '../../types';
import { exercisesByLesson } from '../../exercises';

export const lesson: Lesson = {
  id: '10-logic',
  moduleId: 'conditions',
  number: '4.3',
  title: 'Логические операции',
  summary: 'and, or, not и двойные сравнения.',
  goals: [
    'комбинировать условия через and и or',
    'понимать приоритет логических операций',
    'проверять попадание в диапазон',
  ],
  durationMin: 16,
  Theory,
  exercises: exercisesByLesson['10-logic'] ?? [],
};

