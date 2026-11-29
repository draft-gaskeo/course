import { Link } from 'react-router-dom';
import { PageShell } from '@/components/layout/PageShell';
import { Icon } from '@/components/ui/Icon';
import { ProgressBar } from '@/components/ui/Card';
import { modules } from '@/content/course';
import { examExercises, trainingExercises } from '@/content/exercises';
import { useProgress } from '@/progress/ProgressProvider';
import {
  getContinueLesson,
  getLessonStatus,
  getModuleStats,
  getOverallStats,
  isExerciseSolved,
} from '@/progress/selectors';

const heroCode = `n = int(input())
total = 0
slow = 0

for i in range(n):
    speed = int(input())
    total += speed
    if speed <= 40:
        slow += 1

print(round(total / n, 1))
if slow >= 2:
    print("YES")
else:
    print("NO")`;

export function HomePage() {
  const { progress } = useProgress();
  const stats = getOverallStats(modules, progress);
  const continueLesson = getContinueLesson(modules, progress);
  const courseFinished = stats.completedLessons === stats.lessons;
  const hasStarted =
    stats.solvedExercises > 0 || Object.keys(progress.theory).length > 0 || stats.percent > 0;
  const startedLabel = courseFinished ? 'К итоговой' : hasStarted ? 'Продолжить' : 'Начать курс';

  return (
    <PageShell>
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow eyebrow--hero">
              <span className="eyebrow__dot" aria-hidden="true" />
              Курс для 9 класса · подготовка к ОГЭ
            </p>
            <h1>
              От первой строки до задачи <em>про камеры</em>
            </h1>
            <p className="hero__lead">
              Шестнадцать коротких уроков, запускаемые примеры и задачи с проверкой — без видео
              и лишней теории. Только Python, который нужен для экзаменационного задания.
            </p>
            <div className="hero__actions">
              <Link
                to={
                  courseFinished
                    ? '/exam'
                    : continueLesson
                      ? `/lesson/${continueLesson.id}`
                      : '/lesson/01-first-program'
                }
                className="btn btn--primary btn--lg"
              >
                <Icon name={courseFinished ? 'award' : 'play'} size={18} /> {startedLabel}
              </Link>
              <Link to="/cheatsheet" className="btn btn--secondary btn--lg">
                <Icon name="book" size={18} /> Шпаргалка
              </Link>
            </div>
            <p className="hero__note">
              <Icon name="lock" size={14} /> Код выполняется в браузере. Прогресс хранится только
              на этом устройстве.
            </p>
            <ul className="hero__facts">
              <li>
                <Icon name="book" size={16} /> 16 уроков
              </li>
              <li>
                <Icon name="check" size={16} /> {trainingExercises.length} заданий
              </li>
              <li>
                <Icon name="award" size={16} /> {examExercises.length} заданий итоговой
              </li>
            </ul>
          </div>

          <div className="hero__visual" aria-hidden="true">
            <div className="hero-sticker">
              <Icon name="spark" size={15} /> Python запускается прямо здесь
            </div>
            <div className="hero-window">
              <div className="hero-window__bar">
                <span />
                <span />
                <span />
                <em>solution.py</em>
              </div>
              <pre className="hero-window__code">{heroCode}</pre>
            </div>
            <div className="hero-output">
              <div className="hero-output__bar">
                <Icon name="terminal" size={14} /> результат
              </div>
              <div className="hero-output__body">
                <span>52.5</span>
                <span className="ok">YES</span>
                <span className="muted">проверено · 4 теста</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="home-stats" aria-label="Твой прогресс">
          <div className="home-stat">
            <strong>{stats.percent}%</strong>
            <span>курса пройдено</span>
          </div>
          <div className="home-stat">
            <strong>
              {stats.completedLessons} / {stats.lessons}
            </strong>
            <span>уроков завершено</span>
          </div>
          <div className="home-stat">
            <strong>
              {stats.solvedExercises} / {stats.exercises}
            </strong>
            <span>задач решено</span>
          </div>
          <div className="home-stat">
            <strong>
              {progress.exam.bestScore ?? 0} / {examExercises.length}
            </strong>
            <span>лучший результат экзамена</span>
          </div>
        </div>

        <div className="home-continue">
          <div className="home-continue__text">
            <span className="home-continue__icon">
              <Icon name={hasStarted ? 'compass' : 'spark'} size={19} />
            </span>
            <div>
              <strong>
                {courseFinished ? 'Курс завершён' : hasStarted ? 'Следующий шаг' : 'Начни с первой программы'}
              </strong>
              <span>
                {courseFinished
                  ? 'Все уроки и задания позади — проверь себя на итоговой работе.'
                  : continueLesson
                    ? `${continueLesson.number} · ${continueLesson.title}`
                    : 'Курс завершён — можно переходить к итоговой работе.'}
              </span>
            </div>
          </div>
          <Link
            to={courseFinished ? '/exam' : continueLesson ? `/lesson/${continueLesson.id}` : '/exam'}
            className="btn btn--primary"
          >
            {courseFinished ? 'К итоговой' : 'Продолжить'} <Icon name="arrow-right" size={17} />
          </Link>
        </div>
      </div>

      <section className="section course-path">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Программа</p>
              <h2>Семь модулей без лишнего</h2>
            </div>
            <p>
              Каждый урок — короткая теория, запускаемые примеры и задания. Следующий шаг
              открывается без замков: учись в своём темпе.
            </p>
          </div>

          <div className="path-grid">
            {modules.map((module, moduleIndex) => {
              const moduleStats = getModuleStats(module, progress);
              return (
                <section className="module-card" key={module.id}>
                  <div className="module-card__head">
                    <span className="module-card__num">{String(moduleIndex + 1).padStart(2, '0')}</span>
                    <div className="module-card__title">
                      <h3>{module.title}</h3>
                      <p>{module.description}</p>
                    </div>
                    <span className="module-card__percent">{moduleStats.percent}%</span>
                  </div>
                  <div className="module-card__progress">
                    <ProgressBar
                      value={moduleStats.percent}
                      size="sm"
                      label={`Прогресс модуля ${module.title}`}
                    />
                  </div>
                  <ul className="module-card__lessons">
                    {module.lessons.map((lesson) => {
                      const status = getLessonStatus(lesson, progress);
                      const solved = lesson.exercises.filter((exercise) =>
                        isExerciseSolved(progress, exercise.id),
                      ).length;
                      return (
                        <li key={lesson.id}>
                          <Link
                            to={`/lesson/${lesson.id}`}
                            className={`module-lesson module-lesson--${status}`}
                          >
                            <span className="module-lesson__status" aria-hidden="true">
                              {status === 'completed' ? <Icon name="check" size={12} /> : lesson.number}
                            </span>
                            <span className="module-lesson__text">{lesson.title}</span>
                            <span className="module-lesson__meta">
                              {solved}/{lesson.exercises.length} · {lesson.durationMin} мин
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Как это работает</p>
              <h2>Три привычки, которые доведут до результата</h2>
            </div>
          </div>
          <div className="how-grid">
            <article className="how-card">
              <span className="how-card__icon">
                <Icon name="book" size={20} />
              </span>
              <h3>Читай и запускай</h3>
              <p>
                В каждом уроке есть готовые примеры. Нажми «Запустить», поменяй числа и посмотри,
                что изменится. Так теория становится понятной.
              </p>
            </article>
            <article className="how-card">
              <span className="how-card__icon">
                <Icon name="target" size={20} />
              </span>
              <h3>Решай по одной задаче</h3>
              <p>
                Начни с подсказки, а не с ответа. Проверка покажет, какой тест не прошёл, — это
                и есть следующая подсказка.
              </p>
            </article>
            <article className="how-card">
              <span className="how-card__icon">
                <Icon name="award" size={20} />
              </span>
              <h3>Дойди до экзамена</h3>
              <p>
                В конце — три задачи, включая задачу про камеры. Результат сохранится, и можно
                будет перерешать без потери прогресса.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="exam-cta">
            <div className="exam-cta__copy">
              <p className="eyebrow">Финальная проверка</p>
              <h2>Готова проверить себя?</h2>
              <p>
                Итоговая работа состоит из трёх задач: средняя скорость с условием, кратные числа и
                максимум. Без таймера и блокировок — можно вернуться и перерешать.
              </p>
            </div>
            <div className="exam-cta__actions">
              <Link to="/exam" className="btn btn--primary btn--lg">
                <Icon name="award" size={18} /> К итоговой
              </Link>
              <Link to="/sandbox" className="btn btn--secondary btn--lg">
                <Icon name="terminal" size={18} /> Песочница
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}




