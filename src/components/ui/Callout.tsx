import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

type CalloutTone = 'tip' | 'warn' | 'note' | 'important';

const config: Record<CalloutTone, { icon: IconName; title: string }> = {
  tip: { icon: 'lightbulb', title: 'Полезно' },
  warn: { icon: 'alert', title: 'Частая ошибка' },
  note: { icon: 'info', title: 'Заметка' },
  important: { icon: 'target', title: 'Запомни' },
};

export function Callout({
  tone = 'note',
  title,
  children,
}: {
  tone?: CalloutTone;
  title?: string;
  children: ReactNode;
}) {
  const current = config[tone];
  return (
    <aside className={`callout callout--${tone}`}>
      <div className="callout__icon">
        <Icon name={current.icon} size={20} />
      </div>
      <div className="callout__body">
        <p className="callout__title">{title ?? current.title}</p>
        <div className="callout__content">{children}</div>
      </div>
    </aside>
  );
}

