export type ModuleDefinition = {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  lessonIds: string[];
};

export const moduleDefinitions: ModuleDefinition[] = [
  {
    id: 'first-steps',
    title: 'Первые шаги',
    shortTitle: 'Старт',
    description: 'Запускаем первую программу и учимся не бояться ошибок.',
    lessonIds: ['01-first-program', '02-errors'],
  },
  {
    id: 'numbers',
    title: 'Числа',
    shortTitle: 'Числа',
    description: 'Переменные, арифметика и красивый вывод чисел.',
    lessonIds: ['03-variables', '04-arithmetic', '05-output'],
  },
  {
    id: 'input',
    title: 'Ввод',
    shortTitle: 'Ввод',
    description: 'Получаем данные от пользователя и превращаем строки в числа.',
    lessonIds: ['06-input', '07-many-inputs'],
  },
  {
    id: 'conditions',
    title: 'Условия',
    shortTitle: 'Условия',
    description: 'Учим программу выбирать: if, else, elif, and, or, not.',
    lessonIds: ['08-comparisons', '09-else-elif', '10-logic'],
  },
  {
    id: 'loops',
    title: 'Циклы',
    shortTitle: 'Циклы',
    description: 'Повторяем действия, накапливаем сумму и обрабатываем N чисел.',
    lessonIds: ['11-for-range', '12-accumulators', '13-sequences', '14-while'],
  },
  {
    id: 'strings',
    title: 'Строки по минимуму',
    shortTitle: 'Строки',
    description: 'Склеиваем текст и выводим YES/NO — ровно то, что нужно на экзамене.',
    lessonIds: ['15-strings'],
  },
  {
    id: 'exam',
    title: 'Экзамен',
    shortTitle: 'Экзамен',
    description: 'Разбираем задачу про камеры и проверяем всё на итоговой работе.',
    lessonIds: ['16-camera-task'],
  },
];

