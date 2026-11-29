import { useEffect, useMemo, useState } from 'react';
import type { Exercise } from '@/content/types';
import { useProgress } from '@/progress/ProgressProvider';
import { isExerciseSolved } from '@/progress/selectors';
import { pythonClient, PythonCanceledError } from '@/python/client';
import type { RunResult, TestResult } from '@/python/types';
import { explainPythonError } from '@/python/errors';
import { CodeEditor } from '@/components/code/CodeEditor';
import { OutputConsole } from '@/components/code/OutputConsole';
import { Markdown } from '@/lib/Markdown';
import { checkExerciseRequirements, type RequirementResult } from '@/lib/exerciseChecks';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Card';
import { Dialog } from '@/components/ui/Dialog';
import { Icon } from '@/components/ui/Icon';

type ExerciseCardProps = {
  exercise: Exercise;
  number: number;
  hideTestDetails?: boolean;
  hideAssistance?: boolean;
  onSolved?: () => void;
};

const difficultyLabel: Record<Exercise['difficulty'], string> = {
  1: 'разминка',
  2: 'среднее',
  3: 'сложнее',
};

export function ExerciseCard({
  exercise,
  number,
  hideTestDetails = false,
  hideAssistance = false,
  onSolved,
}: ExerciseCardProps) {
  const {
    progress,
    getDraft,
    updateDraft,
    recordAttempt,
    markSolved,
    markSolutionViewed,
  } = useProgress();

  const [code, setCode] = useState(() => getDraft(exercise.id, exercise.starterCode));
  const [stdin, setStdin] = useState(
    exercise.examples[0]?.stdin ?? exercise.tests[0]?.stdin ?? '',
  );
  const [result, setResult] = useState<RunResult | null>(null);
  const [testResults, setTestResults] = useState<TestResult[] | null>(null);
  const [requirementResults, setRequirementResults] = useState<RequirementResult[] | null>(null);
  const [running, setRunning] = useState(false);
  const [checking, setChecking] = useState(false);
  const [checkProgress, setCheckProgress] = useState<{ done: number; total: number } | null>(null);
  const [engineError, setEngineError] = useState<string | null>(null);
  const [hintsShown, setHintsShown] = useState(0);
  const [solutionOpen, setSolutionOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const [solutionVisible, setSolutionVisible] = useState(
    Boolean(progress.exercises[exercise.id]?.viewedSolution),
  );

  const solved = isExerciseSolved(progress, exercise.id);
  const attempts = progress.exercises[exercise.id]?.attempts ?? 0;
  const busy = running || checking;
  const needsInput =
    /input\s*\(/.test(code) || exercise.examples.some((example) => example.stdin !== '');

  const firstFailed = useMemo(
    () => testResults?.find((test) => !test.passed) ?? null,
    [testResults],
  );

  useEffect(() => {
    const draft = getDraft(exercise.id, exercise.starterCode);
    setCode(draft);
    setStdin(exercise.examples[0]?.stdin ?? exercise.tests[0]?.stdin ?? '');
    setResult(null);
    setTestResults(null);
    setRequirementResults(null);
    setHintsShown(0);
    setSolutionOpen(false);
    setSolutionVisible(Boolean(progress.exercises[exercise.id]?.viewedSolution));
    // Карточка пересоздаётся по key={exercise.id}; эффект нужен для смены данных.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise.id]);

  function changeCode(next: string) {
    setCode(next);
    updateDraft(exercise.id, next);
    if (testResults) setTestResults(null);
    setRequirementResults(null);
  }

  async function run() {
    if (busy) return;
    setRunning(true);
    setEngineError(null);
    setTestResults(null);
    setRequirementResults(null);
    try {
      const response = await pythonClient.run(code, needsInput ? stdin : '');
      setResult(response);
    } catch (error) {
      if (error instanceof PythonCanceledError) {
        setEngineError('Запуск остановлен.');
      } else {
        setEngineError(error instanceof Error ? error.message : String(error));
      }
    } finally {
      setRunning(false);
    }
  }

  async function check() {
    if (busy) return;
    setChecking(true);
    setEngineError(null);
    setResult(null);
    setTestResults(null);
    setRequirementResults(null);
    setCheckProgress({ done: 0, total: exercise.tests.length });
    recordAttempt(exercise.id);
    try {
      const results = await pythonClient.runTests(
        code,
        exercise.tests,
        (done, total) => setCheckProgress({ done, total }),
      );
      setTestResults(results);
      const requirementChecks = checkExerciseRequirements(
        exercise,
        code,
        results.find((test) => test.variables)?.variables,
      );
      setRequirementResults(requirementChecks);
      const requirementsPassed = requirementChecks.every((check) => check.passed);
      if (results.length > 0 && results.every((test) => test.passed) && requirementsPassed) {
        markSolved(exercise.id);
        onSolved?.();
      }
    } catch (error) {
      if (error instanceof PythonCanceledError) {
        setEngineError('Проверка остановлена.');
      } else {
        setEngineError(error instanceof Error ? error.message : String(error));
      }
    } finally {
      setChecking(false);
      setCheckProgress(null);
    }
  }

  async function cancel() {
    await pythonClient.cancel();
    setRunning(false);
    setChecking(false);
    setCheckProgress(null);
    setEngineError('Запуск остановлен.');
  }

  function resetCode() {
    setCode(exercise.starterCode);
    updateDraft(exercise.id, exercise.starterCode);
    setResult(null);
    setTestResults(null);
    setRequirementResults(null);
    setResetOpen(false);
  }

  function revealSolution() {
    markSolutionViewed(exercise.id);
    setSolutionVisible(true);
    setSolutionOpen(false);
  }

  return (
    <article className="exercise" id={`exercise-${exercise.id}`} aria-labelledby={`ex-title-${exercise.id}`}>
      <header className="exercise__header">
        <div className="exercise__number" aria-hidden="true">
          {String(number).padStart(2, '0')}
        </div>
        <div className="exercise__heading">
          <div className="exercise__meta">
            <span>Задание {number}</span>
            <span aria-hidden="true">·</span>
            <span>{difficultyLabel[exercise.difficulty]}</span>
            {attempts > 0 ? (
              <>
                <span aria-hidden="true">·</span>
                <span>попыток: {attempts}</span>
              </>
            ) : null}
          </div>
          <h3 id={`ex-title-${exercise.id}`} className="exercise__title">
            {exercise.title}
          </h3>
        </div>
        {solved ? (
          <Badge tone="success" className="exercise__status">
            <Icon name="check" size={14} /> Решено
          </Badge>
        ) : (
          <Badge tone="neutral" className="exercise__status">
            Не решено
          </Badge>
        )}
      </header>

      <div className="exercise__layout">
        <div className="exercise__statement">
          <Markdown>{exercise.statement}</Markdown>

          <div className="io-grid">
            <div className="io-card">
              <span className="io-card__label">
                <Icon name="upload" size={15} /> Формат ввода
              </span>
              <p>{exercise.inputFormat}</p>
            </div>
            <div className="io-card">
              <span className="io-card__label">
                <Icon name="download" size={15} /> Формат вывода
              </span>
              <p>{exercise.outputFormat}</p>
            </div>
          </div>

          <div className="examples-list">
            {exercise.examples.map((example, index) => (
              <div className="example-row" key={`${exercise.id}-example-${index}`}>
                <div className="example-row__title">Пример {index + 1}</div>
                <div className="example-row__grid">
                  {example.stdin ? (
                    <div>
                      <span className="example-row__label">Ввод</span>
                      <pre>{example.stdin}</pre>
                    </div>
                  ) : null}
                  <div>
                    <span className="example-row__label">Вывод</span>
                    <pre>{example.stdout}</pre>
                  </div>
                </div>
                {example.note ? <p className="example-row__note">{example.note}</p> : null}
              </div>
            ))}
          </div>
        </div>

        <div className="exercise__workspace">
          <div className="workspace__label">
            <span>
              <Icon name="code" size={16} /> Твоё решение
            </span>
            <span className="workspace__hint">Ctrl+Enter — запустить</span>
          </div>
          <CodeEditor
            value={code}
            onChange={changeCode}
            onRun={() => void run()}
            ariaLabel={`Редактор решения задания «${exercise.title}»`}
            minHeight={260}
          />

          {needsInput ? (
            <label className="stdin-field stdin-field--compact">
              <span className="stdin-field__label">
                <Icon name="terminal" size={15} /> Свой ввод для «Запустить»
              </span>
              <textarea
                className="stdin-field__input"
                value={stdin}
                onChange={(event) => setStdin(event.target.value)}
                rows={Math.min(5, Math.max(2, stdin.split('\n').length))}
                spellCheck={false}
              />
            </label>
          ) : null}

          <div className="exercise__actions">
            {busy ? (
              <Button variant="secondary" icon="close" onClick={() => void cancel()}>
                Остановить
              </Button>
            ) : (
              <>
                <Button icon="play" onClick={() => void run()}>
                  Запустить
                </Button>
                <Button variant="primary" icon="check" onClick={() => void check()}>
                  Проверить
                </Button>
              </>
            )}
            <Button variant="text" icon="reset" onClick={() => setResetOpen(true)} disabled={busy}>
              Сбросить код
            </Button>
          </div>

          {checking ? (
            <div className="check-status" role="status" aria-live="polite">
              <span className="spinner" aria-hidden="true" />
              Проверяем тест {checkProgress?.done ?? 0} из {checkProgress?.total ?? exercise.tests.length}…
            </div>
          ) : null}

          {engineError ? (
            <div className="inline-error" role="alert">
              <Icon name="alert" size={18} /> {engineError}
            </div>
          ) : null}

          <OutputConsole
            result={result}
            running={running}
            onCancel={() => void cancel()}
            emptyText="Запусти код на своём вводе или нажми «Проверить», чтобы прогнать все тесты."
            label="Вывод"
          />

          {testResults ? (
            <TestResults
              results={testResults}
              hideDetails={hideTestDetails}
              firstFailed={firstFailed}
            />
          ) : null}

          {requirementResults && requirementResults.length > 0 ? (
            <div
              className="requirements"
              role={requirementResults.every((check) => check.passed) ? 'status' : 'alert'}
            >
              <div className="requirements__head">
                <Icon
                  name={requirementResults.every((check) => check.passed) ? 'check' : 'alert'}
                  size={17}
                />
                <strong>
                  {requirementResults.every((check) => check.passed)
                    ? 'Код использует нужные переменные'
                    : 'Проверь структуру кода'}
                </strong>
              </div>
              <ul>
                {requirementResults.map((check) => (
                  <li key={check.label} className={check.passed ? 'is-ok' : 'is-bad'}>
                    <Icon name={check.passed ? 'check' : 'close'} size={14} />
                    <span>
                      {check.label}
                      {!check.passed ? ` — ${check.hint}` : null}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {!hideAssistance ? (
            <>
              <div className="hints">
                <div className="hints__head">
                  <span>
                    <Icon name="lightbulb" size={16} /> Подсказки
                  </span>
                  {hintsShown < exercise.hints.length ? (
                    <Button size="sm" variant="ghost" onClick={() => setHintsShown((value) => value + 1)}>
                      {hintsShown === 0 ? 'Нужна подсказка?' : 'Ещё подсказка'}
                    </Button>
                  ) : null}
                </div>
                {hintsShown === 0 ? (
                  <p className="hints__empty">Сначала попробуй сам. Если застрял — открой подсказку по одной.</p>
                ) : (
                  <ol className="hints__list">
                    {exercise.hints.slice(0, hintsShown).map((hint, index) => (
                      <li key={hint}>
                        <span>Подсказка {index + 1}</span>
                        <p>{hint}</p>
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              {solutionVisible ? (
                <div className="solution">
                  <div className="solution__head">
                    <span>
                      <Icon name="award" size={16} /> Разбор
                    </span>
                    <span className="solution__tag">эталонное решение</span>
                  </div>
                  <Markdown>{exercise.explanation}</Markdown>
                  <pre className="solution__code">{`# ${exercise.title}\n${exercise.solutionCode}`}</pre>
                </div>
              ) : (
                <Button variant="ghost" icon="lock" onClick={() => setSolutionOpen(true)}>
                  Показать разбор и решение
                </Button>
              )}
            </>
          ) : null}
        </div>
      </div>

      <Dialog
        open={solutionOpen}
        title="Показать решение?"
        onClose={() => setSolutionOpen(false)}
        confirmLabel="Да, показать"
        onConfirm={revealSolution}
      >
        <p>
          Сначала попробуй сам: даже неверная попытка учит больше, чем готовый ответ. Но если
          застрял — разбор поможет.
        </p>
      </Dialog>

      <Dialog
        open={resetOpen}
        title="Сбросить код?"
        onClose={() => setResetOpen(false)}
        confirmLabel="Сбросить"
        tone="danger"
        onConfirm={resetCode}
      >
        <p>Текущее решение будет заменено стартовым кодом. Черновик этого задания тоже обновится.</p>
      </Dialog>
    </article>
  );
}

function TestResults({
  results,
  hideDetails,
  firstFailed,
}: {
  results: TestResult[];
  hideDetails: boolean;
  firstFailed: TestResult | null;
}) {
  const passed = results.filter((result) => result.passed).length;
  return (
    <section className="test-results" aria-label="Результаты проверки">
      <div className="test-results__head">
        <span className={passed === results.length ? 'test-results__ok' : 'test-results__bad'}>
          <Icon name={passed === results.length ? 'check' : 'alert'} size={17} />
          Пройдено {passed} из {results.length}
        </span>
        {passed === results.length ? (
          <span className="test-results__caption">Отлично! Задание засчитано.</span>
        ) : null}
      </div>

      <ul className="test-results__list">
        {results.map((result) => (
          <li key={result.index} className={result.passed ? 'test-item--ok' : 'test-item--bad'}>
            <details open={!hideDetails && result === firstFailed}>
              <summary>
                <span className="test-item__status">
                  <Icon name={result.passed ? 'check' : 'close'} size={15} />
                  {result.passed ? 'Пройден' : result.timedOut ? 'Таймаут' : 'Не пройден'}
                </span>
                <span className="test-item__name">
                  {hideDetails ? `Тест ${result.index + 1}` : result.name}
                </span>
              </summary>
              {!hideDetails ? (
                <div className="test-item__details">
                  <div>
                    <span>Ввод</span>
                    <pre>{result.stdin || '(пусто)'}</pre>
                  </div>
                  <div>
                    <span>Ожидалось</span>
                    <pre>{result.expected || '(пусто)'}</pre>
                  </div>
                  <div>
                    <span>Получилось</span>
                    <pre>{result.actual || '(пусто)'}</pre>
                  </div>
                  {result.error ? (
                    <div className="test-item__error">
                      <strong>{explainPythonError(result.error).title}</strong>
                      <p>{explainPythonError(result.error).hint}</p>
                    </div>
                  ) : null}
                </div>
              ) : (
                <p className="test-item__hidden">
                  Детали тестов откроются после сдачи работы.
                </p>
              )}
            </details>
          </li>
        ))}
      </ul>
    </section>
  );
}



