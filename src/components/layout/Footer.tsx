import { Link } from 'react-router-dom';
import { Icon } from '@/components/ui/Icon';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div>
          <p className="site-footer__brand">
            <Icon name="code" size={16} /> Python-старт
          </p>
          <p className="site-footer__note">
            Курс работает полностью в браузере: без сервера, аккаунтов и отправки кода.
            Прогресс хранится только на этом устройстве.
          </p>
        </div>
        <nav className="site-footer__nav" aria-label="Дополнительные ссылки">
          <Link to="/cheatsheet">Шпаргалка</Link>
          <Link to="/sandbox">Песочница</Link>
          <Link to="/progress">Прогресс и настройки</Link>
          <Link to="/exam">Итоговая работа</Link>
        </nav>
      </div>
    </footer>
  );
}

