import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { allExercises, allLessons } from '@/content/course';
import {
  PROGRESS_STORAGE_KEY,
  createEmptyProgress,
  sanitizeImportedProgress,
  type ProgressState,
} from './schema';
import {
  clearDraftsStorage,
  clearProgressStorage,
  downloadJson,
  loadDrafts,
  loadProgress,
  saveDrafts,
  saveProgress,
} from './storage';
import { useToast } from '@/components/ui/Toast';

type ImportOutcome = { ok: boolean; warnings: string[] };

type ProgressContextValue = {
  progress: ProgressState;
  drafts: Record<string, string>;
  storageWarning: string | null;
  markTheoryRead: (lessonId: string) => void;
  recordAttempt: (exerciseId: string) => void;
  markSolved: (exerciseId: string) => void;
  markSolutionViewed: (exerciseId: string) => void;
  setLastLesson: (lessonId: string) => void;
  saveExamResult: (score: number, passedTaskIds: string[]) => void;
  getDraft: (exerciseId: string, fallback: string) => string;
  updateDraft: (exerciseId: string, code: string) => void;
  exportProgress: () => void;
  importProgress: (file: File) => Promise<ImportOutcome>;
  resetProgress: () => void;
};

const ProgressContext = createContext<ProgressContextValue | null>(null);

