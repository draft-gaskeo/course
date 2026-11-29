export type PythonErrorKind = 'syntax' | 'runtime' | 'limit';

export type PythonError = {
  kind: PythonErrorKind;
  name: string;
  message: string;
  line?: number;
  traceback: string;
};

export type RunResult = {
  stdout: string;
  stderr: string;
  error: PythonError | null;
  timedOut: boolean;
  durationMs: number;
  variables?: Record<string, string | number | boolean | null>;
};

export type TestCase = {
  name?: string;
  stdin: string;
  expectedStdout: string;
  hidden?: boolean;
};

export type TestResult = {
  index: number;
  name: string;
  passed: boolean;
  stdin: string;
  expected: string;
  actual: string;
  stderr: string;
  error: PythonError | null;
  timedOut: boolean;
  durationMs: number;
  variables?: Record<string, string | number | boolean | null>;
};

export type EngineStatus = 'idle' | 'loading' | 'ready' | 'error';

