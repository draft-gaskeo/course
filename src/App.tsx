import { HashRouter, Route, Routes } from 'react-router-dom';
import { ProgressProvider } from '@/progress/ProgressProvider';
import { ThemeProvider } from '@/theme/ThemeProvider';
import { ToastProvider } from '@/components/ui/Toast';
import { ScrollToTop } from '@/components/layout/PageShell';
import { HomePage } from '@/pages/HomePage';
import { LessonPage } from '@/pages/LessonPage';
import { ExamPage } from '@/pages/ExamPage';
import { CheatsheetPage } from '@/pages/CheatsheetPage';
import { SandboxPage } from '@/pages/SandboxPage';
import { ProgressPage } from '@/pages/ProgressPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <ProgressProvider>
          <HashRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/lesson/:lessonId" element={<LessonPage />} />
              <Route path="/exam" element={<ExamPage />} />
              <Route path="/cheatsheet" element={<CheatsheetPage />} />
              <Route path="/sandbox" element={<SandboxPage />} />
              <Route path="/progress" element={<ProgressPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </HashRouter>
        </ProgressProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

