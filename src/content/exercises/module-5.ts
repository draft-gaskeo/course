import type { Exercise } from '../types';

export const module5Exercises: Exercise[] = [
  {
    id: 'm5-countdown',
    lessonId: '11-for-range',
    title: 'Числа от 0 до N−1',
    difficulty: 1,
    statement: `Считай целое число \`n\`.

Выведи все числа, которые выдаёт \`range(n)\`, каждое на новой строке.

Например, для 3:

\`\`\`text
0
1
2
\`\`\`

Правая граница не включается, поэтому числа 3 в ответе нет.`,
    inputFormat: 'Одно целое число `n` (1 ≤ n ≤ 100).',
    outputFormat: 'Числа от 0 до n − 1, каждое на новой строке.',
    examples: [{ stdin: '3\n', stdout: '0\n1\n2' }],
    starterCode: 'n = int(input())\n# Выведи все числа из range(n)\n',
    tests: [
      { name: 'Три', stdin: '3\n', expectedStdout: '0\n1\n2' },
      { name: 'Один', stdin: '1\n', expectedStdout: '0' },
      { name: 'Пять', stdin: '5\n', expectedStdout: '0\n1\n2\n3\n4' },
    ],
    hints: [
      'range(n) выдаёт 0, 1, 2, …, n − 1.',
      'Тело цикла должно выводить текущее значение i.',
    ],
    solutionCode: 'n = int(input())\nfor i in range(n):\n    print(i)',
    explanation: `\`range(n)\` всегда начинает с 0 и заканчивается на \`n - 1\`. Поэтому для n = 3 получаются 0, 1 и 2 — ровно три шага.`,
  },
  {
    id: 'm5-sum-to-n',
    lessonId: '11-for-range',
    title: 'Сумма от 1 до N',
    difficulty: 2,
    statement: `Считай число \`n\` и найди сумму всех целых чисел от 1 до \`n\` включительно.

Например, для 5: 1 + 2 + 3 + 4 + 5 = 15.

Используй цикл \`for\` и переменную-накопитель.`,
    inputFormat: 'Одно целое число `n` (1 ≤ n ≤ 1000).',
    outputFormat: 'Одно целое число — сумма.',
    examples: [{ stdin: '5\n', stdout: '15' }],
    starterCode: 'n = int(input())\ntotal = 0\n# Пройди по числам от 1 до n и накопи сумму\n',
    tests: [
      { name: 'Пять', stdin: '5\n', expectedStdout: '15' },
      { name: 'Один', stdin: '1\n', expectedStdout: '1' },
      { name: 'Сто', stdin: '100\n', expectedStdout: '5050' },
    ],
    hints: [
      'range(n) даёт 0, 1, …, n - 1. Чтобы получить числа 1..n, прибавляй к i единицу.',
      'Внутри цикла пиши total += i + 1, а после цикла выведи total.',
    ],
    solutionCode:
      'n = int(input())\ntotal = 0\nfor i in range(n):\n    total += i + 1\nprint(total)',
    explanation: `\`range(n)\` даёт n чисел: 0, 1, …, n - 1. Прибавляя к каждому \`i\` единицу, получаем 1, 2, …, n. Накопитель \`total\` создаётся до цикла и увеличивается на каждом шаге.`,
  },
  {
    id: 'm5-sum-inputs',
    lessonId: '12-accumulators',
    title: 'Сумма N чисел',
    difficulty: 2,
    statement: `Сначала вводится число \`n\`, затем \`n\` целых чисел — каждое на новой строке.

Выведи сумму этих \`n\` чисел.

Числа могут быть отрицательными.`,
    inputFormat: '`n`, затем `n` целых чисел, каждое на новой строке.',
    outputFormat: 'Одно целое число — сумма.',
    examples: [
      { stdin: '3\n10\n20\n30\n', stdout: '60' },
      { stdin: '4\n1\n-2\n3\n-4\n', stdout: '-2' },
    ],
    starterCode: 'n = int(input())\ntotal = 0\n# Считай n чисел и добавь каждое к total\n',
    tests: [
      { name: 'Положительные', stdin: '3\n10\n20\n30\n', expectedStdout: '60' },
      { name: 'С отрицательными', stdin: '4\n1\n-2\n3\n-4\n', expectedStdout: '-2' },
      { name: 'Одно число', stdin: '1\n-5\n', expectedStdout: '-5' },
    ],
    hints: [
      'Цикл должен выполниться ровно n раз: for i in range(n).',
      'На каждом шаге читай int(input()) и прибавляй к total.',
    ],
    solutionCode:
      'n = int(input())\ntotal = 0                 # накопитель\nfor i in range(n):\n    number = int(input()) # очередное число\n    total += number       # копим сумму\nprint(total)',
    explanation: `\`range(n)\` даёт ровно \`n\` шагов. Переменная \`_\` показывает, что номер шага нам не нужен. Каждое прочитанное число сразу добавляется к сумме.`,
  },
  {
    id: 'm5-count-positive',
    lessonId: '12-accumulators',
    title: 'Сколько положительных',
    difficulty: 2,
    statement: `Сначала вводится \`n\`, затем \`n\` целых чисел.

Посчитай, сколько среди них строго больше нуля.

Выведи только количество.`,
    inputFormat: '`n`, затем `n` целых чисел, каждое на новой строке.',
    outputFormat: 'Одно целое число — количество положительных.',
    examples: [{ stdin: '5\n-1\n0\n2\n3\n-4\n', stdout: '2' }],
    starterCode: 'n = int(input())\ncount = 0\n# Проверяй каждое число и увеличивай count при необходимости\n',
    tests: [
      { name: 'Два положительных', stdin: '5\n-1\n0\n2\n3\n-4\n', expectedStdout: '2' },
      { name: 'Нет положительных', stdin: '3\n-1\n0\n-2\n', expectedStdout: '0' },
      { name: 'Все положительные', stdin: '4\n1\n2\n3\n4\n', expectedStdout: '4' },
    ],
    hints: [
      'Внутри цикла читай очередное число.',
      'Если число > 0, увеличь count на 1. Ноль не положительный.',
    ],
    solutionCode:
      'n = int(input())\ncount = 0\nfor i in range(n):\n    number = int(input())\n    if number > 0:     # считаем только положительные\n        count += 1\nprint(count)',
    explanation: `Счётчик \`count\` начинается с нуля. Увеличиваем его только при выполнении условия \`number > 0\`. Ноль и отрицательные числа не считаются.`,
  },
  {
    id: 'm5-average-n',
    lessonId: '13-sequences',
    title: 'Среднее N чисел',
    difficulty: 2,
    statement: `Сначала вводится \`n\`, затем \`n\` целых чисел.

Выведи их среднее арифметическое с одним знаком после запятой.

Используй накопитель суммы и \`round(average, 1)\`.`,
    inputFormat: '`n`, затем `n` целых чисел, каждое на новой строке.',
    outputFormat: 'Одно число с одним знаком после запятой.',
    examples: [{ stdin: '3\n10\n20\n30\n', stdout: '20.0' }],
    starterCode: 'n = int(input())\ntotal = 0\n# Считай числа, копи сумму, раздели на n\n',
    tests: [
      { name: 'Ровное среднее', stdin: '3\n10\n20\n30\n', expectedStdout: '20.0' },
      { name: 'Два числа', stdin: '2\n5\n10\n', expectedStdout: '7.5' },
      { name: 'Дробный результат', stdin: '4\n1\n2\n3\n10\n', expectedStdout: '4.0' },
      { name: 'Одно число', stdin: '1\n7\n', expectedStdout: '7.0' },
    ],
    hints: [
      'Сначала накопи total, затем раздели его на n.',
      '`round` сохранит `.0`, если среднее получилось целым.',
    ],
    solutionCode:
      'n = int(input())\ntotal = 0\nfor i in range(n):\n    total += int(input())  # читаем и сразу копим\naverage = total / n        # среднее после цикла\nprint(round(average, 1))  # один знак после запятой',
    explanation: `Среднее считается после цикла, когда сумма уже накоплена. \`round(average, 1)\` округляет его до одного знака после запятой.`,
  },
  {
    id: 'm5-max-n',
    lessonId: '13-sequences',
    title: 'Максимальная скорость',
    difficulty: 3,
    statement: `Сначала вводится \`n\` — количество автомобилей, затем \`n\` скоростей (целые числа).

Выведи максимальную скорость.

Можно использовать встроенную \`max()\`, но интереснее найти максимум вручную: запомни первое число и сравнивай с ним остальные.`,
    inputFormat: '`n`, затем `n` целых чисел, каждое на новой строке.',
    outputFormat: 'Одно целое число — максимум.',
    examples: [{ stdin: '4\n60\n90\n40\n75\n', stdout: '90' }],
    starterCode: 'n = int(input())\n# Считай первое число, затем сравнивай остальные\n',
    tests: [
      { name: 'Максимум в середине', stdin: '4\n60\n90\n40\n75\n', expectedStdout: '90' },
      { name: 'Одно число', stdin: '1\n42\n', expectedStdout: '42' },
      { name: 'По убыванию', stdin: '5\n100\n80\n60\n40\n20\n', expectedStdout: '100' },
    ],
    hints: [
      'Считай первое число до цикла и сохрани его как maximum.',
      'Остальные n - 1 чисел читай в цикле и заменяй maximum, если встретилось больше.',
    ],
    solutionCode:
      'n = int(input())\nmaximum = int(input())  # стартовый максимум\nfor i in range(n - 1):\n    number = int(input())\n    if number > maximum:  # нашли больше\n        maximum = number\nprint(maximum)',
    explanation: `Первый элемент становится стартовым максимумом. Каждое следующее число сравнивается с ним; если оно больше, максимум обновляется. После цикла в \`maximum\` лежит самое большое значение.`,
  },
  {
    id: 'm5-digits-while',
    lessonId: '14-while',
    title: 'Сколько цифр в числе',
    difficulty: 2,
    statement: `Считай положительное целое число и посчитай, сколько в нём цифр.

Например, в 12345 — 5 цифр.

Используй \`while\`: на каждом шаге отбрасывай последнюю цифру через \`// 10\`, пока число не станет нулём.`,
    inputFormat: 'Одно целое число `n` (1 ≤ n ≤ 1 000 000 000).',
    outputFormat: 'Одно целое число — количество цифр.',
    examples: [{ stdin: '12345\n', stdout: '5' }],
    starterCode: 'n = int(input())\ncount = 0\n# Пока n > 0: увеличь count и отбрось последнюю цифру\n',
    tests: [
      { name: 'Пять цифр', stdin: '12345\n', expectedStdout: '5' },
      { name: 'Одна цифра', stdin: '7\n', expectedStdout: '1' },
      { name: 'С нулями', stdin: '1000\n', expectedStdout: '4' },
      { name: 'Большое число', stdin: '987654321\n', expectedStdout: '9' },
    ],
    hints: [
      'Условие цикла: while n > 0.',
      'Внутри: count += 1, затем n = n // 10. Не забудь изменить n, иначе цикл будет бесконечным.',
    ],
    solutionCode:
      'n = int(input())\ncount = 0\nwhile n > 0:\n    count += 1\n    n = n // 10  # отбрасываем последнюю цифру\nprint(count)',
    explanation: `\`n // 10\` отбрасывает последнюю цифру: 12345 → 1234 → 123 → 12 → 1 → 0. Каждое деление уменьшает число, поэтому цикл обязательно закончится. Количество делений равно количеству цифр.`,
  },
  {
    id: 'm5-sum-until-zero',
    lessonId: '14-while',
    title: 'Сумма до нуля',
    difficulty: 3,
    statement: `Числа вводятся по одному на строке, пока не встретится \`0\`. Ноль — сигнал остановки, в сумму он не входит.

Выведи сумму всех чисел до нуля.

Если первым сразу ввели 0, сумма равна 0.`,
    inputFormat: 'Целые числа по одному на строке, последнее — `0`.',
    outputFormat: 'Одно целое число — сумма.',
    examples: [
      { stdin: '5\n10\n0\n', stdout: '15' },
      { stdin: '0\n', stdout: '0' },
    ],
    starterCode: 'x = int(input())\ntotal = 0\n# Пока x != 0: добавь x и считай следующее\n',
    tests: [
      { name: 'Два числа', stdin: '5\n10\n0\n', expectedStdout: '15' },
      { name: 'Сразу ноль', stdin: '0\n', expectedStdout: '0' },
      { name: 'С отрицательными', stdin: '-3\n4\n-2\n0\n', expectedStdout: '-1' },
    ],
    hints: [
      'Считай первое число до цикла, иначе не с чем сравнивать.',
      'В конце тела цикла снова вызови input(), иначе условие не изменится.',
    ],
    solutionCode:
      'x = int(input())\ntotal = 0\nwhile x != 0:      # 0 — сигнал остановки\n    total += x\n    x = int(input())  # читаем следующее число\nprint(total)',
    explanation: `Условие проверяется перед каждым шагом. Внутри цикла обязательно читается новое число, иначе \`x\` никогда не станет нулём. Когда ввод заканчивается нулём, цикл завершается, и мы печатаем сумму.`,
  },
  {
    id: 'm5-even-range',
    lessonId: '11-for-range',
    title: 'Чётные числа',
    difficulty: 2,
    statement: `Считай число \`n\`.

Выведи все чётные числа от 0 до \`n - 1\` включительно, каждое на новой строке.

Используй \`range(n)\` и проверку \`i % 2 == 0\`.`,
    inputFormat: 'Одно целое число `n` (1 ≤ n ≤ 100).',
    outputFormat: 'Чётные числа от 0 до n − 1.',
    examples: [{ stdin: '6\n', stdout: '0\n2\n4' }],
    starterCode: 'n = int(input())\n# Пройди по range(n) и выведи только чётные i\n',
    tests: [
      { name: 'До шести', stdin: '6\n', expectedStdout: '0\n2\n4' },
      { name: 'Одно число', stdin: '1\n', expectedStdout: '0' },
      { name: 'Нечётное n', stdin: '5\n', expectedStdout: '0\n2\n4' },
    ],
    hints: [
      'range(n) даёт 0, 1, …, n - 1.',
      'Чётность проверяется через i % 2 == 0. Выводи i только при истинном условии.',
    ],
    solutionCode:
      'n = int(input())\nfor i in range(n):\n    if i % 2 == 0:       # остаток от деления на 2 равен нулю\n        print(i)',
    explanation: `\`i % 2\` равен 0 у чётных чисел. Условие стоит внутри цикла, поэтому проверяется каждое число из \`range(n)\`.`,
  },
  {
    id: 'm5-sum-even',
    lessonId: '12-accumulators',
    title: 'Сумма чётных',
    difficulty: 2,
    statement: `Сначала вводится \`n\`, затем \`n\` целых чисел.

Найди сумму только чётных чисел. Нечётные пропускай.`,
    inputFormat: '`n`, затем `n` чисел, каждое на новой строке.',
    outputFormat: 'Одно целое число — сумма чётных.',
    examples: [{ stdin: '5\n1\n2\n4\n7\n8\n', stdout: '14' }],
    starterCode: 'n = int(input())\ntotal = 0\n# Читай числа и прибавляй только чётные\n',
    tests: [
      { name: 'Два чётных', stdin: '5\n1\n2\n4\n7\n8\n', expectedStdout: '14' },
      { name: 'Нет чётных', stdin: '3\n1\n3\n5\n', expectedStdout: '0' },
      { name: 'Все чётные', stdin: '3\n2\n4\n6\n', expectedStdout: '12' },
    ],
    hints: [
      'Внутри цикла читай number = int(input()).',
      'Прибавляй number к total только при number % 2 == 0.',
    ],
    solutionCode:
      'n = int(input())\ntotal = 0\nfor i in range(n):\n    number = int(input())\n    if number % 2 == 0:  # только чётные\n        total += number\nprint(total)',
    explanation: `Накопитель \`total\` увеличивается не на каждом шаге, а только когда условие чётности истинно. Для 1, 2, 4, 7, 8 сумма будет 2 + 4 + 8 = 14.`,
  },
  {
    id: 'm5-min-n',
    lessonId: '13-sequences',
    title: 'Минимальная скорость',
    difficulty: 3,
    statement: `Сначала вводится \`n\`, затем \`n\` скоростей.

Выведи минимальную скорость.

Считай первое число до цикла и сравнивай с ним остальные.`,
    inputFormat: '`n`, затем `n` целых чисел.',
    outputFormat: 'Одно целое число — минимум.',
    examples: [{ stdin: '4\n60\n35\n90\n40\n', stdout: '35' }],
    starterCode: 'n = int(input())\n# Считай первое число как minimum, остальные — в цикле\n',
    tests: [
      { name: 'Минимум в середине', stdin: '4\n60\n35\n90\n40\n', expectedStdout: '35' },
      { name: 'Одно число', stdin: '1\n42\n', expectedStdout: '42' },
      { name: 'По возрастанию', stdin: '4\n10\n20\n30\n40\n', expectedStdout: '10' },
    ],
    hints: [
      'Первое число станет стартовым minimum.',
      'Если очередное число меньше minimum, обнови minimum.',
    ],
    solutionCode:
      'n = int(input())\nminimum = int(input())   # стартовое значение\nfor i in range(n - 1):\n    number = int(input())\n    if number < minimum:  # нашли меньше\n        minimum = number\nprint(minimum)',
    explanation: `Алгоритм такой же, как для максимума, только знак сравнения другой: \`number < minimum\`. После цикла в \`minimum\` остаётся самое маленькое число.`,
  },
  {
    id: 'm5-digit-sum',
    lessonId: '14-while',
    title: 'Сумма цифр',
    difficulty: 3,
    statement: `Считай положительное целое число и найди сумму его цифр.

Например, для 1234: 1 + 2 + 3 + 4 = 10.

Используй \`%\` для последней цифры и \`//\` для её отбрасывания.`,
    inputFormat: 'Одно целое число `n` (1 ≤ n ≤ 1 000 000 000).',
    outputFormat: 'Одно целое число — сумма цифр.',
    examples: [{ stdin: '1234\n', stdout: '10' }],
    starterCode: 'n = int(input())\ntotal = 0\n# Пока n > 0: добавь n % 10 и убери последнюю цифру\n',
    tests: [
      { name: '1234', stdin: '1234\n', expectedStdout: '10' },
      { name: 'Одна цифра', stdin: '7\n', expectedStdout: '7' },
      { name: 'С нулями', stdin: '1000\n', expectedStdout: '1' },
    ],
    hints: [
      'Последняя цифра — n % 10.',
      'Отбросить её — n = n // 10. Не забудь изменить n внутри while.',
    ],
    solutionCode:
      'n = int(input())\ntotal = 0\nwhile n > 0:\n    digit = n % 10   # последняя цифра\n    total += digit\n    n = n // 10      # отбрасываем её\nprint(total)',
    explanation: `На каждом шаге \`n % 10\` достаёт последнюю цифру, а \`n // 10\` убирает её. Цикл заканчивается, когда цифр не осталось.`,
  }];











