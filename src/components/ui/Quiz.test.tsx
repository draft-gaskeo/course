import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { Quiz } from './Quiz';

const quiz = {
  question: 'Сколько будет 2 + 2?',
  options: ['3', '4', '5'],
  correctIndex: 1,
  explanation: '2 + 2 = 4.',
};

describe('Quiz', () => {
  it('показывает разбор после неверного ответа и даёт попробовать снова', async () => {
    const user = userEvent.setup();
    render(<Quiz {...quiz} />);

    await user.click(screen.getByRole('button', { name: /3/ }));
    expect(screen.getByText('Пока не верно.')).toBeInTheDocument();
    expect(screen.getByText('2 + 2 = 4.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Попробовать ещё раз' }));
    await user.click(screen.getByRole('button', { name: /4/ }));
    expect(screen.getByText('Верно!')).toBeInTheDocument();
  });
});

