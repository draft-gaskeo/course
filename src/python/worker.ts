import { PYTHON_HELPER } from './helper';
import type { PythonError } from './types';

export type WorkerRequest =
  | { id: number; type: 'init'; indexURL: string }
  | { id: number; type: 'run'; code: string; stdin: string };

export type WorkerResponse =
  | { id: number; type: 'ready' }
  | {
      id: number;
      type: 'result';
      stdout: string;
      stderr: string;
      error: PythonError | null;
      durationMs: number;
      variables: Record<string, string | number | boolean | null>;
    }
  | { id: number; type: 'error'; message: string };

type LoadPyodide = (options: Record<string, unknown>) => Promise<PyodideLike>;

type PyodideLike = {
  runPython: (code: string) => unknown;
  globals: {
    get: (name: string) => unknown;
  };
};

let pyodide: PyodideLike | null = null;
let initPromise: Promise<void> | null = null;
let currentIndexURL = '';

async function init(indexURL: string): Promise<void> {
  if (indexURL) currentIndexURL = indexURL;
  if (pyodide) return;
  if (!initPromise) {
    initPromise = (async () => {
      const moduleUrl = `${currentIndexURL.replace(/\/?$/, '/')}pyodide.js`;
      const module = (await import(/* @vite-ignore */ moduleUrl)) as { loadPyodide: LoadPyodide };
      pyodide = await module.loadPyodide({
        indexURL: currentIndexURL.replace(/\/?$/, '/'),
        stdout: () => undefined,
        stderr: () => undefined,
      });
      pyodide.runPython(PYTHON_HELPER);
    })().catch((error: unknown) => {
      initPromise = null;
      throw error;
    });
  }
  await initPromise;
}

async function run(code: string, stdin: string) {
  if (!pyodide) throw new Error('Python ещё не загружен.');
  const started = performance.now();
  const runUser = pyodide.globals.get('run_user') as
    | ((code: string, stdin: string) => string)
    | undefined;
  if (!runUser) throw new Error('Не удалось подготовить среду Python.');

  try {
    const raw = runUser(code, stdin);
    const parsed = JSON.parse(raw) as {
      stdout: string;
      stderr: string;
      error: PythonError | null;
      variables: Record<string, string | number | boolean | null>;
    };
    return {
      ...parsed,
      durationMs: Math.round(performance.now() - started),
    };
  } finally {
    if (runUser && typeof (runUser as unknown as { destroy?: () => void }).destroy === 'function') {
      (runUser as unknown as { destroy: () => void }).destroy();
    }
  }
}

self.onmessage = async (event: MessageEvent<WorkerRequest>) => {
  const message = event.data;
  try {
    if (message.type === 'init') {
      await init(message.indexURL);
      self.postMessage({ id: message.id, type: 'ready' } satisfies WorkerResponse);
      return;
    }

    if (message.type === 'run') {
      await init(currentIndexURL);
      const result = await run(message.code, message.stdin);
      self.postMessage({
        id: message.id,
        type: 'result',
        ...result,
      } satisfies WorkerResponse);
    }
  } catch (error) {
    const text = error instanceof Error ? error.message : String(error);
    self.postMessage({ id: message.id, type: 'error', message: text } satisfies WorkerResponse);
  }
};


