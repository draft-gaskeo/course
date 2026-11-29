import type { Exercise } from '../types';

export const module6Exercises: Exercise[] = [
  {
    id: 'm6-yes-no',
    lessonId: '15-strings',
    title: 'YES или NO',
    difficulty: 1,
    statement: `Считай скорость автомобиля — целое число.

Если скорость не больше 40 км/ч, выведи \`YES\`, иначе выведи \`NO\`.

Это почти финальная задача: важно вывести ровно эти три или две буквы, без лишнего текста и точки.`,
    inputFormat: 'Одно целое число — скорость.',
    outputFormat: '`YES` или `NO`.',
    examples: [
      { stdin: '40\n', stdout: 'YES' },
      { stdin: '41\n', stdout: 'NO' },
    ],
    starterCode: 'speed = int(input())\n# Сравни скорость с 40 и выведи YES или NO\n',
    tests: [
      { name: 'Ровно сорок', stdin: '40\n', expectedStdout: 'YES' },
      { name: 'Сорок один', stdin: '41\n', expectedStdout: 'NO' },
      { name: 'Очень медленно', stdin: '1\n', expectedStdout: 'YES' },
      { name: 'Быстро', stdin: '120\n', expectedStdout: 'NO' },
    ],
    hints: [
      'Условие: speed <= 40.',
      'Внутри if выведи строку "YES", в else — "NO".',
    ],
    solutionCode:
      'speed = int(input())\nif speed <= 40:\n    print("YES")\nelse:\n    print("NO")',
    explanation: `\`<=\` означает «меньше или равно», поэтому 40 подходит. Строки \`"YES"\` и \`"NO"\` пишутся в кавычках и выводятся без изменений.`,
  },
  {
    id: 'm6-report',
    lessonId: '15-strings',
    title: 'Строка отчёта',
    difficulty: 2,
    statement: `Считай имя (строка) и количество баллов (целое число).

Выведи строку:

\`\`\`text
Аня: 85 баллов
\`\`\`

Используй f-строку, чтобы вставить имя и баллы в текст.`,
    inputFormat: 'Имя на первой строке, баллы — на второй.',
    outputFormat: 'Одна строка: `<имя>: <баллы> баллов`.',
    examples: [
      { stdin: 'Аня\n85\n', stdout: 'Аня: 85 баллов' },
      { stdin: 'Миша\n100\n', stdout: 'Миша: 100 баллов' },
    ],
    starterCode: 'name = input()\nscore = int(input())\n# Собери строку через f-строку\n',
    tests: [
      { name: 'Аня', stdin: 'Аня\n85\n', expectedStdout: 'Аня: 85 баллов' },
      { name: 'Миша', stdin: 'Миша\n100\n', expectedStdout: 'Миша: 100 баллов' },
      { name: 'Ноль баллов', stdin: 'Оля\n0\n', expectedStdout: 'Оля: 0 баллов' },
    ],
    hints: [
      'Перед кавычкой поставь f: f"{name}: {score} баллов".',
      'Текст «баллов» стоит вне фигурных скобок — это обычная часть строки.',
    ],
    solutionCode: 'name = input()\nscore = int(input())\nprint(f"{name}: {score} баллов")',
    explanation: `F-строка собирает текст и значения в одну строку. Внутри \`{}\` могут стоять переменные, а всё остальное печатается как есть. \`score\` преобразуется в текст автоматически.`,
  },
  {
    id: 'm6-two-words',
    lessonId: '15-strings',
    title: 'Имя и город',
    difficulty: 1,
    statement: `Считай две строки: имя и город.

Выведи:

\`\`\`text
Имя: Аня, город: Москва
\`\`\`

Используй f-строку, чтобы подставить обе переменные.`,
    inputFormat: 'Две строки: имя и город.',
    outputFormat: 'Одна строка: `Имя: <имя>, город: <город>`.',
    examples: [{ stdin: 'Аня\nМосква\n', stdout: 'Имя: Аня, город: Москва' }],
    starterCode: '# Считай имя и город через input()\n# Выведи одну строку через f-строку\n',
    tests: [
      { name: 'Аня и Москва', stdin: 'Аня\nМосква\n', expectedStdout: 'Имя: Аня, город: Москва' },
      { name: 'Миша и Казань', stdin: 'Миша\nКазань\n', expectedStdout: 'Имя: Миша, город: Казань' },
    ],
    hints: [
      'Оба значения читаются как строки: name = input(), city = input().',
      'Шаблон: f"Имя: {name}, город: {city}".',
    ],
    solutionCode:
      'name = input()  # имя\ncity = input()  # город\nprint(f"Имя: {name}, город: {city}")',
    explanation: `\`input()\` уже возвращает строку, поэтому \`int()\` здесь не нужен. F-строка аккуратно собирает текст и значения без лишних пробелов и склеек через плюс.`,
  }];



