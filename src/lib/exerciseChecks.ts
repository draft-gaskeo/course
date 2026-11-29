import type { Exercise } from '@/content/types';

export type RequirementResult = {
  label: string;
  passed: boolean;
  hint: string;
};

type VariableMap = Record<string, string | number | boolean | null>;

function typeOf(value: string | number | boolean | null): string {
  if (value === null) return 'none';
  if (typeof value === 'string') return 'str';
  if (typeof value === 'boolean') return 'bool';
  return Number.isInteger(value) ? 'int' : 'float';
}

export function checkExerciseRequirements(
  exercise: Exercise,
  code: string,
  variables: VariableMap | undefined,
): RequirementResult[] {
  const results: RequirementResult[] = [];

  for (const requirement of exercise.requiredVariables ?? []) {
    const label = requirement.label ?? `Переменная ${requirement.name}`;
    if (!variables || !(requirement.name in variables)) {
      results.push({
        label,
        passed: false,
        hint: `Создай переменную ${requirement.name} и запиши в неё результат.`,
      });
      continue;
    }

    const actual = variables[requirement.name];
    if (actual === null) {
      results.push({
        label,
        passed: false,
        hint: `Переменная ${requirement.name} пустая. Запиши в неё число или строку.`,
      });
      continue;
    }

    if (requirement.type && typeOf(actual) !== requirement.type) {
      results.push({
        label,
        passed: false,
        hint: `В ${requirement.name} должен быть тип ${requirement.type}, а получился ${typeOf(actual)}.`,
      });
      continue;
    }

    if (requirement.value !== undefined && actual !== requirement.value) {
      results.push({
        label,
        passed: false,
        hint: `В ${requirement.name} должно быть ${String(requirement.value)}, а получилось ${String(actual)}.`,
      });
      continue;
    }

    results.push({
      label,
      passed: true,
      hint: `${requirement.name} = ${String(actual)}`,
    });
  }

  for (const requirement of exercise.requiredPatterns ?? []) {
    let passed = false;
    try {
      passed = new RegExp(requirement.pattern, 'mu').test(code);
    } catch {
      passed = false;
    }
    results.push({
      label: requirement.message,
      passed,
      hint: passed ? 'Выражение найдено в коде.' : 'В коде не хватает нужной конструкции.',
    });
  }

  return results;
}

