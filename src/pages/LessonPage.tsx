import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { MDXProvider } from '@mdx-js/react';
import type { MDXComponents } from 'mdx/types';
import { PageShell } from '@/components/layout/PageShell';
import { Sidebar } from '@/components/layout/Sidebar';
import { ExerciseCard } from '@/components/exercise/ExerciseCard';
import { Callout } from '@/components/ui/Callout';
import { Example } from '@/components/code/Example';
import { Quiz } from '@/components/ui/Quiz';
import { Figure } from '@/components/figures/Figures';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { modules, getModuleByLessonId } from '@/content/course';
import type { Lesson } from '@/content/types';
import { useProgress } from '@/progress/ProgressProvider';
import {
  getNextLesson,
  getPreviousLesson,
  isExerciseSolved,
  isTheoryRead,
} from '@/progress/selectors';
import { NotFoundPage } from './NotFoundPage';

const mdxComponents = {
  Callout,
  Example,
  Quiz,
  Figure,
} satisfies MDXComponents;

export function LessonPage() {
  const { lessonId } = useParams();
  const lesson = modules.flatMap((module) => module.lessons).find((item) => item.id === lessonId);
  if (!lesson) return <NotFoundPage />;
  return <LessonView lesson={lesson} />;
}

function LessonView({ lesson }: { lesson: Lesson }) {
  const { progress, markTheoryRead, setLastLesson } = useProgress();
  const module = getModuleByLessonId(lesson.id);
  const theoryRead = isTheoryRead(progress, lesson.id);
  const solvedCount = lesson.exercises.filter((exercise) =>
    isExerciseSolved(progress, exercise.id),
  ).length;
  const allSolved = solvedCount === lesson.exercises.length;
  const completed = theoryRead && allSolved;
  const previous = getPreviousLesson(modules, lesson.id);
  const next = getNextLesson(modules, lesson.id);

  useEffect(() => {
    setLastLesson(lesson.id);
  }, [lesson.id, setLastLesson]);

  function markAndScroll() {
    markTheoryRead(lesson.id);
    document.getElementById('practice')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <PageShell>
      <div className="container lesson-shell">
        <Sidebar modules={modules} currentLessonId={lesson.id} />
        <article className="lesson">
          <details className="mobile-program">
            <summary>
              <span>
                <Icon name="book" size={16} /> Программа курса
              </span>
              <Icon name="chevron-down" size={18} />
            </summary>
            <ul className="mobile-program__list">
              {modules.flatMap((moduleItem) =>
                moduleItem.lessons.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={`/lesson/${item.id}`}
                      className={item.id === lesson.id ? 'is-active' : ''}
                    >
                      <span>{item.number}</span> {item.title}
                    </Link>
                  </li>
                )),
              )}
            </ul>
          </details>

          <nav className="breadcrumbs" aria-label="Хлебные крошки">
            <Link to="/">Курс</Link>
            <span aria-hidden="true">/</span>
            {module ? <span>{module.title}</span> : null}
            <span aria-hidden="true">/</span>
            <span>{lesson.number}</span>
          </nav>

          <header className="lesson__header">
            <p className="lesson__module">
              <Icon name="compass" size={15} /> Модуль {module?.title ?? ''} · Урок {lesson.number}
            </p>
            <h1>{lesson.title}</h1>
            <p className="lesson__summary">{lesson.summary}</p>
            <div className="lesson__meta">
              <span>
                <Icon name="clock" size={15} /> {lesson.durationMin} минут
              </span>
              <span>
                <Icon name="check" size={15} /> {lesson.exercises.length} заданий
              </span>
              <span>
                <Icon name={completed ? 'award' : 'book'} size={15} />
                {completed ? 'Урок пройден' : theoryRead ? 'Теория изучена' : 'Теория впереди'}
              </span>
            </div>
            <div className="lesson__goals">
              <h2>
                <Icon name="target" size={15} /> К концу урока ты сможешь
              </h2>
              <ul>
                {lesson.goals.map((goal) => (
                  <li key={goal}>
                    <Icon name="check" size={14} /> {goal}
                  </li>
                ))}
              </ul>
            </div>
          </header>

          <div className="lesson__theory">
            <div className="prose">
              <MDXProvider components={mdxComponents}>
                <lesson.Theory />
              </MDXProvider>
            </div>
          </div>

          <div className="lesson__complete">
            <div>
              <strong>{theoryRead ? 'Теория изучена' : 'Всё понятно?'}</strong>
              <p>
                {theoryRead
                  ? 'Теперь закрепи теорию практикой. Задания проверяются автоматически.'
                  : 'Отметь теорию и переходи к заданиям — так прогресс сохранится.'}
              </p>
            </div>
            {theoryRead ? (
              <Button
                variant="secondary"
                iconRight="arrow-right"
                onClick={() =>
                  document
                    .getElementById('practice')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
              >
                К практике
              </Button>
            ) : (
              <Button variant="primary" icon="arrow-right" onClick={markAndScroll}>
                Я изучил теорию
              </Button>
            )}
          </div>

          <section className="lesson__practice" id="practice">
            <div className="lesson__practice-head">
              <div>
                <p className="eyebrow">Практика</p>
                <h2>Закрепи материал</h2>
                <p>
                  Запускай код на своём вводе, затем проверяй на тестах. Ошибки — часть процесса.
                </p>
              </div>
              <span className="lesson__practice-count">
                {solvedCount} / {lesson.exercises.length} решено
              </span>
            </div>

            {lesson.exercises.map((exercise, index) => (
              <ExerciseCard
                key={exercise.id}
                exercise={exercise}
                number={index + 1}
              />
            ))}

            {completed ? (
              <div className="lesson-complete-card">
                <span className="lesson-complete-card__icon">
                  <Icon name="check" size={20} />
                </span>
                <div>
                  <strong>Урок пройден</strong>
                  <p>Теория и все задания позади. Можно идти дальше.</p>
                </div>
                {next ? (
                  <Link to={`/lesson/${next.id}`} className="btn btn--primary">
                    Следующий урок <Icon name="arrow-right" size={17} />
                  </Link>
                ) : (
                  <Link to="/exam" className="btn btn--primary">
                    К итоговой <Icon name="award" size={17} />
                  </Link>
                )}
              </div>
            ) : allSolved && !theoryRead ? (
              <div className="lesson-complete-card">
                <span className="lesson-complete-card__icon">
                  <Icon name="spark" size={20} />
                </span>
                <div>
                  <strong>Все задания решены</strong>
                  <p>Осталось отметить теорию — и урок будет завершён.</p>
                </div>
              </div>
            ) : null}
          </section>

          <nav className="lesson-pager" aria-label="Переход между уроками">
            {previous ? (
              <Link to={`/lesson/${previous.id}`} className="lesson-pager__link">
                <Icon name="arrow-left" size={17} />
                <span>
                  <span className="lesson-pager__label">Назад</span>
                  <span className="lesson-pager__title">{previous.title}</span>
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link to={`/lesson/${next.id}`} className="lesson-pager__link lesson-pager__link--next">
                <span>
                  <span className="lesson-pager__label">Дальше</span>
                  <span className="lesson-pager__title">{next.title}</span>
                </span>
                <Icon name="arrow-right" size={17} />
              </Link>
            ) : (
              <Link to="/exam" className="lesson-pager__link lesson-pager__link--next">
                <span>
                  <span className="lesson-pager__label">Финал</span>
                  <span className="lesson-pager__title">Итоговая работа</span>
                </span>
                <Icon name="award" size={17} />
              </Link>
            )}
          </nav>
        </article>
      </div>
    </PageShell>
  );
}


