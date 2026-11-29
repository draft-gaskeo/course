import { compareOutput } from '@/lib/output';
import type {
  EngineStatus,
  PythonError,
  RunResult,
  TestCase,
  TestResult,
} from './types';

type PendingRequest = {
  resolve: (value: unknown) => void;
  reject: (reason: unknown) => void;
  timer: ReturnType<typeof setTimeout>;
};

type WorkerResultMessage = {
  id: number;
  type: 'result';
  stdout: string;
  stderr: string;
  error: PythonError | null;
  durationMs: number;
  variables: Record<string, string | number | boolean | null>;
};

type WorkerReadyMessage = { id: number; type: 'ready' };
type WorkerErrorMessage = { id: number; type: 'error'; message: string };

class PythonTimeoutError extends Error {
  constructor() {
    super('timeout');
    this.name = 'PythonTimeoutError';
  }
}

export class PythonCanceledError extends Error {
  constructor() {
    super('Запуск остановлен.');
    this.name = 'PythonCanceledError';
  }
}

function makeTimeoutError(seconds: number): PythonError {
  return {
    kind: 'runtime',
    name: 'TimeoutError',
    message: `Программа выполнялась дольше ${seconds} секунд и была остановлена. Проверь, не зациклился ли while.`,
    traceback: '',
  };
}

class PythonClient {
  private worker: Worker | null = null;
  private readyPromise: Promise<void> | null = null;
  private pending = new Map<number, PendingRequest>();
  private lastId = 0;
  private status: EngineStatus = 'idle';
  private statusError: string | null = null;
  private listeners = new Set<() => void>();
  private queue: Promise<unknown> = Promise.resolve();

  getStatus = (): EngineStatus => this.status;
  getStatusError = (): string | null => this.statusError;

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  private setStatus(status: EngineStatus, error: string | null = null) {
    this.status = status;
    this.statusError = error;
    for (const listener of this.listeners) listener();
  }

  private baseURL(): string {
    return new URL('pyodide/', document.baseURI).href;
  }

