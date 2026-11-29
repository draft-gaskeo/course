export const PROGRESS_VERSION = 1;
export const PROGRESS_STORAGE_KEY = 'python-start:progress:v1';
export const DRAFTS_STORAGE_KEY = 'python-start:drafts:v1';
export const THEME_STORAGE_KEY = 'python-start:theme';

export type ExerciseProgress = {
  attempts: number;
  solvedAt?: string;
  viewedSolution?: boolean;
};

export type ExamProgress = {
  submittedAt?: string;
  bestScore?: number;
  lastScore?: number;
  passedTaskIds?: string[];
};

export type ProgressState = {
  version: 1;
  startedAt: string;
  updatedAt: string;
  lastLessonId?: string;
  theory: Record<string, string>;
  exercises: Record<string, ExerciseProgress>;
  exam: ExamProgress;
};

export function createEmptyProgress(now = new Date()): ProgressState {
  const iso = now.toISOString();
  return {
    version: PROGRESS_VERSION,
    startedAt: iso,
    updatedAt: iso,
    theory: {},
    exercises: {},
    exam: {},
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isIsoDate(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  const timestamp = Date.parse(value);
  return Number.isFinite(timestamp);
}

function readStringRecord(value: unknown): Record<string, string> {
  if (!isRecord(value)) return {};
  const result: Record<string, string> = {};
  for (const [key, entry] of Object.entries(value)) {
    if (isIsoDate(entry)) result[key] = entry;
  }
  return result;
}

function readExerciseProgress(value: unknown): Record<string, ExerciseProgress> {
  if (!isRecord(value)) return {};
  const result: Record<string, ExerciseProgress> = {};
  for (const [key, entry] of Object.entries(value)) {
    if (!isRecord(entry)) continue;
    const attempts = typeof entry.attempts === 'number' && entry.attempts >= 0 ? entry.attempts : 0;
    const item: ExerciseProgress = { attempts: Math.floor(attempts) };
    if (isIsoDate(entry.solvedAt)) item.solvedAt = entry.solvedAt;
    if (entry.viewedSolution === true) item.viewedSolution = true;
    result[key] = item;
  }
  return result;
}

function readExamProgress(value: unknown): ExamProgress {
  if (!isRecord(value)) return {};
  const result: ExamProgress = {};
  if (isIsoDate(value.submittedAt)) result.submittedAt = value.submittedAt;
  if (typeof value.bestScore === 'number' && value.bestScore >= 0) {
    result.bestScore = Math.min(3, Math.floor(value.bestScore));
  }
  if (typeof value.lastScore === 'number' && value.lastScore >= 0) {
    result.lastScore = Math.min(3, Math.floor(value.lastScore));
  }
  if (Array.isArray(value.passedTaskIds)) {
    result.passedTaskIds = value.passedTaskIds.filter(
      (entry): entry is string => typeof entry === 'string',
    );
  }
  return result;
}

export function isProgressState(value: unknown): value is ProgressState {
  if (!isRecord(value)) return false;
  return (
    value.version === PROGRESS_VERSION &&
    isIsoDate(value.startedAt) &&
    isIsoDate(value.updatedAt) &&
    (value.lastLessonId === undefined || typeof value.lastLessonId === 'string') &&
    isRecord(value.theory) &&
    isRecord(value.exercises) &&
    isRecord(value.exam)
  );
}

export function parseProgress(raw: string | null): ProgressState | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    return isProgressState(parsed)
      ? {
          ...parsed,
          theory: readStringRecord(parsed.theory),
          exercises: readExerciseProgress(parsed.exercises),
          exam: readExamProgress(parsed.exam),
        }
      : null;
  } catch {
    return null;
  }
}

export type ImportResult = {
  state: ProgressState | null;
  warnings: string[];
};

export function sanitizeImportedProgress(
  value: unknown,
  knownLessonIds: Set<string>,
  knownExerciseIds: Set<string>,
): ImportResult {
  const warnings: string[] = [];
  if (!isProgressState(value)) {
    return { state: null, warnings: ['Файл не похож на сохранённый прогресс этого курса.'] };
  }

  const theory: Record<string, string> = {};
  for (const [lessonId, date] of Object.entries(value.theory)) {
    if (knownLessonIds.has(lessonId) && isIsoDate(date)) theory[lessonId] = date;
    else warnings.push(`Пропущен неизвестный урок: ${lessonId}`);
  }

  const exercises: Record<string, ExerciseProgress> = {};
  for (const [exerciseId, entry] of Object.entries(readExerciseProgress(value.exercises))) {
    if (knownExerciseIds.has(exerciseId)) exercises[exerciseId] = entry;
    else warnings.push(`Пропущено неизвестное задание: ${exerciseId}`);
  }

  const lastLessonId =
    value.lastLessonId && knownLessonIds.has(value.lastLessonId)
      ? value.lastLessonId
      : undefined;

  return {
    state: {
      version: PROGRESS_VERSION,
      startedAt: value.startedAt,
      updatedAt: value.updatedAt,
      ...(lastLessonId ? { lastLessonId } : {}),
      theory,
      exercises,
      exam: readExamProgress(value.exam),
    },
    warnings,
  };
}

