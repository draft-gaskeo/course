import type { Exercise } from '../types';

export const module7Exercises: Exercise[] = [
  {
    id: 'm7-camera-variant',
    lessonId: '16-camera-task',
    title: 'Камеры: тренировочный вариант',
    difficulty: 3,
    statement: `Камера записывает скорости \`n\` автомобилей. Сначала вводится \`n\`, затем \`n\` скоростей — каждое число на новой строке.

Нужно:

1. Вывести среднюю скорость с одним знаком после запятой.
2. Вывести \`YES\`, если хотя бы **три** автомобиля ехали со скоростью **не больше 50** км/ч, иначе \`NO\`.

Это вариант экзаменационной задачи. В итоговой работе будет похожая, но с порогом 40 и двумя автомобилями — не перепутай условия.`,
    inputFormat: '`n`, затем `n` целых чисел (скоростей), каждое на новой строке.',
    outputFormat: 'Средняя скорость с одним знаком после запятой, затем `YES` или `NO` на новой строке.',
    examples: [
      { stdin: '4\n60\n50\n50\n70\n', stdout: '57.5\nNO' },
      { stdin: '3\n50\n50\n50\n', stdout: '50.0\nYES' },
    ],
    starterCode:
      'n = int(input())\ntotal = 0\nslow = 0\n# Считай скорости, накопи сумму и посчитай медленные\n# Затем выведи среднее и YES/NO\n',
    tests: [
      { name: 'Две медленные из четырёх', stdin: '4\n60\n50\n50\n70\n', expectedStdout: '57.5\nNO' },
      { name: 'Три медленные', stdin: '3\n50\n50\n50\n', expectedStdout: '50.0\nYES' },
      { name: 'Четыре медленные', stdin: '5\n20\n30\n40\n50\n60\n', expectedStdout: '40.0\nYES' },
      { name: 'Ни одной медленной', stdin: '2\n100\n200\n', expectedStdout: '150.0\nNO' },
      { name: 'Одна медленная', stdin: '1\n50\n', expectedStdout: '50.0\nNO' },
    ],
    hints: [
      'Внутри одного цикла делай три вещи: прибавляй скорость к сумме, проверяй условие и, если надо, увеличивай slow.',
      'Среднее считай как total / n и округляй: round(total / n, 1).',
      'После цикла проверь slow >= 3, а не slow >= 2. И порог здесь 50.',
    ],
    solutionCode:
      'n = int(input())\ntotal = 0\nslow = 0\nfor i in range(n):\n    speed = int(input())\n    total += speed\n    if speed <= 50:   # здесь другой порог\n        slow += 1\nprint(round(total / n, 1))\nif slow >= 3:\n    print("YES")\nelse:\n    print("NO")',
    explanation: `Один проход по данным собирает всё нужное: сумму для среднего и количество медленных машин. После цикла выводим среднее, затем проверяем условие. Главное — не перепутать порог 50 и количество 3.`,
  },
  {
    id: 'exam-camera',
    lessonId: null,
    exam: true,
    title: 'Камеры наблюдения',
    difficulty: 3,
    statement: `Камера наблюдения регистрирует в автоматическом режиме скорость проезжающих мимо неё автомобилей, округляя значения скорости до целых чисел. Необходимо определить среднюю зарегистрированную скорость всех автомобилей. Если не менее двух автомобилей двигались со скоростью не больше 40 км/ч, выведите «YES», иначе выведите «NO».

Программа получает на вход число проехавших автомобилей \`N\` (1 ≤ N ≤ 30), затем указываются их скорости. Значение скорости не может быть меньше 1 и больше 300. Каждое число — на отдельной строке.

Программа должна сначала вывести среднюю скорость с точностью до одного знака после запятой, затем «YES» или «NO».`,
    inputFormat: '`N`, затем `N` целых чисел от 1 до 300, каждое на новой строке.',
    outputFormat: 'Средняя скорость с одним знаком после запятой, затем `YES` или `NO`.',
    examples: [
      { stdin: '4\n60\n40\n80\n30\n', stdout: '52.5\nYES' },
      { stdin: '1\n100\n', stdout: '100.0\nNO' },
    ],
    starterCode:
      'n = int(input())\ntotal = 0\nslow = 0\n# Считай скорости в цикле\n# Выведи среднее и YES/NO\n',
    tests: [
      { name: 'Две медленные', stdin: '4\n60\n40\n80\n30\n', expectedStdout: '52.5\nYES' },
      { name: 'Одна машина', stdin: '1\n100\n', expectedStdout: '100.0\nNO' },
      { name: 'Все медленные', stdin: '3\n40\n40\n40\n', expectedStdout: '40.0\nYES' },
      { name: 'Ни одной медленной', stdin: '5\n41\n42\n43\n44\n45\n', expectedStdout: '43.0\nNO' },
      { name: 'Максимальная скорость', stdin: '3\n40\n39\n300\n', expectedStdout: '126.3\nYES' },
      { name: 'Смешанный набор', stdin: '6\n40\n41\n42\n39\n100\n20\n', expectedStdout: '47.0\nYES' },
    ],
    hints: [
      'Средняя скорость — сумма всех скоростей, делённая на N.',
      'Условие «не более 40» записывается как speed <= 40.',
      'Для одного знака после запятой используй round(average, 1).',
    ],
    solutionCode:
      'n = int(input())        # количество машин\ntotal = 0               # сумма скоростей\nslow = 0                # счётчик медленных\nfor i in range(n):\n    speed = int(input()) # очередная скорость\n    total += speed       # копим сумму\n    if speed <= 40:      # не быстрее 40\n        slow += 1\naverage = total / n      # среднее после цикла\nprint(round(average, 1))\nif slow >= 2:\n    print("YES")\nelse:\n    print("NO")',
    explanation: `Сумма и счётчик медленных машин собираются за один цикл. После него \`total / n\` даёт среднее, а \`slow >= 2\` — нужное условие. \`round(average, 1)\` сохраняет один знак после запятой, даже для 100.0.`,
  },
  {
    id: 'exam-multiples',
    lessonId: null,
    exam: true,
    title: 'Кратные трём',
    difficulty: 2,
    statement: `Сначала вводится число \`N\`, затем \`N\` целых чисел — каждое на новой строке.

Выведи через пробел:

1. количество чисел, которые делятся на 3 без остатка;
2. сумму таких чисел.

Если подходящих чисел нет, выведи \`0 0\`.`,
    inputFormat: '`N`, затем `N` целых чисел, каждое на новой строке.',
    outputFormat: 'Два целых числа через пробел: количество и сумма.',
    examples: [
      { stdin: '5\n3\n4\n6\n9\n10\n', stdout: '3 18' },
      { stdin: '4\n1\n2\n4\n5\n', stdout: '0 0' },
    ],
    starterCode: 'n = int(input())\ncount = 0\ntotal = 0\n# Проверяй каждое число на кратность 3\n',
    tests: [
      { name: 'Три кратных', stdin: '5\n3\n4\n6\n9\n10\n', expectedStdout: '3 18' },
      { name: 'Одно кратное', stdin: '1\n3\n', expectedStdout: '1 3' },
      { name: 'Ни одного', stdin: '4\n1\n2\n4\n5\n', expectedStdout: '0 0' },
      { name: 'Много кратных', stdin: '6\n3\n6\n9\n12\n15\n18\n', expectedStdout: '6 63' },
      { name: 'Два кратных', stdin: '3\n9\n10\n12\n', expectedStdout: '2 21' },
    ],
    hints: [
      'Число кратно 3, если x % 3 == 0.',
      'При выполнении условия увеличь count и прибавь x к sum.',
    ],
    solutionCode:
      'n = int(input())\ncount = 0\ntotal = 0\nfor i in range(n):\n    x = int(input())\n    if x % 3 == 0:\n        count += 1\n        total += x\nprint(count, total)',
    explanation: `Остаток \`x % 3\` равен нулю только у чисел, кратных трём. Внутри одного \`if\` обновляются оба накопителя. \`print(count, total)\` выводит их через пробел.`,
  },
  {
    id: 'exam-max',
    lessonId: null,
    exam: true,
    title: 'Самая высокая скорость',
    difficulty: 3,
    statement: `Сначала вводится число \`N\`, затем \`N\` скоростей — целые числа, каждое на новой строке.

Выведи через пробел:

1. максимальную скорость;
2. сколько раз эта максимальная скорость встретилась.

Например, для скоростей 60, 80, 60, 80, 80 ответ: \`80 3\`.`,
    inputFormat: '`N`, затем `N` целых чисел, каждое на новой строке.',
    outputFormat: 'Два целых числа через пробел: максимум и количество повторов.',
    examples: [{ stdin: '4\n10\n20\n20\n5\n', stdout: '20 2' }],
    starterCode:
      'n = int(input())\n# Найди максимум, затем посчитай, сколько раз он встретился\n',
    tests: [
      { name: 'Два повтора', stdin: '4\n10\n20\n20\n5\n', expectedStdout: '20 2' },
      { name: 'Одно число', stdin: '1\n7\n', expectedStdout: '7 1' },
      { name: 'По убыванию', stdin: '5\n5\n4\n3\n2\n1\n', expectedStdout: '5 1' },
      { name: 'Три максимума', stdin: '6\n60\n40\n60\n80\n80\n80\n', expectedStdout: '80 3' },
      { name: 'Все равны', stdin: '3\n40\n40\n40\n', expectedStdout: '40 3' },
    ],
    hints: [
      'Считай первое число до цикла — оно станет стартовым максимумом. Не забудь сразу поставить count = 1.',
      'Остальные n - 1 чисел читай в цикле. Если встретилось число больше максимума — обнови максимум и сбрось счётчик в 1.',
      'Если число равно текущему максимуму, увеличь count на 1. В конце выведи maximum и count через пробел.',
    ],
    solutionCode:
      'n = int(input())\nmaximum = int(input())\ncount = 1\nfor i in range(n - 1):\n    x = int(input())\n    if x > maximum:\n        maximum = x\n        count = 1\n    elif x == maximum:\n        count += 1\nprint(maximum, count)',
    explanation: `Первое число становится стартовым максимумом, а счётчик начинается с единицы. При новом максимуме счётчик сбрасывается в 1; если число равно максимуму, он увеличивается. Так за один проход получаются и максимум, и количество повторов.`,
  },
  {
    id: 'm7-camera-fast',
    lessonId: '16-camera-task',
    title: 'Камеры: быстрые машины',
    difficulty: 2,
    statement: `Сначала вводится \`n\`, затем \`n\` скоростей.

Выведи среднюю скорость с одним знаком после запятой.

Затем выведи \`YES\`, если хотя бы две машины ехали быстрее 70 км/ч, иначе \`NO\`.`,
    inputFormat: '`n`, затем `n` целых чисел — скорости.',
    outputFormat: 'Средняя скорость с одним знаком, затем `YES` или `NO`.',
    examples: [{ stdin: '4\n80\n60\n90\n50\n', stdout: '70.0\nYES' }],
    starterCode: 'n = int(input())\ntotal = 0\nfast = 0\n# Считай скорости, накапливай сумму и считай быстрые\n# Выведи среднее и YES/NO\n',
    tests: [
      { name: 'Две быстрые', stdin: '4\n80\n60\n90\n50\n', expectedStdout: '70.0\nYES' },
      { name: 'Одна машина', stdin: '1\n100\n', expectedStdout: '100.0\nNO' },
      { name: 'Ровно 70', stdin: '3\n70\n70\n70\n', expectedStdout: '70.0\nNO' },
      { name: 'Много быстрых', stdin: '5\n71\n72\n10\n73\n74\n', expectedStdout: '60.0\nYES' },
    ],
    hints: [
      'Быстрая — строго больше 70: speed > 70.',
      'Среднее считай после цикла: `round(total / n, 1)`.',
    ],
    solutionCode:
      'n = int(input())\ntotal = 0\nfast = 0\nfor i in range(n):\n    speed = int(input())\n    total += speed\n    if speed > 70:       # строго больше 70\n        fast += 1\nprint(round(total / n, 1))\nif fast >= 2:\n    print("YES")\nelse:\n    print("NO")',
    explanation: `Счётчик \`fast\` увеличивается только при \`speed > 70\`. После цикла остаётся сравнить его с 2 и вывести ответ. Среднее считается по всем машинам.`,
  },
  {
    id: 'm7-camera-slow',
    lessonId: '16-camera-task',
    title: 'Камеры: три медленные',
    difficulty: 2,
    statement: `Сначала вводится \`n\`, затем \`n\` скоростей.

Выведи среднюю скорость с одним знаком после запятой.

Затем выведи \`YES\`, если хотя бы три машины ехали не быстрее 40 км/ч, иначе \`NO\`.`,
    inputFormat: '`n`, затем `n` целых чисел — скорости.',
    outputFormat: 'Средняя скорость с одним знаком, затем `YES` или `NO`.',
    examples: [{ stdin: '5\n40\n50\n30\n60\n20\n', stdout: '40.0\nYES' }],
    starterCode: 'n = int(input())\ntotal = 0\nslow = 0\n# Медленная — speed <= 40\n',
    tests: [
      { name: 'Три медленные', stdin: '5\n40\n50\n30\n60\n20\n', expectedStdout: '40.0\nYES' },
      { name: 'Две медленные', stdin: '4\n40\n30\n50\n60\n', expectedStdout: '45.0\nNO' },
      { name: 'Одна машина', stdin: '1\n10\n', expectedStdout: '10.0\nNO' },
      { name: 'Все медленные', stdin: '3\n40\n30\n20\n', expectedStdout: '30.0\nYES' },
    ],
    hints: [
      'Медленная — speed <= 40. Не путай со строгим <.',
      'Сравни slow с 3 после цикла.',
    ],
    solutionCode:
      'n = int(input())\ntotal = 0\nslow = 0\nfor i in range(n):\n    speed = int(input())\n    total += speed\n    if speed <= 40:      # не быстрее 40\n        slow += 1\nprint(round(total / n, 1))\nif slow >= 3:\n    print("YES")\nelse:\n    print("NO")',
    explanation: `Условие \`speed <= 40\` включает ровно 40. Счётчик \`slow\` считает такие машины, а \`slow >= 3\` проверяет, набралось ли их три.`,
  },
  {
    id: 'exam-camera-fast',
    lessonId: null,
    exam: true,
    title: 'Камеры: порог 60',
    difficulty: 3,
    statement: `Камера записывает скорости автомобилей целыми числами.

Сначала вводится количество машин \`n\` (1 ≤ n ≤ 30), затем \`n\` скоростей (1 ≤ скорость ≤ 300), каждая на новой строке.

Выведи среднюю скорость с одним знаком после запятой.

Затем выведи \`YES\`, если хотя бы две машины ехали быстрее 60 км/ч, иначе \`NO\`.`,
    inputFormat: '`n`, затем `n` целых чисел.',
    outputFormat: 'Средняя скорость с одним знаком, затем `YES` или `NO`.',
    examples: [{ stdin: '4\n80\n50\n70\n40\n', stdout: '60.0\nYES' }],
    starterCode: '# Считай n, затем n скоростей\n# Накапливай сумму и считай машины быстрее 60\n',
    tests: [
      { name: 'Две быстрые', stdin: '4\n80\n50\n70\n40\n', expectedStdout: '60.0\nYES' },
      { name: 'Одна машина', stdin: '1\n100\n', expectedStdout: '100.0\nNO' },
      { name: 'Ровно 60 не считается', stdin: '3\n61\n60\n62\n', expectedStdout: '61.0\nYES' },
      { name: 'Все медленные', stdin: '4\n59\n60\n59\n60\n', expectedStdout: '59.5\nNO' },
      { name: 'Две быстрые', stdin: '2\n70\n80\n', expectedStdout: '75.0\nYES' },
    ],
    hints: [
      'Быстрая — строго больше 60. Значение 60 не подходит.',
      'Один проход: total += speed и fast += 1 при speed > 60.',
    ],
    solutionCode:
      'n = int(input())\ntotal = 0\nfast = 0\nfor i in range(n):\n    speed = int(input())\n    total += speed\n    if speed > 60:       # строго больше 60\n        fast += 1\nprint(round(total / n, 1))\nif fast >= 2:\n    print("YES")\nelse:\n    print("NO")',
    explanation: `Это та же задача, но с порогом 60 и строгим сравнением. Средняя скорость считается по всем машинам, а \`fast\` — только по тем, кто превысил 60.`,
  },
  {
    id: 'exam-camera-min',
    lessonId: null,
    exam: true,
    title: 'Камеры: самая медленная',
    difficulty: 3,
    statement: `Сначала вводится \`n\`, затем \`n\` скоростей.

Выведи минимальную скорость и количество машин, которые ехали с этой минимальной скоростью, через пробел.`,
    inputFormat: '`n`, затем `n` целых чисел.',
    outputFormat: 'Два числа: минимум и сколько раз он встретился.',
    examples: [{ stdin: '5\n60\n40\n70\n40\n50\n', stdout: '40 2' }],
    starterCode: 'n = int(input())\n# Считай первое число, затем сравнивай остальные\n',
    tests: [
      { name: 'Два минимума', stdin: '5\n60\n40\n70\n40\n50\n', expectedStdout: '40 2' },
      { name: 'Одно число', stdin: '1\n42\n', expectedStdout: '42 1' },
      { name: 'Минимум в конце', stdin: '4\n90\n70\n50\n30\n', expectedStdout: '30 1' },
      { name: 'Все одинаковые', stdin: '3\n20\n20\n20\n', expectedStdout: '20 3' },
    ],
    hints: [
      'Первое число — стартовый минимум, count = 1.',
      'При новом минимуме: minimum = number, count = 1. При равенстве: count += 1.',
    ],
    solutionCode:
      'n = int(input())\nminimum = int(input())   # первая скорость\ncount = 1\nfor i in range(n - 1):\n    speed = int(input())\n    if speed < minimum:   # новый минимум\n        minimum = speed\n        count = 1\n    elif speed == minimum:\n        count += 1\nprint(minimum, count)',
    explanation: `Минимум обновляется при строгом \`<\`. Если встретилось такое же число, увеличивается счётчик повторов. После цикла выводим оба значения.`,
  }];











