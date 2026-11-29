import type { PythonError } from './types';

export type ErrorExplanation = {
  title: string;
  hint: string;
};

export function explainPythonError(error: PythonError): ErrorExplanation {
  const line = error.line ? ` Строка ${error.line}.` : '';
  const message = error.message;

  if (error.name === 'TimeoutError') {
    return {
      title: 'Программа не остановилась',
      hint: 'Похоже, цикл никогда не заканчивается. Проверь, меняется ли переменная в условии while, и не забыл ли ты увеличить счётчик.',
    };
  }

  if (error.name === 'NotRunError') {
    return {
      title: 'Тест не выполнен',
      hint: 'Проверка остановилась на предыдущем тесте. Исправь ошибку и запусти проверку снова.',
    };
  }

  if (error.kind === 'limit') {
    return {
      title: 'Слишком много вывода',
      hint: 'Программа напечатала больше 20 000 символов. Скорее всего, print() стоит внутри бесконечного цикла.',
    };
  }

  if (error.name === 'IndentationError' || error.name === 'TabError') {
    return {
      title: 'Ошибка в отступах',
      hint: `Внутри if, for и while нужен одинаковый отступ — обычно 4 пробела. Не смешивай табы и пробелы.${line}`,
    };
  }

  if (error.kind === 'syntax' || error.name === 'SyntaxError') {
    let hint = 'Проверь кавычки, скобки и двоеточие после if, for и while.';
    if (message.includes('expected')) {
      hint = `Python ждал продолжение конструкции. ${message}`;
    }
    if (message.includes('unterminated string')) {
      hint = 'Строка не закрыта: проверь, что кавычки стоят с двух сторон.';
    }
    if (message.includes('invalid syntax')) {
      hint = 'В строке есть лишний или пропущенный символ. Сравни её с примером из урока.';
    }
    return { title: 'Синтаксическая ошибка', hint: `${hint}${line}` };
  }


  if (error.name === 'NameError') {
    const match = /name '([^']+)' is not defined/.exec(message);
    const name = match?.[1];
    return {
      title: 'Неизвестное имя',
      hint: name
        ? `Python не знает переменную «${name}». Проверь опечатку и то, что она создана раньше. Если это текст, поставь кавычки.${line}`
        : `Переменная не создана или написана с ошибкой.${line}`,
    };
  }

  if (error.name === 'ValueError' && message.includes('invalid literal for int')) {
    return {
      title: 'Не число',
      hint: `int() получил текст, который не является целым числом. Если значение вводится через input(), используй int(input()). Убедись, что во вводе действительно число.${line}`,
    };
  }
  if (error.name === 'ValueError' && message.includes('could not convert string to float')) {
    return {
      title: 'Не число',
      hint: `float() получил текст, который не является числом. Используй float(input()) и проверь, что во вводе дробное число с точкой, например 12.5.${line}`,
    };
  }

  if (error.name === 'EOFError') {
    return {
      title: 'Закончился ввод',
      hint: `Программа вызвала input() больше раз, чем строк было во вводе. Проверь количество вводов и цикл.${line}`,
    };
  }

  if (error.name === 'ZeroDivisionError') {
    return {
      title: 'Деление на ноль',
      hint: `Делитель оказался равен нулю. Проверь переменную, на которую делишь.${line}`,
    };
  }

  if (error.name === 'TypeError') {
    if (message.includes('can only concatenate str')) {
      return {
        title: 'Несовместимые типы',
        hint: `Нельзя склеить строку и число через +. Преврати число в строку через str() или используй f-строку.${line}`,
      };
    }
    return {
      title: 'Несовместимые типы',
      hint: `Операция получила значения неподходящего типа. Проверь, где нужно int(), float() или str().${line}`,
    };
  }

  if (error.name === 'SystemExit') {
    return {
      title: 'Программа завершилась',
      hint: 'Вызов exit() или sys.exit() остановил программу. Для учебных задач просто убери его.',
    };
  }

  return {
    title: `Ошибка: ${error.name}`,
    hint: `Прочитай последнюю строку сообщения: ${message}${line}`,
  };
}