const knownLessonIds = new Set(allLessons.map((lesson) => lesson.id));
const knownExerciseIds = new Set(allExercises.map((exercise) => exercise.id));

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { showToast } = useToast();
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress() ?? createEmptyProgress());
  const [drafts, setDrafts] = useState<Record<string, string>>(() => loadDrafts());
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const savedProgress = useRef(progress);
  const saveTimer = useRef<number | null>(null);

  useEffect(() => {
    savedProgress.current = progress;
    if (!saveProgress(progress)) {
      setStorageWarning(
        'Не удалось сохранить прогресс: браузер не разрешает localStorage или место закончилось. Прогресс живёт до закрытия вкладки.',
      );
    }
  }, [progress]);

  useEffect(() => {
    if (saveTimer.current) window.clearTimeout(saveTimer.current);
    saveTimer.current = window.setTimeout(() => {
      if (!saveDrafts(drafts)) {
        setStorageWarning(
          'Не удалось сохранить черновики кода: браузер не разрешает localStorage или место закончилось.',
        );
      }
    }, 400);
    return () => {
      if (saveTimer.current) window.clearTimeout(saveTimer.current);
    };
  }, [drafts]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== PROGRESS_STORAGE_KEY || !event.newValue) return;
      try {
        const imported = sanitizeImportedProgress(
          JSON.parse(event.newValue) as unknown,
          knownLessonIds,
          knownExerciseIds,
        ).state;
        if (imported) setProgress(imported);
      } catch {
        // повреждённые данные из другой вкладки игнорируем
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const touch = useCallback((updater: (current: ProgressState) => ProgressState) => {
    setProgress((current) => {
      const next = updater(current);
      return { ...next, updatedAt: new Date().toISOString() };
    });
  }, []);

  const markTheoryRead = useCallback(
    (lessonId: string) => {
      touch((current) => ({
        ...current,
        theory: current.theory[lessonId]
          ? current.theory
          : { ...current.theory, [lessonId]: new Date().toISOString() },
      }));
      showToast('Теория отмечена. Теперь закрепи её практикой.', 'success');
    },
    [showToast, touch],
  );

  const recordAttempt = useCallback(
    (exerciseId: string) => {
      touch((current) => {
        const previous = current.exercises[exerciseId];
        return {
          ...current,
          exercises: {
            ...current.exercises,
            [exerciseId]: {
              ...previous,
              attempts: (previous?.attempts ?? 0) + 1,
            },
          },
        };
      });
    },
    [touch],
  );

  const markSolved = useCallback(
    (exerciseId: string) => {
      touch((current) => {
        const previous = current.exercises[exerciseId];
        if (previous?.solvedAt) return current;
        return {
          ...current,
          exercises: {
            ...current.exercises,
            [exerciseId]: {
              ...previous,
              attempts: previous?.attempts ?? 1,
              solvedAt: new Date().toISOString(),
            },
          },
        };
      });
    },
    [touch],
  );

  const markSolutionViewed = useCallback(
    (exerciseId: string) => {
      touch((current) => {
        const previous = current.exercises[exerciseId];
        return {
          ...current,
          exercises: {
            ...current.exercises,
            [exerciseId]: {
              ...previous,
              attempts: previous?.attempts ?? 0,
              viewedSolution: true,
            },
          },
        };
      });
    },
    [touch],
  );

  const setLastLesson = useCallback(
    (lessonId: string) => {
      touch((current) =>
        current.lastLessonId === lessonId ? current : { ...current, lastLessonId: lessonId },
      );
    },
    [touch],
  );

  const saveExamResult = useCallback(
    (score: number, passedTaskIds: string[]) => {
      touch((current) => ({
        ...current,
        exam: {
          submittedAt: new Date().toISOString(),
          lastScore: score,
          bestScore: Math.max(current.exam.bestScore ?? 0, score),
          passedTaskIds,
        },
      }));
    },
    [touch],
  );

  const getDraft = useCallback(
    (exerciseId: string, fallback: string) => drafts[exerciseId] ?? fallback,
    [drafts],
  );

  const updateDraft = useCallback((exerciseId: string, code: string) => {
    setDrafts((current) => {
      if (current[exerciseId] === code) return current;
      const next = { ...current, [exerciseId]: code.slice(0, 100_000) };
      const keys = Object.keys(next);
      if (keys.length > 120) {
        for (const key of keys.slice(0, keys.length - 120)) delete next[key];
      }
      return next;
    });
  }, []);

  const exportProgress = useCallback(() => {
    const date = new Date().toISOString().slice(0, 10);
    downloadJson(`python-start-progress-${date}.json`, savedProgress.current);
    showToast('Прогресс скачан в JSON-файл.', 'success');
  }, [showToast]);

  const importProgress = useCallback(
    async (file: File): Promise<ImportOutcome> => {
      if (file.size > 1_000_000) {
        showToast('Файл слишком большой. Ожидается JSON до 1 МБ.', 'error');
        return { ok: false, warnings: [] };
      }
      try {
        const raw = JSON.parse(await file.text()) as unknown;
        const result = sanitizeImportedProgress(raw, knownLessonIds, knownExerciseIds);
        if (!result.state) {
          showToast('Не удалось прочитать файл прогресса.', 'error');
          return { ok: false, warnings: result.warnings };
        }
        setProgress(result.state);
        setDrafts({});
        clearDraftsStorage();
        setStorageWarning(null);
        showToast('Прогресс загружен.', 'success');
        return { ok: true, warnings: result.warnings };
      } catch {
        showToast('Файл повреждён или это не JSON.', 'error');
        return { ok: false, warnings: [] };
      }
    },
    [showToast],
  );

  const resetProgress = useCallback(() => {
    setProgress(createEmptyProgress());
    setDrafts({});
    clearProgressStorage();
    clearDraftsStorage();
    setStorageWarning(null);
    showToast('Прогресс очищен. Можно начать заново.', 'success');
  }, [showToast]);

  const value = useMemo<ProgressContextValue>(
    () => ({
      progress,
      drafts,
      storageWarning,
      markTheoryRead,
      recordAttempt,
      markSolved,
      markSolutionViewed,
      setLastLesson,
      saveExamResult,
      getDraft,
      updateDraft,
      exportProgress,
      importProgress,
      resetProgress,
    }),
    [
      progress,
      drafts,
      storageWarning,
      markTheoryRead,
      recordAttempt,
      markSolved,
      markSolutionViewed,
      setLastLesson,
      saveExamResult,
      getDraft,
      updateDraft,
      exportProgress,
      importProgress,
      resetProgress,
    ],
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const context = useContext(ProgressContext);
  if (!context) throw new Error('useProgress нужно использовать внутри ProgressProvider');
  return context;
}


