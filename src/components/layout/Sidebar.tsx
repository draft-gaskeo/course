import { Link, NavLink } from 'react-router-dom';
import type { Module } from '@/content/types';
import { useProgress } from '@/progress/ProgressProvider';
import {
  getLessonStatus,
  getModuleStats,
  isExerciseSolved,
} from '@/progress/selectors';
import { ProgressBar } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';

export function Sidebar({
  modules,
  currentLessonId,
}: {
  modules: Module[];
  currentLessonId?: string;
}) {
  const { progress } = useProgress();

  return (
    <aside className="course-sidebar" aria-label="Программа курса">
      <div className="course-sidebar__head">
        <Link to="/" className="course-sidebar__back">
          <Icon name="arrow-left" size={16} /> К карте курса
        </Link>
        <p className="course-sidebar__title">Программа</p>
      </div>
      <div className="course-sidebar__modules">
        {modules.map((module, moduleIndex) => {
          const stats = getModuleStats(module, progress);
          return (
            <section className="sidebar-module" key={module.id}>
              <div className="sidebar-module__head">
                <span className="sidebar-module__num">{String(moduleIndex + 1).padStart(2, '0')}</span>
                <div className="sidebar-module__title">
                  <strong>{module.shortTitle}</strong>
                  <span>
                    {stats.completedLessons} / {stats.lessons}
                  </span>
                </div>
              </div>
              <ProgressBar value={stats.percent} size="sm" label={`Прогресс модуля ${module.title}`} />
              <ul className="sidebar-lessons">
                {module.lessons.map((lesson) => {
                  const status = getLessonStatus(lesson, progress);
                  const solved = lesson.exercises.filter((exercise) =>
                    isExerciseSolved(progress, exercise.id),
                  ).length;
                  return (
                    <li key={lesson.id}>
                      <NavLink
                        to={`/lesson/${lesson.id}`}
                        className={({ isActive }) =>
                          `sidebar-lesson ${isActive ? 'is-active' : ''} sidebar-lesson--${status}`
                        }
                        aria-current={currentLessonId === lesson.id ? 'page' : undefined}
                      >
                        <span className="sidebar-lesson__marker" aria-hidden="true">
                          {status === 'completed' ? (
                            <Icon name="check" size={13} />
                          ) : (
                            lesson.number
                          )}
                        </span>
                        <span className="sidebar-lesson__text">
                          <span>{lesson.title}</span>
                          <small>
                            {solved} / {lesson.exercises.length} заданий
                          </small>
                        </span>
                      </NavLink>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </aside>
  );
}

