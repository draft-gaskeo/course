import type { Exercise } from '../types';

export const module4Exercises: Exercise[] = [
  {
    id: 'm4-max-two',
    lessonId: '08-comparisons',
    title: 'Большее из двух',
    difficulty: 1,
    statement: `Считай два целых числа и выведи большее из них.

Если числа равны, можно вывести любое — они одинаковые. Используй \`if\` и \`else\`.`,
    inputFormat: 'Два целых числа, каждое на новой строке.',
    outputFormat: 'Одно число — большее.',
    examples: [{ stdin: '3\n7\n', stdout: '7' }],
    starterCode: 'a = int(input())\nb = int(input())\n# Сравни числа и выведи большее\n',
    tests: [
      { name: 'Второе больше', stdin: '3\n7\n', expectedStdout: '7' },
      { name: 'Первое больше', stdin: '10\n2\n', expectedStdout: '10' },
      { name: 'Равны', stdin: '5\n5\n', expectedStdout: '5' },
      { name: 'С нулём', stdin: '-1\n0\n', expectedStdout: '0' },
    ],
    hints: [
      'Сначала проверь, больше ли a, чем b.',
      'Если условие истинно — выведи a, иначе b.',
    ],
    solutionCode:
      'a = int(input())\nb = int(input())\nif a >= b:      # первое не меньше второго\n    print(a)\nelse:\n    print(b)',
    explanation: `Условие \`a >= b\` покрывает и случай равенства. Внутри \`if\` и \`else\` код сдвинут на 4 пробела — так Python понимает, что эти строки относятся к ветке.`,
  },
  {
    id: 'm4-even',
    lessonId: '08-comparisons',
    title: 'Чётное или нечётное',
    difficulty: 1,
    statement: `Считай целое число.

Выведи \`ЧЁТНОЕ\`, если число делится на 2 без остатка, иначе выведи \`НЕЧЁТНОЕ\`.

Подсказка: остаток от деления хранится в \`n % 2\`. У чётного числа он равен нулю.`,
    inputFormat: 'Одно целое число.',
    outputFormat: '`ЧЁТНОЕ` или `НЕЧЁТНОЕ`.',
    examples: [
      { stdin: '4\n', stdout: 'ЧЁТНОЕ' },
      { stdin: '7\n', stdout: 'НЕЧЁТНОЕ' },
    ],
    starterCode: 'n = int(input())\n# Проверь остаток от деления на 2\n',
    tests: [
      { name: 'Четыре', stdin: '4\n', expectedStdout: 'ЧЁТНОЕ' },
      { name: 'Семь', stdin: '7\n', expectedStdout: 'НЕЧЁТНОЕ' },
      { name: 'Ноль', stdin: '0\n', expectedStdout: 'ЧЁТНОЕ' },
      { name: 'Пятнадцать', stdin: '15\n', expectedStdout: 'НЕЧЁТНОЕ' },
    ],
    hints: [
      'Условие чётности: n % 2 == 0.',
      'Не забудь двоеточие после if и отступ у print().',
    ],
    solutionCode:
      'n = int(input())\nif n % 2 == 0:  # остаток от деления на 2\n    print("ЧЁТНОЕ")\nelse:\n    print("НЕЧЁТНОЕ")',
    explanation: `\`%\` возвращает остаток. Если остаток от деления на 2 равен 0, число чётное. Ноль тоже делится на 2 без остатка, поэтому он чётный.`,
  },
  {
    id: 'm4-grade',
    lessonId: '09-else-elif',
    title: 'Оценка по баллам',
    difficulty: 2,
    statement: `Считай количество баллов (0–100) и выведи оценку:

- 80 и больше — \`5\`;
- от 60 до 79 — \`4\`;
- от 40 до 59 — \`3\`;
- меньше 40 — \`2\`.

Используй цепочку \`if / elif / else\`. Выведи только цифру.`,
    inputFormat: 'Одно целое число от 0 до 100.',
    outputFormat: 'Одна цифра: `5`, `4`, `3` или `2`.',
    examples: [
      { stdin: '85\n', stdout: '5' },
      { stdin: '59\n', stdout: '3' },
    ],
    starterCode: 'score = int(input())\n# Расставь условия по убыванию порога\n',
    tests: [
      { name: 'Отлично', stdin: '100\n', expectedStdout: '5' },
      { name: 'Граница пятёрки', stdin: '80\n', expectedStdout: '5' },
      { name: 'Почти пятёрка', stdin: '79\n', expectedStdout: '4' },
      { name: 'Граница тройки', stdin: '40\n', expectedStdout: '3' },
      { name: 'Двойка', stdin: '39\n', expectedStdout: '2' },
      { name: 'Ноль', stdin: '0\n', expectedStdout: '2' },
    ],
    hints: [
      'Проверяй сначала самое высокое условие: score >= 80.',
      'Следующее elif сработает только если предыдущее условие ложно, поэтому score >= 60 уже означает «меньше 80».',
    ],
    solutionCode:
      'score = int(input())\nif score >= 80:     # проверяем от строгого к мягкому\n    print(5)\nelif score >= 60:\n    print(4)\nelif score >= 40:\n    print(3)\nelse:\n    print(2)',
    explanation: `Цепочка \`elif\` проверяет условия сверху вниз и выполняет только первую подходящую ветку. Поэтому верхнюю границу писать не нужно: до \`elif score >= 60\` доходят только те, у кого меньше 80.`,
  },
  {
    id: 'm4-sign',
    lessonId: '09-else-elif',
    title: 'Знак числа',
    difficulty: 1,
    statement: `Считай целое число и определи его знак.

Выведи:

- \`ПОЛОЖИТЕЛЬНОЕ\` — если число больше нуля;
- \`ОТРИЦАТЕЛЬНОЕ\` — если меньше нуля;
- \`НОЛЬ\` — если равно нулю.

Проверь все три случая.`,
    inputFormat: 'Одно целое число.',
    outputFormat: '`ПОЛОЖИТЕЛЬНОЕ`, `ОТРИЦАТЕЛЬНОЕ` или `НОЛЬ`.',
    examples: [
      { stdin: '7\n', stdout: 'ПОЛОЖИТЕЛЬНОЕ' },
      { stdin: '-5\n', stdout: 'ОТРИЦАТЕЛЬНОЕ' },
    ],
    starterCode: 'n = int(input())\n# Три случая: больше, меньше, равно\n',
    tests: [
      { name: 'Положительное', stdin: '7\n', expectedStdout: 'ПОЛОЖИТЕЛЬНОЕ' },
      { name: 'Отрицательное', stdin: '-5\n', expectedStdout: 'ОТРИЦАТЕЛЬНОЕ' },
      { name: 'Ноль', stdin: '0\n', expectedStdout: 'НОЛЬ' },
    ],
    hints: [
      'Сначала проверь n > 0, затем n < 0, в else останется ноль.',
      'Не забудь, что 0 не является ни положительным, ни отрицательным.',
    ],
    solutionCode:
      'n = int(input())\nif n > 0:\n    print("ПОЛОЖИТЕЛЬНОЕ")\nelif n < 0:\n    print("ОТРИЦАТЕЛЬНОЕ")\nelse:\n    print("НОЛЬ")',
    explanation: `Три ветки покрывают все возможные случаи. Если число не больше нуля и не меньше нуля, оно равно нулю — поэтому отдельное условие в \`else\` не нужно.`,
  },
  {
    id: 'm4-range',
    lessonId: '10-logic',
    title: 'Попадание в диапазон',
    difficulty: 2,
    statement: `Считай целое число. Выведи \`YES\`, если оно находится в диапазоне от 10 до 20 включительно, иначе выведи \`NO\`.

Используй \`and\` или двойное сравнение \`10 <= x <= 20\`.`,
    inputFormat: 'Одно целое число.',
    outputFormat: '`YES` или `NO`.',
    examples: [
      { stdin: '15\n', stdout: 'YES' },
      { stdin: '9\n', stdout: 'NO' },
    ],
    starterCode: 'x = int(input())\n# Проверь обе границы\n',
    tests: [
      { name: 'Ниже диапазона', stdin: '9\n', expectedStdout: 'NO' },
      { name: 'Левая граница', stdin: '10\n', expectedStdout: 'YES' },
      { name: 'Внутри', stdin: '15\n', expectedStdout: 'YES' },
      { name: 'Правая граница', stdin: '20\n', expectedStdout: 'YES' },
      { name: 'Выше диапазона', stdin: '21\n', expectedStdout: 'NO' },
    ],
    hints: [
      'Нужны одновременно два условия: x >= 10 и x <= 20.',
      'В Python можно написать 10 <= x <= 20 — это читается как двойное сравнение.',
    ],
    solutionCode: 'x = int(input())\nif 10 <= x <= 20:\n    print("YES")\nelse:\n    print("NO")',
    explanation: `\`and\` требует, чтобы оба условия были истинны. Двойное сравнение \`10 <= x <= 20\` — короткая и удобная запись того же самого. Границы включены, поэтому 10 и 20 дают YES.`,
  },
  {
    id: 'm4-triangle',
    lessonId: '10-logic',
    title: 'Существует ли треугольник',
    difficulty: 3,
    statement: `Считай три длины сторон — целые числа.

Треугольник существует, если сумма любых двух сторон строго больше третьей:

\`\`\`text
a + b > c
a + c > b
b + c > a
\`\`\`

Выведи \`YES\`, если такой треугольник возможен, иначе \`NO\`.`,
    inputFormat: 'Три целых числа — длины сторон.',
    outputFormat: '`YES` или `NO`.',
    examples: [
      { stdin: '3\n4\n5\n', stdout: 'YES' },
      { stdin: '1\n2\n3\n', stdout: 'NO' },
    ],
    starterCode: 'a = int(input())\nb = int(input())\nc = int(input())\n# Проверь все три неравенства\n',
    tests: [
      { name: 'Египетский треугольник', stdin: '3\n4\n5\n', expectedStdout: 'YES' },
      { name: 'Вырожденный', stdin: '1\n2\n3\n', expectedStdout: 'NO' },
      { name: 'Равносторонний', stdin: '5\n5\n5\n', expectedStdout: 'YES' },
      { name: 'Слишком длинная сторона', stdin: '10\n1\n1\n', expectedStdout: 'NO' },
    ],
    hints: [
      'Все три условия должны быть истинны одновременно — соедини их через and.',
      'Сравнение строгое: если сумма равна третьей стороне, треугольник не существует.',
    ],
    solutionCode:
      'a = int(input())\nb = int(input())\nc = int(input())\nif a + b > c and a + c > b and b + c > a:\n    print("YES")\nelse:\n    print("NO")',
    explanation: `Каждая сторона должна быть короче суммы двух других. \`and\` гарантирует, что выполнены все три неравенства; если хотя бы одно ложно, треугольник построить нельзя.`,
  },
  {
    id: 'm4-speed-limit',
    lessonId: '08-comparisons',
    title: 'Ограничение скорости',
    difficulty: 1,
    statement: `Считай скорость автомобиля — целое число.

Если скорость не больше 60, выведи \`Можно\`, иначе — \`Слишком быстро\`.`,
    inputFormat: 'Одно целое число — скорость.',
    outputFormat: 'Слово `Можно` или `Слишком быстро`.',
    examples: [
      { stdin: '50\n', stdout: 'Можно' },
      { stdin: '80\n', stdout: 'Слишком быстро' },
    ],
    starterCode: '# Считай скорость и сравни её с 60\n',
    tests: [
      { name: 'Медленно', stdin: '50\n', expectedStdout: 'Можно' },
      { name: 'Ровно 60', stdin: '60\n', expectedStdout: 'Можно' },
      { name: 'Слишком быстро', stdin: '61\n', expectedStdout: 'Слишком быстро' },
    ],
    hints: [
      'Для «не больше» используется оператор <=.',
      'Не забудь двоеточие после if и отступ у print().',
    ],
    solutionCode:
      'speed = int(input())\nif speed <= 60:          # не больше 60\n    print("Можно")\nelse:                    # больше 60\n    print("Слишком быстро")',
    explanation: `Условие \`speed <= 60\` истинно для 60 и меньших чисел. Если оно ложно, выполняется ветка \`else\`.`,
  },
  {
    id: 'm4-discount',
    lessonId: '09-else-elif',
    title: 'Скидка в магазине',
    difficulty: 2,
    statement: `Считай сумму покупки — целое число.

Скидка зависит от суммы:

- от 1000 — 10%;
- от 500 — 5%;
- меньше 500 — без скидки.

Выведи итоговую сумму с двумя знаками после запятой.`,
    inputFormat: 'Одно целое число — сумма покупки.',
    outputFormat: 'Одно число с двумя знаками после запятой.',
    examples: [
      { stdin: '1000\n', stdout: '900.00' },
      { stdin: '600\n', stdout: '570.00' },
      { stdin: '200\n', stdout: '200.00' },
    ],
    starterCode: '# Считай сумму\n# Проверь пороги через if / elif / else\n# Выведи итог с форматом .2f\n',
    tests: [
      { name: 'Десять процентов', stdin: '1000\n', expectedStdout: '900.00' },
      { name: 'Пять процентов', stdin: '600\n', expectedStdout: '570.00' },
      { name: 'Без скидки', stdin: '200\n', expectedStdout: '200.00' },
      { name: 'Ровно 500', stdin: '500\n', expectedStdout: '475.00' },
    ],
    hints: [
      'Пороги проверяй от большего к меньшему: сначала 1000, потом 500.',
      'Скидка 10% — это total * 0.9, скидка 5% — total * 0.95.',
    ],
    solutionCode:
      'total = int(input())\nif total >= 1000:        # сначала самый большой порог\n    total = total * 0.9\nelif total >= 500:      # сюда дойдут только те, у кого меньше 1000\n    total = total * 0.95\nprint(f"{total:.2f}")',
    explanation: `В цепочке \`if / elif / else\` выполняется только первая подходящая ветка. Для 1000 сработает первая, для 600 — вторая, для 200 — ни одна.`,
  },
  {
    id: 'm4-between',
    lessonId: '10-logic',
    title: 'Попадание в диапазон',
    difficulty: 1,
    statement: `Считай целое число \`x\`.

Выведи \`YES\`, если \`10 <= x <= 20\`, иначе \`NO\`.`,
    inputFormat: 'Одно целое число.',
    outputFormat: '`YES` или `NO`.',
    examples: [
      { stdin: '15\n', stdout: 'YES' },
      { stdin: '9\n', stdout: 'NO' },
    ],
    starterCode: '# Считай x и проверь обе границы одновременно\n',
    tests: [
      { name: 'Внутри', stdin: '15\n', expectedStdout: 'YES' },
      { name: 'Левая граница', stdin: '10\n', expectedStdout: 'YES' },
      { name: 'Правая граница', stdin: '20\n', expectedStdout: 'YES' },
      { name: 'Слишком мало', stdin: '9\n', expectedStdout: 'NO' },
      { name: 'Слишком много', stdin: '21\n', expectedStdout: 'NO' },
    ],
    hints: [
      'В Python можно написать 10 <= x <= 20.',
      'Или объединить два условия через and: x >= 10 and x <= 20.',
    ],
    solutionCode:
      'x = int(input())\nif 10 <= x <= 20:       # обе границы включительно\n    print("YES")\nelse:\n    print("NO")',
    explanation: `Двойное сравнение \`10 <= x <= 20\` означает «x не меньше 10 и не больше 20». Обе границы включаются, поэтому 10 и 20 дают YES.`,
  }];



