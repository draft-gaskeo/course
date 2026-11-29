import { useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { PageShell } from '@/components/layout/PageShell';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { Icon } from '@/components/ui/Icon';
import { ProgressBar } from '@/components/ui/Card';
import { useToast } from '@/components/ui/Toast';
import { modules, allLessons, examExercises, getLessonById } from '@/content/course';
import { useProgress } from '@/progress/ProgressProvider';
import {
  getModuleStats,
  getOverallStats,
  isExerciseSolved,
} from '@/progress/selectors';
import { useTheme, type ThemeMode } from '@/theme/ThemeProvider';

const themeOptions: { value: ThemeMode; label: string }[] = [
  { value: 'light', label: 'Светлая' },
  { value: 'dark', label: 'Тёмная' },
  { value: 'system', label: 'Как в системе' },
];

export function ProgressPage() {
  const { progress, storageWarning, exportProgress, importProgress, resetProgress } = useProgress();
  const { mode, setMode } = useTheme();
  const { showToast } = useToast();
  const stats = getOverallStats(modules, progress);
  const [resetOpen, setResetOpen] = useState(false);
  const [pendingFile, setPendingFile] = useState<File | null>(null);
  const [importOpen, setImportOpen] = useState(false);
  const [importWarnings, setImportWarnings] = useState<string[]>([]);
  const fileRef = useRef<HTMLInputElement>(null);
  const lastLesson = progress.lastLessonId ? getLessonById(progress.lastLessonId) : null;

  function chooseFile(file: File | undefined) {
    if (!file) return;
    setPendingFile(file);
    setImportOpen(true);
  }

  async function confirmImport() {
    if (!pendingFile) return;
    const result = await importProgress(pendingFile);
    setImportWarnings(result.warnings);
    setImportOpen(false);
    setPendingFile(null);
    if (fileRef.current) fileRef.current.value = '';
  }

  function confirmReset() {
    resetProgress();
    setResetOpen(false);
    showToast('Начинаем с чистого листа.', 'success');
  }

  return (
    <PageShell>
      <div className="container progress-page">
        <header className="progress-head">
          <p className="eyebrow">Личный кабинет</p>
          <h1>Мой прогресс</h1>
          <p>
            Всё хранится локально в этом браузере. Можно скачать прогресс в файл и перенести на
            другое устройство.
          </p>
        </header>

        {storageWarning ? (
          <div className="warning-banner" role="alert">
            <Icon name="alert" size={18} />
            <span>{storageWarning}</span>
          </div>
        ) : null}

        {importWarnings.length > 0 ? (
          <div className="warning-banner" role="status">
            <Icon name="info" size={18} />
            <span>
              Импорт завершён с замечаниями: {importWarnings.join('; ')}.
            </span>
          </div>
        ) : null}

        <div className="progress-grid">
          <div className="stack">
            <section className="progress-panel">
              <h2>Общий результат</h2>
              <div className="progress-big">
                <div
                  className="progress-big__ring"
                  style={{ '--value': `${stats.percent * 3.6}deg` } as CSSProperties}
                >
                  <span>{stats.percent}%</span>
                </div>
                <div>
                  <strong>
                    {stats.completedLessons} из {stats.lessons} уроков завершено
                  </strong>
                  <p>
                    Решено {stats.solvedExercises} из {stats.exercises} тренировочных заданий.
                    {lastLesson ? ` Последний открытый урок: ${lastLesson.title}.` : ''}
                  </p>
                </div>
              </div>
              <div className="stats-list">
                <div className="stats-row">
                  <span>Теория отмечена</span>
                  <strong>
                    {Object.keys(progress.theory).length} / {allLessons.length}
                  </strong>
                </div>
                <div className="stats-row">
                  <span>Итоговая работа</span>
                  <strong>
                    {progress.exam.bestScore ?? 0} / {examExercises.length} лучший результат
                  </strong>
                </div>
                <div className="stats-row">
                  <span>Попыток проверки</span>
                  <strong>
                    {Object.values(progress.exercises).reduce(
                      (sum, exercise) => sum + exercise.attempts,
                      0,
                    )}
                  </strong>
                </div>
              </div>
            </section>

            <section className="progress-panel">
              <h2>По модулям</h2>
              <div className="stack" style={{ gap: 14 }}>
                {modules.map((module, index) => {
                  const moduleStats = getModuleStats(module, progress);
                  return (
                    <div key={module.id}>
                      <div className="row" style={{ justifyContent: 'space-between' }}>
                        <span className="small">
                          <strong>
                            {String(index + 1).padStart(2, '0')} · {module.title}
                          </strong>
                        </span>
                        <span className="small muted">
                          {moduleStats.completedLessons} / {moduleStats.lessons} уроков
                        </span>
                      </div>
                      <ProgressBar
                        value={moduleStats.percent}
                        size="sm"
                        label={`Прогресс модуля ${module.title}`}
                      />
                      <div className="settings-actions">
                        {module.lessons.map((lesson) => {
                          const solved = lesson.exercises.filter((exercise) =>
                            isExerciseSolved(progress, exercise.id),
                          ).length;
                          return (
                            <Link
                              key={lesson.id}
                              to={`/lesson/${lesson.id}`}
                              className="badge badge--neutral"
                              style={{ textDecoration: 'none' }}
                            >
                              {lesson.number} · {solved}/{lesson.exercises.length}
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          <div className="stack">
            <section className="progress-panel">
              <h2>Тема оформления</h2>
              <div className="settings-group">
                <p>Выбери, как удобнее читать и писать код.</p>
                <div className="segmented" role="group" aria-label="Тема оформления">
                  {themeOptions.map((option) => (
                    <button
                      key={option.value}
                      type="button"
                      className={mode === option.value ? 'is-active' : ''}
                      aria-pressed={mode === option.value}
                      onClick={() => setMode(option.value)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="settings-group">
                <h3>Где хранится прогресс</h3>
                <p>
                  В localStorage этого браузера. Очистка данных сайта или режим инкогнито удалят
                  прогресс. Скачивай файл, если хочешь сохранить его надёжнее.
                </p>
              </div>
            </section>

            <section className="progress-panel">
              <h2>Перенос прогресса</h2>
              <div className="settings-actions">
                <Button icon="download" onClick={exportProgress}>
                  Скачать JSON
                </Button>
                <label className="btn btn--secondary file-button">
                  <Icon name="upload" size={18} /> Загрузить JSON
                  <input
                    ref={fileRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={(event) => chooseFile(event.target.files?.[0])}
                  />
                </label>
              </div>
              <p className="small muted" style={{ marginTop: 10 }}>
                Импорт заменит текущий прогресс. Файл проверяется: неизвестные уроки и задания
                будут пропущены.
              </p>
            </section>

            <section className="progress-panel">
              <h2>Сброс</h2>
              <p className="small muted">
                Удалить отметки теории, решения, черновики и результат экзамена. Тема останется.
              </p>
              <div className="settings-actions">
                <Button variant="danger" icon="trash" onClick={() => setResetOpen(true)}>
                  Сбросить прогресс
                </Button>
              </div>
            </section>
          </div>
        </div>
      </div>

      <Dialog
        open={resetOpen}
        title="Сбросить весь прогресс?"
        onClose={() => setResetOpen(false)}
        confirmLabel="Да, сбросить"
        tone="danger"
        onConfirm={confirmReset}
      >
        <p>
          Это удалит отметки теории, все решения, черновики кода и результаты экзамена. Отменить
          действие нельзя.
        </p>
      </Dialog>

      <Dialog
        open={importOpen}
        title="Заменить прогресс?"
        onClose={() => {
          setImportOpen(false);
          setPendingFile(null);
          if (fileRef.current) fileRef.current.value = '';
        }}
        confirmLabel="Загрузить"
        onConfirm={() => void confirmImport()}
      >
        <p>
          Файл <strong>{pendingFile?.name}</strong> заменит текущий прогресс. Если это не тот файл,
          нажми «Отмена».
        </p>
      </Dialog>
    </PageShell>
  );
}


