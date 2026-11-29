import { indentUnit } from '@codemirror/language';
import { EditorState } from '@codemirror/state';
import { oneDark } from '@codemirror/theme-one-dark';
import { EditorView, keymap, placeholder as placeholderExtension } from '@codemirror/view';
import { basicSetup } from 'codemirror';
import { python } from '@codemirror/lang-python';
import { indentWithTab } from '@codemirror/commands';
import { useEffect, useRef } from 'react';

type CodeEditorProps = {
  value: string;
  onChange: (value: string) => void;
  onRun?: () => void;
  ariaLabel?: string;
  placeholder?: string;
  minHeight?: number;
  readOnly?: boolean;
};

export function CodeEditor({
  value,
  onChange,
  onRun,
  ariaLabel = 'Редактор Python-кода',
  placeholder = 'Напиши код здесь…',
  minHeight = 220,
  readOnly = false,
}: CodeEditorProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const initialValue = useRef(value);
  const onChangeRef = useRef(onChange);
  const onRunRef = useRef(onRun);

  useEffect(() => {
    onChangeRef.current = onChange;
  }, [onChange]);

  useEffect(() => {
    onRunRef.current = onRun;
  }, [onRun]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const state = EditorState.create({
      doc: initialValue.current,
      extensions: [
        basicSetup,
        python(),
        oneDark,
        indentUnit.of('    '),
        EditorState.tabSize.of(4),
        EditorView.lineWrapping,
        placeholderExtension(placeholder),
        keymap.of([
          indentWithTab,
          {
            key: 'Mod-Enter',
            run: () => {
              onRunRef.current?.();
              return true;
            },
          },
        ]),
        EditorView.contentAttributes.of({
          'aria-label': ariaLabel,
          spellcheck: 'false',
          autocapitalize: 'off',
          autocomplete: 'off',
        }),
        EditorView.editable.of(!readOnly),
        EditorView.updateListener.of((update) => {
          if (update.docChanged) onChangeRef.current(update.state.doc.toString());
        }),
        EditorView.theme({
          '&': {
            fontSize: '14px',
            backgroundColor: 'var(--code-bg)',
            color: 'var(--code-ink)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            minHeight: `${minHeight}px`,
          },
          '.cm-scroller': {
            fontFamily: 'var(--font-mono)',
            lineHeight: '1.65',
            overflow: 'auto',
          },
          '.cm-content': {
            padding: '14px 0',
            caretColor: 'var(--accent)',
          },
          '.cm-gutters': {
            backgroundColor: 'var(--code-bg)',
            color: '#697386',
            border: 'none',
            paddingLeft: '6px',
          },
          '.cm-activeLine': { backgroundColor: 'rgba(255,255,255,.04)' },
          '.cm-activeLineGutter': { backgroundColor: 'rgba(255,255,255,.04)' },
          '.cm-selectionBackground, ::selection': { backgroundColor: 'rgba(139,166,255,.25)' },
          '.cm-tooltip': { backgroundColor: '#1f2937', color: '#f9fafb' },
          '.cm-placeholder': { color: '#6b7280' },
        }),
      ],
    });

    const view = new EditorView({ state, parent: host });
    viewRef.current = view;
    return () => {
      view.destroy();
      viewRef.current = null;
    };
    // Редактор создаётся один раз; внешние значения синхронизируются ниже.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;
    const current = view.state.doc.toString();
    if (current === value) return;
    view.dispatch({
      changes: { from: 0, to: current.length, insert: value },
      selection: { anchor: Math.min(view.state.selection.main.anchor, value.length) },
    });
  }, [value]);

  return <div className="code-editor" ref={hostRef} />;
}

