import type { RunResult } from '@/python/types';
import { explainPythonError } from '@/python/errors';
import { Icon } from '@/components/ui/Icon';

type OutputConsoleProps = {
  result: RunResult | null;
  running?: boolean;
  onCancel?: () => void;
  emptyText?: string;
  label?: string;
};

export function OutputConsole({
  result,
  running = false,
  onCancel,
  emptyText = 'Здесь появится вывод программы.',
  label = 'Вывод программы',
}: OutputConsoleProps) {
  return (
    <section className="output" aria-label={label}>
      <div className="output__bar">
        <span className="output__title">
          <Icon name="terminal" size={16} />
          {label}
        </span>
        {running ? (
          <button type="button" className="output__cancel" onClick={onCancel}>
            Остановить
          </button>
        ) : (
          <span className="output__hint" aria-live="polite">
            {result && result.durationMs > 0 ? `${result.durationMs} мс` : ''}
          </span>
        )}
      </div>

      <div className="output__body" aria-live="polite">
        {running ? (
          <p className="output__muted">
            <span className="spinner" aria-hidden="true" /> Выполняем программу…
          </p>
        ) : null}

        {!running && !result ? <p className="output__muted">{emptyText}</p> : null}

        {!running && result ? (
          <>
            {result.error ? (
              <ErrorBlock error={result.error} />
            ) : null}
            {result.stdout ? (
              <pre className="output__stdout">{result.stdout}</pre>
            ) : result.error ? null : (
              <p className="output__muted">Программа ничего не вывела. Не хватает print()?</p>
            )}
            {result.stderr ? (
              <div className="output__stderr">
                <span className="output__label">stderr</span>
                <pre>{result.stderr}</pre>
              </div>
            ) : null}
          </>
        ) : null}
      </div>
    </section>
  );
}

function ErrorBlock({ error }: { error: NonNullable<RunResult['error']> }) {
  const explanation = explainPythonError(error);
  return (
    <div className="output__error">
      <div className="output__error-title">
        <Icon name="alert" size={18} />
        <strong>{explanation.title}</strong>
        {error.line ? <span className="output__error-line">строка {error.line}</span> : null}
      </div>
      <p>{explanation.hint}</p>
      <details className="output__traceback">
        <summary>Показать технический текст ошибки</summary>
        <pre>{error.traceback || `${error.name}: ${error.message}`}</pre>
      </details>
    </div>
  );
}

