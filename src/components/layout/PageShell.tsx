import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { PythonStatus } from '@/components/code/PythonStatus';

export function PageShell({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`app-shell ${className}`.trim()}>
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          const main = document.getElementById('main');
          main?.scrollIntoView({ block: 'start' });
          main?.focus();
        }}
      >
        Перейти к содержимому
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="page-main">
        <div className="container python-status-slot">
          <PythonStatus />
        </div>
        {children}
      </main>
      <Footer />
    </div>
  );
}

export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    const main = document.getElementById('main');
    if (main) main.focus({ preventScroll: true });
  }, [pathname]);

  return null;
}

