import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { allExercises, examExercises, trainingExercises } from '../src/content/exercises/index';
import { moduleDefinitions } from '../src/content/modules';
import { normalizeOutput } from '../src/lib/output';
import { checkExerciseRequirements } from '../src/lib/exerciseChecks';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const harness = join(root, 'scripts', 'python_harness.py');
const pythonCandidates = [process.env.PYTHON, 'python', 'python3', 'py'].filter(
  (value): value is string => Boolean(value),
);

type HarnessResult = {
  stdout: string;
  stderr: string;
  error: { name: string; message: string; line?: number } | null;
};

function findPython(): string {
  for (const candidate of pythonCandidates) {
    const result = spawnSync(candidate, ['--version'], { encoding: 'utf8' });
    if (!result.error && result.status === 0) return candidate;
  }
  console.error(
    'Не найден Python 3.10+. Он нужен только для проверки контента при сборке, браузеру он не нужен.',
  );
  process.exit(1);
}

const python = findPython();

function runPython(code: string, stdin: string): HarnessResult {
  const result = spawnSync(python, [harness], {
    input: JSON.stringify({ code, stdin }),
    encoding: 'utf8',
    timeout: 10_000,
    env: { ...process.env, PYTHONUTF8: '1', PYTHONIOENCODING: 'utf-8' },
    cwd: root,
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(`Python завершился с кодом ${result.status}: ${result.stderr}`);
  }
  try {
    return JSON.parse(result.stdout) as HarnessResult;
  } catch {
    throw new Error(`Не удалось прочитать ответ Python: ${result.stdout}\n${result.stderr}`);
  }
}

const problems: string[] = [];
const warnings: string[] = [];
const ids = new Set<string>();

if (trainingExercises.length !== 46) {
  problems.push(`Ожидалось 46 тренировочных заданий, найдено ${trainingExercises.length}.`);
}
if (examExercises.length !== 5) {
  problems.push(`Ожидалось 5 задач итоговой работы, найдено ${examExercises.length}.`);
}

for (const exercise of allExercises) {
  if (ids.has(exercise.id)) problems.push(`Повторяется id задания: ${exercise.id}`);
  ids.add(exercise.id);
  if (!exercise.statement.trim()) problems.push(`${exercise.id}: пустое условие.`);
  if (!exercise.inputFormat.trim() || !exercise.outputFormat.trim()) {
    problems.push(`${exercise.id}: не заполнен формат ввода или вывода.`);
  }
  if (exercise.tests.length === 0) problems.push(`${exercise.id}: нет тестов.`);
  if (exercise.hints.length < 2) problems.push(`${exercise.id}: меньше двух подсказок.`);
  if (!exercise.solutionCode.trim()) problems.push(`${exercise.id}: пустое решение.`);
  if (/\binput\s*\(\s*["']/u.test(exercise.solutionCode)) {
    problems.push(`${exercise.id}: в эталонном решении есть подсказка внутри input().`);
  }

  const exampleResult = runPython(exercise.solutionCode, exercise.examples[0]?.stdin ?? '');
  const requirementResults = checkExerciseRequirements(
    exercise,
    exercise.solutionCode,
    exampleResult.variables,
  );
  for (const requirement of requirementResults) {
    if (!requirement.passed) {
      problems.push(`${exercise.id}: не выполнено требование к решению — ${requirement.label}: ${requirement.hint}`);
    }
  }

  if (exampleResult.error) {
    problems.push(
      `${exercise.id}: эталон падает на примере — ${exampleResult.error.name}: ${exampleResult.error.message}`,
    );
  } else if (
    exampleResult.stdout !== undefined &&
    exercise.examples[0] &&
    normalizeOutput(exampleResult.stdout) !== normalizeOutput(exercise.examples[0].stdout)
  ) {
    problems.push(
      `${exercise.id}: пример не совпал. Ожидалось «${exercise.examples[0].stdout}», получено «${exampleResult.stdout}».`,
    );
  }

  for (const [index, test] of exercise.tests.entries()) {
    const result = runPython(exercise.solutionCode, test.stdin);
    if (result.error) {
      problems.push(
        `${exercise.id}, тест ${index + 1} (${test.name ?? ''}): ${result.error.name}: ${result.error.message}`,
      );
      continue;
    }
    const actual = normalizeOutput(result.stdout);
    const expected = normalizeOutput(test.expectedStdout);
    if (actual !== expected) {
      problems.push(
        `${exercise.id}, тест ${index + 1} (${test.name ?? ''}): ожидалось «${expected}», получено «${actual}»`,
      );
    }
  }
}

for (const definition of moduleDefinitions) {
  for (const lessonId of definition.lessonIds) {
    const lessonExercises = trainingExercises.filter((exercise) => exercise.lessonId === lessonId);
    if (lessonExercises.length === 0) warnings.push(`У урока ${lessonId} нет заданий.`);
  }
}

const knownLessons = new Set(moduleDefinitions.flatMap((definition) => definition.lessonIds));
for (const exercise of trainingExercises) {
  if (!exercise.lessonId || !knownLessons.has(exercise.lessonId)) {
    problems.push(`${exercise.id}: неизвестный lessonId ${exercise.lessonId ?? 'null'}.`);
  }
}

if (warnings.length > 0) {
  console.warn(`\nПредупреждения (${warnings.length}):`);
  for (const warning of warnings) console.warn(`  ⚠ ${warning}`);
}

if (problems.length > 0) {
  console.error(`\nОшибки контента (${problems.length}):`);
  for (const problem of problems) console.error(`  ✗ ${problem}`);
  process.exit(1);
}

console.log(
  `Контент в порядке: ${trainingExercises.length} тренировочных + ${examExercises.length} итоговых, ${allExercises.reduce((sum, exercise) => sum + exercise.tests.length, 0)} тестов.`,
);


