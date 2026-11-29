import type { Exercise } from '../types';

export const module2Exercises: Exercise[] = [
  {
    id: 'm2-variables',
    lessonId: '03-variables',
    title: 'Карточка водителя',
    difficulty: 1,
    statement: `Создай две переменные:

- \`name\` со значением \`"Аня"\`;
- \`speed\` со значением \`60\`.

Выведи их одной командой \`print(name, speed)\`. На экране должно получиться:

\`\`\`text
Аня 60
\`\`\`

\`print()\` с несколькими значениями разделяет их пробелом.`,
    inputFormat: 'Нет ввода.',
    outputFormat: 'Одна строка: `Аня 60`',
    examples: [{ stdin: '', stdout: 'Аня 60' }],
    starterCode: '# Создай name и speed\n# Затем выведи их через print(name, speed)\n',
    tests: [{ name: 'Переменные', stdin: '', expectedStdout: 'Аня 60' }],
    hints: [
      'Сначала создай переменные: name = "Аня" и speed = 60.',
      'Затем вызови print(name, speed). Запятая внутри print разделяет значения пробелом.',
    ],
    solutionCode: 'name = "Аня"\nspeed = 60\nprint(name, speed)',
    explanation: `Переменная — это имя, за которым хранится значение. \`name\` хранит строку, \`speed\` — число. \`print(name, speed)\` выводит оба значения через пробел.`,
    requiredVariables: [
      { name: 'name', label: 'Создана переменная name', type: 'str', value: 'Аня' },
      { name: 'speed', label: 'Создана переменная speed', type: 'int', value: 60 },
    ],
    requiredPatterns: [
      {
        pattern: 'print\\s*\\(\\s*name\\s*,\\s*speed\\s*\\)',
        message: 'Значения выводятся через print(name, speed)',
      },
    ],
  },
  {
    id: 'm2-reassign',
    lessonId: '03-variables',
    title: 'Счётчик очков',
    difficulty: 1,
    statement: `В программе уже есть переменная \`score = 10\`.

Прибавь к ней 5 и выведи новое значение. Должно получиться:

\`\`\`text
15
\`\`\`

Используй присваивание \`score = score + 5\`.`,
    inputFormat: 'Нет ввода.',
    outputFormat: 'Одно число: `15`',
    examples: [{ stdin: '', stdout: '15' }],
    starterCode: 'score = 10\n# Прибавь 5 и выведи score\n',
    tests: [{ name: 'Новое значение', stdin: '', expectedStdout: '15' }],
    hints: [
      'Справа от знака = вычисляется новое значение.',
      'score = score + 5 сначала читает старое score (10), затем записывает 15.',
    ],
    solutionCode: 'score = 10\nscore = score + 5\nprint(score)',
    explanation: `В \`score = score + 5\` Python сначала вычисляет правую часть: 10 + 5 = 15. Затем записывает результат обратно в \`score\`. Старое значение заменяется новым.`,
    requiredVariables: [
      { name: 'score', label: 'Переменная score обновлена', type: 'int', value: 15 },
    ],
    requiredPatterns: [
      {
        pattern: 'score\\s*=\\s*score\\s*\\+\\s*5|score\\s*\\+=\\s*5',
        message: 'Новое значение получено из старого: score = score + 5',
      },
    ],
  },
  {
    id: 'm2-arithmetic',
    lessonId: '04-arithmetic',
    title: 'Шесть операций',
    difficulty: 1,
    statement: `Даны \`a = 17\` и \`b = 5\`.

Выведи по одному значению на строку:

1. \`a + b\`
2. \`a - b\`
3. \`a * b\`
4. \`a // b\`
5. \`a % b\`
6. \`a / b\`

Каждое значение — отдельный \`print()\`.`,
    inputFormat: 'Нет ввода.',
    outputFormat: 'Шесть чисел, каждое на новой строке.',
    examples: [{ stdin: '', stdout: '22\n12\n85\n3\n2\n3.4' }],
    starterCode: 'a = 17\nb = 5\n# Выведи шесть результатов\n',
    tests: [
      { name: 'Шесть строк', stdin: '', expectedStdout: '22\n12\n85\n3\n2\n3.4' },
    ],
    hints: [
      'Целая часть от деления — это //, остаток — %.',
      'Обычное деление / всегда даёт дробное число: 17 / 5 = 3.4.',
    ],
    solutionCode: 'a = 17\nb = 5\nprint(a + b)\nprint(a - b)\nprint(a * b)\nprint(a // b)\nprint(a % b)\nprint(a / b)',
    explanation: `\`//\` отбрасывает дробную часть, \`%\` возвращает остаток, а \`/\` всегда даёт \`float\`. Поэтому 17 // 5 = 3, 17 % 5 = 2, 17 / 5 = 3.4.`,
    requiredVariables: [
      { name: 'a', label: 'Создана переменная a', type: 'int', value: 17 },
      { name: 'b', label: 'Создана переменная b', type: 'int', value: 5 },
    ],
    requiredPatterns: [
      { pattern: 'a\\s*//\\s*b', message: 'Использовано целочисленное деление a // b' },
      { pattern: 'a\\s*%\\s*b', message: 'Использован остаток a % b' },
      { pattern: 'a\\s*/\\s*b', message: 'Использовано обычное деление a / b' },
    ],
  },
  {
    id: 'm2-seconds',
    lessonId: '04-arithmetic',
    title: 'Секунды в минуты',
    difficulty: 2,
    statement: `В программе задано число секунд: \`s = 125\`.

Выведи два числа через пробел: сколько полных минут и сколько секунд осталось.

125 секунд — это 2 минуты и 5 секунд.

Для решения хватит \`//\` и \`%\`.`,
    inputFormat: 'Нет ввода — число секунд уже задано в коде.',
    outputFormat: 'Два целых числа через пробел: минуты и секунды.',
    examples: [{ stdin: '', stdout: '2 5' }],
    starterCode: 's = 125\n# Найди минуты и остаток секунд\n',
    tests: [{ name: '125 секунд', stdin: '', expectedStdout: '2 5' }],
    hints: [
      'Полные минуты — это s // 60.',
      'Остаток секунд — это s % 60. Выведи оба значения через print(minutes, seconds).',
    ],
    solutionCode: 's = 125\nminutes = s // 60\nseconds = s % 60\nprint(minutes, seconds)',
    explanation: `\`s // 60\` считает, сколько целых минут помещается в \`s\`. \`s % 60\` оставляет только остаток секунд. Вместе они дают минуты и секунды без потерь.`,
    requiredVariables: [
      { name: 's', label: 'Использована переменная s', type: 'int', value: 125 },
      { name: 'minutes', label: 'Создана переменная minutes', type: 'int', value: 2 },
      { name: 'seconds', label: 'Создана переменная seconds', type: 'int', value: 5 },
    ],
    requiredPatterns: [
      { pattern: 's\\s*//\\s*60', message: 'Минуты считаются через s // 60' },
      { pattern: 's\\s*%\\s*60', message: 'Остаток считается через s % 60' },
    ],
  },  {
    id: 'm2-average',
    lessonId: '05-output',
    title: 'Среднее трёх чисел',
    difficulty: 1,
    statement: `В программе уже есть три числа: a = 4, b = 5, c = 8.

Выведи их среднее арифметическое ровно с одним знаком после запятой.

Используй \`print(round(average, 1))\`.`,
    inputFormat: 'Нет ввода — числа уже заданы в коде.',
    outputFormat: 'Одно число с одним знаком после запятой.',
    examples: [{ stdin: '', stdout: '5.7' }],
    starterCode: 'a = 4\nb = 5\nc = 8\n# Найди среднее и выведи с одним знаком\n',
    tests: [{ name: 'Среднее 4, 5 и 8', stdin: '', expectedStdout: '5.7' }],
    hints: [
      'Сначала сложи три числа, затем раздели сумму на 3.',
      '`round(average, 1)` оставляет один знак после запятой.',
    ],
    solutionCode:
      'a = 4\nb = 5\nc = 8\naverage = (a + b + c) / 3\nprint(round(average, 1))',
    explanation: `Среднее — это сумма, делённая на количество. \`round(average, 1)\` округляет результат до одного знака после запятой.`,
    requiredVariables: [
      { name: 'a', label: 'Использована переменная a', type: 'int', value: 4 },
      { name: 'b', label: 'Использована переменная b', type: 'int', value: 5 },
      { name: 'c', label: 'Использована переменная c', type: 'int', value: 8 },
      { name: 'average', label: 'Создана переменная average', type: 'float' },
    ],
    requiredPatterns: [
      { pattern: 'a\\s*\\+\\s*b\\s*\\+\\s*c|b\\s*\\+\\s*a|средн', message: 'Сумма трёх чисел записана через переменные' },
    ],
  },  {
    id: 'm2-receipt',
    lessonId: '05-output',
    title: 'Чек в магазине',
    difficulty: 2,
    statement: `В программе заданы цена одной штуки \`price = 12.5\` и количество \`count = 3\`.

Выведи строку:

\`\`\`text
Итого: 37.50
\`\`\`

Сумма должна быть с двумя знаками после запятой. Используй f-строку с \`.2f\`.`,
    inputFormat: 'Нет ввода — цена и количество уже заданы в коде.',
    outputFormat: 'Одна строка: `Итого: <сумма с двумя знаками>`.',
    examples: [{ stdin: '', stdout: 'Итого: 37.50' }],
    starterCode: 'price = 12.5\ncount = 3\n# Посчитай сумму и выведи её в нужном формате\n',
    tests: [{ name: 'Дробная цена', stdin: '', expectedStdout: 'Итого: 37.50' }],
    hints: [
      'Стоимость — это price * count.',
      'Формат {total:.2f} добавит ровно два знака после запятой, даже если их нет.',
    ],
    solutionCode:
      'price = 12.5\ncount = 3\ntotal = price * count\nprint(f"Итого: {total:.2f}")',
    explanation: `Цена уже дробная, поэтому дополнительное преобразование не нужно. В f-строке текст в кавычках смешивается с выражением в фигурных скобках; \`:.2f\` задаёт два знака после запятой.`,
    requiredVariables: [
      { name: 'price', label: 'Использована переменная price', type: 'float', value: 12.5 },
      { name: 'count', label: 'Использована переменная count', type: 'int', value: 3 },
      { name: 'total', label: 'Создана переменная total', type: 'float', value: 37.5 },
    ],
    requiredPatterns: [
      { pattern: 'price\\s*\\*\\s*count', message: 'Сумма считается через price * count' },
    ],
  },
  {
    id: 'm2-swap',
    lessonId: '03-variables',
    title: 'Обмен значениями',
    difficulty: 2,
    statement: `В программе есть \`a = 3\` и \`b = 7\`.

Поменяй их значения местами и выведи через пробел. Должно получиться:

\`\`\`text
7 3
\`\`\`

Можно использовать третью переменную \`temp\`.`,
    inputFormat: 'Нет ввода.',
    outputFormat: 'Два числа через пробел: 7 3.',
    examples: [{ stdin: '', stdout: '7 3' }],
    starterCode: 'a = 3\nb = 7\n# Сохрани одно значение и поменяй переменные местами\n',
    tests: [{ name: 'Обмен', stdin: '', expectedStdout: '7 3' }],
    hints: [
      'Сохрани a в temp, чтобы не потерять старое значение.',
      'Затем a = b, а b = temp. В конце выведи print(a, b).',
    ],
    solutionCode:
      'a = 3\nb = 7\ntemp = a   # сохранили старое a\na = b      # в a теперь 7\nb = temp   # в b вернули 3\nprint(a, b)',
    explanation: `Если сразу написать \`a = b\`, старое значение \`a\` потеряется. Поэтому сначала копируем его в \`temp\`, затем меняем переменные.`,
    requiredVariables: [
      { name: 'a', label: 'В a записано 7', type: 'int', value: 7 },
      { name: 'b', label: 'В b записано 3', type: 'int', value: 3 },
    ],
  },
  {
    id: 'm2-square',
    lessonId: '04-arithmetic',
    title: 'Квадрат',
    difficulty: 1,
    statement: `В программе задана сторона квадрата: \`side = 7\`.

Выведи на отдельных строках его площадь и периметр.

Площадь: \`side * side\`, периметр: \`4 * side\`.`,
    inputFormat: 'Нет ввода.',
    outputFormat: 'Два числа: площадь и периметр.',
    examples: [{ stdin: '', stdout: '49\n28' }],
    starterCode: 'side = 7\n# Посчитай площадь и периметр через переменные\n',
    tests: [{ name: 'Сторона 7', stdin: '', expectedStdout: '49\n28' }],
    hints: ['Площадь — side * side.', 'Периметр — 4 * side.'],
    solutionCode:
      'side = 7\narea = side * side       # площадь\nperimeter = 4 * side     # периметр\nprint(area)\nprint(perimeter)',
    explanation: `Площадь квадрата — сторона умножить на сторону, периметр — четыре стороны. Результаты сохраняем в переменные, чтобы не считать одно и то же дважды.`,
    requiredVariables: [
      { name: 'side', label: 'Использована переменная side', type: 'int', value: 7 },
      { name: 'area', label: 'Создана переменная area', type: 'int', value: 49 },
      { name: 'perimeter', label: 'Создана переменная perimeter', type: 'int', value: 28 },
    ],
    requiredPatterns: [
      { pattern: 'side\\s*\\*\\s*side', message: 'Площадь считается через side * side' },
    ],
  },
  {
    id: 'm2-tickets',
    lessonId: '05-output',
    title: 'Билеты в кино',
    difficulty: 2,
    statement: `В программе заданы \`price = 450.5\` и \`count = 2\`.

Выведи стоимость покупки строкой:

\`\`\`text
Итого: 901.00
\`\`\`

Используй f-строку и формат \`.2f\`.`,
    inputFormat: 'Нет ввода.',
    outputFormat: 'Одна строка: `Итого: <сумма с двумя знаками>`.',
    examples: [{ stdin: '', stdout: 'Итого: 901.00' }],
    starterCode: 'price = 450.5\ncount = 2\n# Посчитай total и выведи строку с форматом .2f\n',
    tests: [{ name: 'Два билета', stdin: '', expectedStdout: 'Итого: 901.00' }],
    hints: [
      'Стоимость — price * count.',
      'Выведи f"Итого: {total:.2f}".',
    ],
    solutionCode:
      'price = 450.5\ncount = 2\ntotal = price * count  # стоимость\nprint(f"Итого: {total:.2f}")',
    explanation: `Формат \`.2f\` всегда показывает два знака после запятой, даже если сумма целая. Поэтому 901 превращается в 901.00.`,
    requiredVariables: [
      { name: 'price', label: 'Использована переменная price', type: 'float', value: 450.5 },
      { name: 'count', label: 'Использована переменная count', type: 'int', value: 2 },
      { name: 'total', label: 'Создана переменная total', value: 901 },
    ],
    requiredPatterns: [
      { pattern: 'price\\s*\\*\\s*count', message: 'Сумма считается через price * count' },
    ],
  }];










