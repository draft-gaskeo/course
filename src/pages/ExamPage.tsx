import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageShell } from '@/components/layout/PageShell';
import { ExerciseCard } from '@/components/exercise/ExerciseCard';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { useToast } from '@/components/ui/Toast';
import { examExercises } from '@/content/course';
import { useProgress } from '@/progress/ProgressProvider';
import { isExerciseSolved } from '@/progress/selectors';

export function ExamPage() {
  const { progress, saveExamResult } = useProgress();
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(() => Boolean(progress.exam.submittedAt));
  const passedIds = useMemo(
    () => examExercises.filter((exercise) => isExerciseSolved(progress, exercise.id)).map((exercise) => exercise.id),
    [progress],
  );
  const score = passedIds.length;
  const bestScore = progress.exam.bestScore ?? 0;
  const total = examExercises.length;

  function submit() {
    saveExamResult(score, passedIds);
    setSubmitted(true);
    showToast(`Работа сдана: ${score} из ${total}.`, score === total ? 'success' : 'info');
    document.getElementById('exam-result')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <PageShell>
      <div className="container exam-page">
        <header className="exam-hero">
          <div className="exam-hero__copy">
            <p className="eyebrow">Итоговая работа</p>
            <h1>Итоговые задачи — как на экзамене</h1>
            <p>
              Здесь нет таймера и блокировки. Реши задачи по одной, проверь каждую и сдай работу,
              когда будешь готова. Детали тестов откроются только после сдачи.
            </p>
          </div>
          <div className="exam-score" aria-label={`Текущий результат ${score} из ${total}`}>
            <strong>
              {score} / {total}
            </strong>
            <span>решено сейчас</span>
          </div>
        </header>

        <div className="exam-info">
          <div>
            <strong>Без таймера</strong>
            <span>Рекомендуем 45 минут, но время не ограничено.</span>
          </div>
          <div>
            <strong>Можно перерешать</strong>
            <span>Лучший результат сохраняется в прогрессе.</span>
          </div>
          <div>
            <strong>Тесты скрыты</strong>
            <span>После сдачи появится разбор каждого теста.</span>
          </div>
        </div>

        {examExercises.map((exercise, index) => (
          <ExerciseCard
            key={exercise.id}
            exercise={exercise}
            number={index + 1}
            hideTestDetails={!submitted}
            hideAssistance={!submitted}
          />
        ))}

        <div className="exam-submit">
          <div>
            <p>
              Сейчас решено {score} из {total}. Проверь, что каждая задача отмечена как «Решено»,
              и сдай работу.
            </p>
            {bestScore > 0 ? <p>Лучший результат прошлых попыток: {bestScore} из {total}.</p> : null}
          </div>
          <div className="row">
            <Button variant="primary" icon="award" onClick={submit}>
              {submitted ? 'Сдать ещё раз' : 'Сдать работу'}
            </Button>
            <Link to="/" className="btn btn--ghost">
              На главную
            </Link>
          </div>
        </div>

        {submitted ? (
          <div className="exam-result" id="exam-result">
            <h2>
              {score === total
                ? 'Отлично: всё решено!'
                : score >= 2
                  ? 'Хороший результат!'
                  : 'Есть над чем поработать'}
            </h2>
            <p>
              Результат: {score} из {total}. Детали тестов и разборы теперь видны в карточках выше.
              Можно вернуться к урокам или перерешать задачи.
            </p>
            <div className="settings-actions">
              <Link to="/progress" className="btn btn--secondary">
                <Icon name="target" size={17} /> Мой прогресс
              </Link>
              <Link to="/cheatsheet" className="btn btn--ghost">
                <Icon name="book" size={17} /> Повторить шпаргалку
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </PageShell>
  );
}




