import hljs from 'highlight.js/lib/core';
import python from 'highlight.js/lib/languages/python';
import 'highlight.js/styles/github-dark.css';
import { useState, type ReactNode } from 'react';
import { Icon } from '@/components/ui/Icon';

hljs.registerLanguage('python', python);

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

type CodeBlockProps = {
  code: string;
  title?: string;
  actions?: ReactNode;
  language?: 'python' | 'text';
  copyable?: boolean;
};

export function CodeBlock({
  code,
  title,
  actions,
  language = 'python',
  copyable = true,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const highlighted =
    language === 'python'
      ? hljs.highlight(code, { language: 'python' }).value
      : escapeHtml(code);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="code-block">
      <div className="code-block__bar">
        <span className="code-block__label">
          <Icon name="code" size={15} />
          {title ?? 'Python'}
        </span>
        <span className="code-block__actions">
          {actions}
          {copyable ? (
            <button
              type="button"
              className="code-block__copy"
              onClick={() => void copy()}
              aria-label="Скопировать код"
            >
              <Icon name={copied ? 'check' : 'copy'} size={15} />
              {copied ? 'Скопировано' : 'Копировать'}
            </button>
          ) : null}
        </span>
      </div>
      <pre className="code-block__pre">
        <code
          className={`hljs language-${language}`}
          dangerouslySetInnerHTML={{ __html: highlighted }}
        />
      </pre>
    </div>
  );
}

