import type { Exercise } from '../types';

export const module3Exercises: Exercise[] = [
  {
    id: 'm3-sum-two',
    lessonId: '06-input',
    title: 'Сумма двух чисел',
    difficulty: 1,
    statement: `Считай два целых числа — каждое на отдельной строке — и выведи их сумму.

Помни: \`input()\` возвращает строку, поэтому для чисел нужно \`int(input())\`.`,
    inputFormat: 'Два целых числа, каждое на новой строке.',
    outputFormat: 'Одно целое число — сумма.',
    examples: [{ stdin: '3\n5\n', stdout: '8' }],
    starterCode: '# Считай два целых числа через int(input())\n# Затем выведи их сумму\n',
    tests: [
      { name: 'Положительные', stdin: '3\n5\n', expectedStdout: '8' },
      { name: 'С нулём', stdin: '0\n7\n', expectedStdout: '7' },
      { name: 'Отрицательное', stdin: '-4\n10\n', expectedStdout: '6' },
    ],
    hints: [
      'Сначала считай оба числа в переменные.',
      'Сумма записывается как a + b.',
    ],
    solutionCode: 'a = int(input())  # первое число\nb = int(input())  # второе число\nprint(a + b)      # сумма',
    explanation: `Без \`int()\` Python сложил бы две строки: \`"3" + "5"\` дало бы \`"35"\`. \`int(input())\` превращает введённый текст в число, и \`+\` работает как сложение.`,
  },
  {
    id: 'm3-rect',
    lessonId: '06-input',
    title: 'Прямоугольник',
    difficulty: 1,
    statement: `Считай ширину и высоту прямоугольника (целые числа).

Выведи на отдельных строках его площадь и периметр.

Площадь: \`ширина * высота\`. Периметр: \`2 * (ширина + высота)\`.`,
    inputFormat: 'Два целых числа: ширина и высота.',
    outputFormat: 'Два числа: площадь и периметр, каждое на новой строке.',
    examples: [{ stdin: '4\n3\n', stdout: '12\n14' }],
    starterCode: '# Считай ширину и высоту через int(input())\n# Выведи площадь и периметр\n',
    tests: [
      { name: '4 на 3', stdin: '4\n3\n', expectedStdout: '12\n14' },
      { name: 'Квадрат', stdin: '5\n5\n', expectedStdout: '25\n20' },
      { name: 'Большой', stdin: '10\n2\n', expectedStdout: '20\n24' },
    ],
    hints: [
      'Площадь — width * height.',
      'Периметр — 2 * (width + height). Не забудь скобки.',
    ],
    solutionCode:
      'width = int(input())   # ширина\nheight = int(input())  # высота\nprint(width * height)      # площадь\nprint(2 * (width + height))  # периметр',
    explanation: `Площадь считает клетки внутри, периметр — длину границы. Скобки в \`2 * (width + height)\` обязательны: без них умножение выполнилось бы раньше сложения.`,
  },
  {
    id: 'm3-greeting',
    lessonId: '07-many-inputs',
    title: 'Приветствие по имени',
    difficulty: 1,
    statement: `Считай одну строку — имя.

Выведи приветствие:

\`\`\`text
Привет, Аня!
\`\`\`

Имя вставляется в строку через f-строку. Если ввели \`Миша\`, получится \`Привет, Миша!\`.`,
    inputFormat: 'Одна строка — имя.',
    outputFormat: 'Одна строка: `Привет, <имя>!`.',
    examples: [
      { stdin: 'Аня\n', stdout: 'Привет, Аня!' },
      { stdin: 'Миша\n', stdout: 'Привет, Миша!' },
    ],
    starterCode: '# Считай имя через input()\n# Выведи приветствие через f-строку\n',
    tests: [
      { name: 'Аня', stdin: 'Аня\n', expectedStdout: 'Привет, Аня!' },
      { name: 'Миша', stdin: 'Миша\n', expectedStdout: 'Привет, Миша!' },
      { name: 'Имя и фамилия', stdin: 'Аня Петрова\n', expectedStdout: 'Привет, Аня Петрова!' },
    ],
    hints: [
      'Строка в кавычках может содержать {name} — это подстановка переменной.',
      'Перед кавычкой нужна буква f: f"Привет, {name}!"',
    ],
    solutionCode: 'name = input()  # имя — строка\nprint(f"Привет, {name}!")  # подставляем имя',
    explanation: `\`input()\` возвращает строку, и для имени преобразование не нужно. F-строка подставляет значение \`name\` внутрь текста в фигурных скобках.`,
  },
  {
    id: 'm3-temperature',
    lessonId: '07-many-inputs',
    title: 'Цельсий в Фаренгейт',
    difficulty: 2,
    statement: `Считай температуру в градусах Цельсия — дробное число.

Переведи её в Фаренгейт по формуле:

\`\`\`text
F = C * 9 / 5 + 32
\`\`\`

Выведи результат с одним знаком после запятой.`,
    inputFormat: 'Одно дробное число — температура по Цельсию.',
    outputFormat: 'Одно число с одним знаком после запятой.',
    examples: [
      { stdin: '0\n', stdout: '32.0' },
      { stdin: '100\n', stdout: '212.0' },
    ],
    starterCode: '# Считай температуру через float(input())\n# Переведи в Фаренгейт и выведи с одним знаком\n',
    tests: [
      { name: 'Ноль', stdin: '0\n', expectedStdout: '32.0' },
      { name: 'Кипение', stdin: '100\n', expectedStdout: '212.0' },
      { name: 'Минус сорок', stdin: '-40\n', expectedStdout: '-40.0' },
      { name: 'Комнатная', stdin: '21.5\n', expectedStdout: '70.7' },
    ],
    hints: [
      'Порядок операций: сначала celsius * 9, потом / 5, потом + 32.',
      'Для одного знака после запятой используй round(fahrenheit, 1).',
    ],
    solutionCode:
      'celsius = float(input())        # температура\nfahrenheit = celsius * 9 / 5 + 32  # перевод\nprint(round(fahrenheit, 1))        # один знак',
    explanation: `Умножение и деление выполняются раньше сложения, поэтому формула записывается без лишних скобок. \`float()\` нужен, чтобы принять дробную температуру.`,
  },
  {
    id: 'm3-sum-three',
    lessonId: '06-input',
    title: 'Сумма трёх чисел',
    difficulty: 2,
    statement: `Считай три целых числа — каждое на новой строке.

Выведи их сумму.

Помни: каждое число нужно прочитать отдельным \`int(input())\`.`,
    inputFormat: 'Три целых числа, каждое на новой строке.',
    outputFormat: 'Одно целое число — сумма.',
    examples: [{ stdin: '2\n4\n6\n', stdout: '12' }],
    starterCode: '# Считай три числа через int(input())\n# Выведи их сумму\n',
    tests: [
      { name: 'Положительные', stdin: '2\n4\n6\n', expectedStdout: '12' },
      { name: 'С отрицательным', stdin: '10\n-3\n5\n', expectedStdout: '12' },
      { name: 'Нули', stdin: '0\n0\n7\n', expectedStdout: '7' },
    ],
    hints: [
      'Создай три переменные: a, b и c.',
      'Сумма — a + b + c. Выведи её через print().',
    ],
    solutionCode:
      'a = int(input())  # первое число\nb = int(input())  # второе число\nc = int(input())  # третье число\nprint(a + b + c)',
    explanation: `Каждый \`input()\` читает одну строку. \`int()\` превращает её в число, после чего три значения можно сложить.`,
  },
  {
    id: 'm3-age-next-year',
    lessonId: '07-many-inputs',
    title: 'Возраст через год',
    difficulty: 1,
    statement: `Считай две строки: имя и возраст.

Выведи:

\`\`\`text
Аня, через год тебе будет 16
\`\`\`

Возраст — целое число. Используй f-строку.`,
    inputFormat: 'Имя (строка), затем возраст (целое число).',
    outputFormat: 'Одна строка с именем и возрастом через год.',
    examples: [{ stdin: 'Аня\n15\n', stdout: 'Аня, через год тебе будет 16' }],
    starterCode: '# Считай имя через input(), возраст — через int(input())\n# Выведи f-строку\n',
    tests: [
      { name: 'Аня', stdin: 'Аня\n15\n', expectedStdout: 'Аня, через год тебе будет 16' },
      { name: 'Миша', stdin: 'Миша\n9\n', expectedStdout: 'Миша, через год тебе будет 10' },
    ],
    hints: [
      'Имя читается как строка: name = input().',
      'Возраст: age = int(input()). Через год будет age + 1.',
    ],
    solutionCode:
      'name = input()          # имя — строка\nage = int(input())      # возраст — число\nprint(f"{name}, через год тебе будет {age + 1}")',
    explanation: `Порядок чтения совпадает с порядком строк: сначала имя, потом возраст. В f-строке можно не только подставить переменную, но и посчитать выражение \`age + 1\`.`,
  }];




