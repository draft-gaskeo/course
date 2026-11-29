import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CodeBlock } from '@/components/code/CodeBlock';
import { OutputConsole } from '@/components/code/OutputConsole';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { normalizeCodeIndent } from '@/lib/codeIndent';
import { pythonClient } from '@/python/client';
import type { PythonError, RunResult } from '@/python/types';

type ExampleProps = {
  code: string;
  stdin?: string;
  title?: string;
  output?: string;
  note?: string;
};

const SANDBOX_KEY = 'python-start:sandbox-code';
const SANDBOX_STDIN_KEY = 'python-start:sandbox-stdin';


export function Example({ code, stdin = '', title = 'Пример', output, note }: ExampleProps) {
  const normalizedCode = normalizeCodeIndent(code);
  const navigate = useNavigate();
  const [input, setInput] = useState(stdin);
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);
  const needsInput = stdin !== '' || /input\s*\(/.test(normalizedCode);

  async function run() {
    if (running) return;
    setRunning(true);
    setResult(null);
    try {
      const response = await pythonClient.run(normalizedCode, needsInput ? input : '');
      setResult(response);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      setResult({
        stdout: '',
        stderr: '',
        error: {
          kind: 'runtime',
          name: 'EngineError',
          message,
          traceback: message,
        } satisfies PythonError,
        timedOut: false,
        durationMs: 0,
      });
    } finally {
      setRunning(false);
    }
  }

  function openInSandbox() {
    try {
      sessionStorage.setItem(SANDBOX_KEY, normalizedCode);
      sessionStorage.setItem(SANDBOX_STDIN_KEY, needsInput ? input : '');
    } catch {
      // песочница откроется с примером по умолчанию
    }
    navigate('/sandbox');
  }

  return (
    <div className="example">
      <CodeBlock
        code={normalizedCode}
        title={title}
        actions={
          <>
            <Button
              className="code-block__run"
              size="sm"
              variant="primary"
              icon="play"
              loading={running}
              onClick={() => void run()}
            >
              Запустить
            </Button>
            <button
              type="button"
              className="code-block__sandbox"
              onClick={openInSandbox}
              title="Открыть этот код в песочнице"
            >
              <Icon name="external" size={15} />
              В песочницу
            </button>
          </>
        }
      />

      {needsInput ? (
        <label className="stdin-field">
          <span className="stdin-field__label">
            <Icon name="terminal" size={15} /> Ввод программы
          </span>
          <textarea
            className="stdin-field__input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            rows={Math.min(6, Math.max(2, input.split('\n').length))}
            spellCheck={false}
            placeholder="Каждая строка — отдельный input()"
          />
        </label>
      ) : null}

      {output ? (
        <details className="expected-output">
          <summary>Показать ожидаемый вывод</summary>
          <pre>{output}</pre>
        </details>
      ) : null}

      {note ? <p className="example__note">{note}</p> : null}

      <OutputConsole
        result={result}
        running={running}
        onCancel={() => void pythonClient.cancel()}
        emptyText="Нажми «Запустить», чтобы увидеть результат."
        label="Результат примера"
      />
    </div>
  );
}