  private createWorker() {
    if (typeof WebAssembly === 'undefined') {
      throw new Error('Браузер не поддерживает WebAssembly, поэтому Python не может запуститься.');
    }

    const worker = new Worker(new URL('./worker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = (event: MessageEvent<WorkerReadyMessage | WorkerResultMessage | WorkerErrorMessage>) => {
      this.handleMessage(event.data);
    };
    worker.onerror = (event) => {
      this.failAll(new Error(event.message || 'Ошибка загрузки Python.'));
      this.killWorker();
      this.setStatus('error', 'Не удалось загрузить Python. Проверь соединение и обнови страницу.');
    };
    worker.onmessageerror = () => {
      this.failAll(new Error('Не удалось прочитать ответ от Python.'));
    };
    this.worker = worker;
    return worker;
  }

  private handleMessage(message: WorkerReadyMessage | WorkerResultMessage | WorkerErrorMessage) {
    const pending = this.pending.get(message.id);
    if (!pending) return;
    clearTimeout(pending.timer);
    this.pending.delete(message.id);

    if (message.type === 'error') {
      pending.reject(new Error(message.message));
      return;
    }
    if (message.type === 'ready') {
      pending.resolve(undefined);
      return;
    }
    pending.resolve(message);
  }

  private failAll(reason: unknown) {
    for (const [, pending] of this.pending) {
      clearTimeout(pending.timer);
      pending.reject(reason);
    }
    this.pending.clear();
  }

  private killWorker() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
    }
    this.readyPromise = null;
  }

  private request<T>(
    payload: { type: 'init'; indexURL: string } | { type: 'run'; code: string; stdin: string },
    timeoutMs: number,
  ): Promise<T> {
    const worker = this.worker;
    if (!worker) return Promise.reject(new Error('Python не запущен.'));
    const id = ++this.lastId;

    return new Promise<T>((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new PythonTimeoutError());
        this.failAll(new PythonTimeoutError());
        this.killWorker();
        this.setStatus('idle');
      }, timeoutMs);

      this.pending.set(id, {
        resolve: resolve as (value: unknown) => void,
        reject,
        timer,
      });
      worker.postMessage({ id, ...payload });
    });
  }

  async ensureReady(): Promise<void> {
    if (this.status === 'ready' && this.worker) return;
    if (this.readyPromise) return this.readyPromise;
    if (this.status === 'error') {
      this.killWorker();
      this.setStatus('idle');
    }

    this.setStatus('loading');
    this.readyPromise = (async () => {
      this.createWorker();
      await this.request<void>({ type: 'init', indexURL: this.baseURL() }, 60_000);
      this.setStatus('ready');
    })()
      .catch((error: unknown) => {
        const message = error instanceof Error ? error.message : String(error);
        this.killWorker();
        this.setStatus('error', message);
        throw error;
      })
      .finally(() => {
        if (this.status !== 'ready') this.readyPromise = null;
      });

    return this.readyPromise;
  }

  private enqueue<T>(operation: () => Promise<T>): Promise<T> {
    const result = this.queue.then(operation, operation);
    this.queue = result.then(
      () => undefined,
      () => undefined,
    );
    return result;
  }

  run(code: string, stdin = '', timeoutMs = 5_000): Promise<RunResult> {
    return this.enqueue(() => this.runInternal(code, stdin, timeoutMs));
  }

  private async runInternal(code: string, stdin: string, timeoutMs: number): Promise<RunResult> {
    await this.ensureReady();
    try {
      const result = await this.request<WorkerResultMessage>(
        { type: 'run', code, stdin },
        timeoutMs,
      );
      return {
        stdout: result.stdout,
        stderr: result.stderr,
        error: result.error,
        timedOut: false,
        durationMs: result.durationMs,
        variables: result.variables,
      };
    } catch (error) {
      if (error instanceof PythonTimeoutError) {
        return {
          stdout: '',
          stderr: '',
          error: makeTimeoutError(Math.round(timeoutMs / 1000)),
          timedOut: true,
          durationMs: timeoutMs,
        };
      }
      throw error;
    }
  }

  runTests(
    code: string,
    tests: TestCase[],
    onProgress?: (done: number, total: number) => void,
    timeoutMs = 5_000,
  ): Promise<TestResult[]> {
    return this.enqueue(async () => {
      const results: TestResult[] = [];
      for (let index = 0; index < tests.length; index += 1) {
        const test = tests[index];
        if (!test) continue;
        const result = await this.runInternal(code, test.stdin, timeoutMs);
        const passed =
          !result.timedOut &&
          !result.error &&
          compareOutput(result.stdout, test.expectedStdout);

        results.push({
          index,
          name: test.name ?? `Тест ${index + 1}`,
          passed,
          stdin: test.stdin,
          expected: test.expectedStdout,
          actual: result.stdout,
          stderr: result.stderr,
          error: result.error,
          timedOut: result.timedOut,
          durationMs: result.durationMs,
          variables: result.variables,
        });
        onProgress?.(index + 1, tests.length);

        if (result.timedOut) {
          for (let rest = index + 1; rest < tests.length; rest += 1) {
            const notRun = tests[rest];
            if (!notRun) continue;
            results.push({
              index: rest,
              name: notRun.name ?? `Тест ${rest + 1}`,
              passed: false,
              stdin: notRun.stdin,
              expected: notRun.expectedStdout,
              actual: '',
              stderr: '',
              error: {
                kind: 'runtime',
                name: 'NotRunError',
                message: 'Тест не выполнен: предыдущая программа была остановлена по таймауту.',
                traceback: '',
              },
              timedOut: false,
              durationMs: 0,
            });
          }
          onProgress?.(tests.length, tests.length);
          break;
        }
      }
      return results;
    });
  }

  async cancel(): Promise<void> {
    this.failAll(new PythonCanceledError());
    this.killWorker();
    this.setStatus('idle');
    this.queue = Promise.resolve();
  }

  reset(): void {
    this.failAll(new Error('Python перезапущен.'));
    this.killWorker();
    this.setStatus('idle');
    this.queue = Promise.resolve();
  }
}

export const pythonClient = new PythonClient();


