import { pythonClient } from '@/python/client';
import { usePythonStatus, usePythonStatusError } from '@/python/usePython';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';

export function PythonStatus() {
  const status = usePythonStatus();
  const error = usePythonStatusError();

  if (status === 'loading') {
    return (
      <div className="python-status python-status--loading" role="status">
        <span className="spinner" aria-hidden="true" />
        <div>
          <strong>Загружаем Python…</strong>
          <p>Это примерно 10–14 МБ. Загрузка происходит один раз, потом браузер её запомнит.</p>
        </div>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="python-status python-status--error" role="alert">
        <Icon name="alert" size={20} />
        <div>
          <strong>Python не запустился</strong>
          <p>
            {error ??
              'Проверь, что сайт открыт по http://, а папка pyodide лежит рядом с index.html. Затем попробуй ещё раз.'}
          </p>
          <Button
            size="sm"
            icon="refresh"
            onClick={() => {
              pythonClient.reset();
              void pythonClient.ensureReady().catch(() => undefined);
            }}
          >
            Попробовать снова
          </Button>
        </div>
      </div>
    );
  }

  return null;
}

