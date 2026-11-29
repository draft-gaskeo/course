import Theory from './theory.mdx';
import type { Lesson } from '../../types';
import { exercisesByLesson } from '../../exercises';

export const lesson: Lesson = {
  id: '16-camera-task',
  moduleId: 'exam',
  number: '7.1',
  title: 'Разбор задачи про камеры',
  summary: 'Собираем всё вместе: разбираем экзаменационную задачу по шагам.',
  goals: [
    'читать условие и выделять данные',
    'планировать решение до написания кода',
    'проверять границы и формат вывода',
    'писать полную программу без подсказок',
  ],
  durationMin: 20,
  Theory,
  exercises: exercisesByLesson['16-camera-task'] ?? [],
};

