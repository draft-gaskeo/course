import { Link } from 'react-router-dom';
import { PageShell } from '@/components/layout/PageShell';
import { Icon } from '@/components/ui/Icon';

export function NotFoundPage() {
  return (
    <PageShell>
      <div className="container notfound">
        <div>
          <p className="notfound__code">404</p>
          <h1>Такой страницы нет</h1>
          <p>
            Возможно, ссылка устарела или в адресе опечатка. Вернись к карте курса — там все уроки.
          </p>
          <Link to="/" className="btn btn--primary">
            <Icon name="arrow-left" size={17} /> На главную
          </Link>
        </div>
      </div>
    </PageShell>
  );
}

