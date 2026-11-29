import { useState } from 'react';
import type { QuizData } from '@/content/types';
import { Icon } from '@/components/ui/Icon';
import { normalizeCodeIndent } from '@/lib/codeIndent';

export function Quiz({
  question,
  code,
  options,
  correctIndex,
  explanation,
}: QuizData) {
  const [selected, setSelected] = useState<number | null>(null);
  const normalizedCode = code ? normalizeCodeIndent(code) : null;
  const answered = selected !== null;
  const correct = selected === correctIndex;

  return (
    <div className="quiz">
      <div className="quiz__head">
        <span className="quiz__eyebrow">
          <Icon name="lightbulb" size={16} /> Проверь себя
        </span>
        <p className="quiz__question">{question}</p>
        {normalizedCode ? (
          <pre className="quiz__code">
            <code>{normalizedCode}</code>
          </pre>
        ) : null}
      </div>
      <div className="quiz__options" role="group" aria-label={question}>
        {options.map((option, index) => {
          const isSelected = selected === index;
          const state = isSelected ? (index === correctIndex ? 'correct' : 'wrong') : '';
          return (
            <button
              key={option}
              type="button"
              className={`quiz__option ${state}`.trim()}
              aria-pressed={isSelected}
              onClick={() => setSelected(index)}
              disabled={answered && correct}
            >
              <span className="quiz__letter">{String.fromCharCode(65 + index)}</span>
              <span>{option}</span>
              {isSelected ? (
                <Icon name={index === correctIndex ? 'check' : 'close'} size={18} />
              ) : null}
            </button>
          );
        })}
      </div>
      {answered ? (
        <div className={`quiz__feedback ${correct ? 'quiz__feedback--ok' : 'quiz__feedback--bad'}`} aria-live="polite">
          <strong>{correct ? 'Верно!' : 'Пока не верно.'}</strong>
          <p>{explanation}</p>
          {!correct ? (
            <button type="button" className="quiz__retry" onClick={() => setSelected(null)}>
              Попробовать ещё раз
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}


