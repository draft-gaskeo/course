import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { modules } from '@/content/course';
import { useProgress } from '@/progress/ProgressProvider';
import { getOverallStats } from '@/progress/selectors';
import { useTheme } from '@/theme/ThemeProvider';
import { Icon } from '@/components/ui/Icon';

export function Header() {
  const { progress } = useProgress();
  const { resolved, toggle } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const stats = getOverallStats(modules, progress);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link to="/" className="brand" aria-label="Python-старт — на главную">
          <span className="brand__mark" aria-hidden="true">
            <svg viewBox="0 0 32 32" width="30" height="30">
              <rect width="32" height="32" rx="9" fill="var(--primary)" />
              <path
                d="M12 9 6 16l6 7M20 9l6 7-6 7"
                fill="none"
                stroke="var(--primary-text)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="brand__text">
            <strong>Python-старт</strong>
            <span>курс до экзаменационной задачи</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label="Основная навигация">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'is-active' : '')}>
            Курс
          </NavLink>
          <NavLink to="/cheatsheet" className={({ isActive }) => (isActive ? 'is-active' : '')}>
            Шпаргалка
          </NavLink>
          <NavLink to="/sandbox" className={({ isActive }) => (isActive ? 'is-active' : '')}>
            Песочница
          </NavLink>
        </nav>

        <div className="header-actions">
          <Link to="/progress" className="progress-chip" aria-label={`Прогресс: решено ${stats.solvedExercises} из ${stats.exercises}`}>
            <span className="progress-chip__ring" style={{ '--value': `${stats.percent * 3.6}deg` } as React.CSSProperties}>
              <span>{stats.percent}%</span>
            </span>
            <span className="progress-chip__text">
              <strong>{stats.solvedExercises}</strong> / {stats.exercises} задач
            </span>
          </Link>

          <button
            type="button"
            className="icon-button theme-toggle"
            onClick={toggle}
            aria-label={resolved === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'}
            title={resolved === 'dark' ? 'Светлая тема' : 'Тёмная тема'}
          >
            <Icon name={resolved === 'dark' ? 'sun' : 'moon'} size={19} />
          </button>

          <button
            type="button"
            className="icon-button mobile-menu-button"
            aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={22} />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Меню сайта">
          <nav className="mobile-menu__nav" aria-label="Мобильная навигация">
            <NavLink to="/" end onClick={() => setMenuOpen(false)}>
              <Icon name="book" size={18} /> Курс
            </NavLink>
            <NavLink to="/cheatsheet" onClick={() => setMenuOpen(false)}>
              <Icon name="code" size={18} /> Шпаргалка
            </NavLink>
            <NavLink to="/sandbox" onClick={() => setMenuOpen(false)}>
              <Icon name="terminal" size={18} /> Песочница
            </NavLink>
            <NavLink to="/progress" onClick={() => setMenuOpen(false)}>
              <Icon name="target" size={18} /> Мой прогресс
            </NavLink>
            <NavLink to="/exam" onClick={() => setMenuOpen(false)}>
              <Icon name="award" size={18} /> Итоговая работа
            </NavLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

