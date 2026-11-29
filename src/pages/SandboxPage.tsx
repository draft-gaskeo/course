import { useEffect, useState } from 'react';
import { PageShell } from '@/components/layout/PageShell';
import { CodeEditor } from '@/components/code/CodeEditor';
import { OutputConsole } from '@/components/code/OutputConsole';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { pythonClient, PythonCanceledError } from '@/python/client';
import type { RunResult } from '@/python/types';

const SANDBOX_KEY = 'python-start:sandbox-code';
const SANDBOX_STDIN_KEY = 'python-start:sandbox-stdin';

const examples = [
  {
    title: 'Привет, мир',
    code: 'print("Привет, мир!")',
    stdin: '',
  },
  {
    title: 'Средняя скорость',
    code: `n = int(input())\ntotal = 0\nfor i in range(n):\n    total += int(input())\nprint(round(total / n, 1))`,
    stdin: '3\n10\n20\n30',
  },
  {
    title: 'Камеры',
    code: `n = int(input())\ntotal = 0\nslow = 0\nfor i in range(n):\n    speed = int(input())\n    total += speed\n    if speed <= 40:\n        slow += 1\nprint(round(total / n, 1))\nprint("YES" if slow >= 2 else "NO")`,
    stdin: '4\n60\n40\n80\n30',
  },
];

function readInitial(key: string, fallback: string): string {
  try {
    return sessionStorage.getItem(key) ?? localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

export function SandboxPage() {
  const [code, setCode] = useState(() =>
    readInitial(SANDBOX_KEY, examples[0]?.code ?? 'print("Привет!")'),
  );
  const [stdin, setStdin] = useState(() => readInitial(SANDBOX_STDIN_KEY, ''));
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    // Пример из урока передаётся один раз; дальше живёт обычный черновик.
    try {
      sessionStorage.removeItem(SANDBOX_KEY);
      sessionStorage.removeItem(SANDBOX_STDIN_KEY);
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(SANDBOX_KEY, code);
    } catch {
      // ignore
    }
  }, [code]);

  useEffect(() => {
    try {
      localStorage.setItem(SANDBOX_STDIN_KEY, stdin);
    } catch {
      // ignore
    }
  }, [stdin]);

  async function run() {
    if (running) return;
    setRunning(true);
    setResult(null);
    try {
      const response = await pythonClient.run(code, stdin);
      setResult(response);
    } catch (error) {
      if (error instanceof PythonCanceledError) {
        setResult(null);
      } else {
        const message = error instanceof Error ? error.message : String(error);
        setResult({
          stdout: '',
          stderr: '',
          error: { kind: 'runtime', name: 'EngineError', message, traceback: message },
          timedOut: false,
          durationMs: 0,
        });
      }
    } finally {
      setRunning(false);
    }
  }

  function loadExample(example: (typeof examples)[number]) {
    setCode(example.code);
    setStdin(example.stdin);
    setResult(null);
  }

  return (
    <PageShell>
      <div className="container sandbox-page">
        <header className="sandbox-head">
          <div>
            <p className="eyebrow">Свободная практика</p>
            <h1>Песочница</h1>
            <p>
              Пиши любой код, экспериментируй с числами и вводом. Здесь нет проверки и оценок —
              только ты и Python.
            </p>
          </div>
          <Button variant="ghost" icon="reset" onClick={() => loadExample(examples[0]!)}>
            К примеру
          </Button>
        </header>

        <div className="sandbox-grid">
          <div className="sandbox-main">
            <div className="workspace__label">
              <span>
                <Icon name="code" size={16} /> Редактор
              </span>
              <span className="workspace__hint">Ctrl+Enter — запустить</span>
            </div>
            <CodeEditor
              value={code}
              onChange={setCode}
              onRun={() => void run()}
              ariaLabel="Редактор песочницы"
              minHeight={320}
            />
            <label className="stdin-field">
              <span className="stdin-field__label">
                <Icon name="terminal" size={15} /> Ввод программы
              </span>
              <textarea
                className="stdin-field__input"
                value={stdin}
                onChange={(event) => setStdin(event.target.value)}
                rows={5}
                spellCheck={false}
                placeholder="Каждая строка — отдельный input()"
              />
            </label>
            <div className="exercise__actions">
              <Button variant="primary" icon="play" loading={running} onClick={() => void run()}>
                Запустить
              </Button>
              {running ? (
                <Button variant="ghost" icon="close" onClick={() => void pythonClient.cancel()}>
                  Остановить
                </Button>
              ) : null}
            </div>
            <OutputConsole
              result={result}
              running={running}
              onCancel={() => void pythonClient.cancel()}
              emptyText="Напиши код и нажми «Запустить»."
              label="Вывод песочницы"
            />
          </div>

          <aside className="sandbox-side">
            <div className="sandbox-examples">
              <h2>Примеры для экспериментов</h2>
              {examples.map((example) => (
                <button key={example.title} type="button" onClick={() => loadExample(example)}>
                  {example.title}
                </button>
              ))}
            </div>
            <div className="sandbox-examples">
              <h2>Что попробовать</h2>
              <p className="small muted" style={{ lineHeight: 1.6 }}>
                Поменяй числа, убери <code>int()</code> и посмотри на ошибку, добавь ещё один{' '}
                <code>print()</code>. Ошибки здесь ничего не ломают.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </PageShell>
  );
}





