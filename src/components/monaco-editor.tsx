
"use client";

import React, { useRef, useEffect, useState, useImperativeHandle, forwardRef } from 'react';
import type { editor } from 'monaco-editor';

interface MonacoEditorProps {
  language?: string;
  value?: string;
  onChange?: (value: string | undefined) => void;
  options?: editor.IStandaloneEditorConstructionOptions;
}

export interface MonacoEditorRef {
  trigger: (action: 'cut' | 'copy' | 'paste') => Promise<string | void>;
}

export const MonacoEditor = forwardRef<MonacoEditorRef, MonacoEditorProps>(
  ({ language = 'javascript', value = '', onChange, options }, ref) => {
    const editorRef = useRef<HTMLDivElement>(null);
    const monacoEditorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
    const [isMounted, setIsMounted] = useState(false);

    useImperativeHandle(ref, () => ({
      trigger: async (action) => {
        const editor = monacoEditorRef.current;
        if (!editor) return;

        editor.focus();

        if (action === 'copy') {
            editor.trigger('source', 'editor.action.clipboardCopyAction', null);
        } else if (action === 'cut') {
            editor.trigger('source', 'editor.action.clipboardCutAction', null);
        } else if (action === 'paste') {
            try {
                const clipboardText = await navigator.clipboard.readText();
                if (clipboardText) {
                    const selection = editor.getSelection();
                    if (selection) {
                        const newCode = editor.getModel()?.getValue().substring(0, selection.startColumn - 1) + clipboardText + editor.getModel()?.getValue().substring(selection.endColumn - 1);
                        editor.executeEdits('clipboard', [{
                            range: selection,
                            text: clipboardText,
                            forceMoveMarkers: true
                        }]);
                        return newCode;
                    }
                }
            } catch (err) {
                console.error('Failed to read clipboard contents: ', err);
            }
        }
      }
    }));

    useEffect(() => {
      setIsMounted(true);
      let monacoInstance: typeof import('monaco-editor') | null = null;

      const initMonaco = async () => {
        if (typeof window === 'undefined') return;
        const monaco = await import('monaco-editor');
        monacoInstance = monaco;

        if (editorRef.current && !monacoEditorRef.current) {
          const editorInstance = monaco.editor.create(editorRef.current, {
            value,
            language,
            ...options,
          });

          monacoEditorRef.current = editorInstance;

          editorInstance.onDidChangeModelContent(() => {
            onChange?.(editorInstance.getValue());
          });
        }
      };

      initMonaco();

      return () => {
        if (monacoEditorRef.current) {
          monacoEditorRef.current.dispose();
          monacoEditorRef.current = null;
        }
      };
    }, []);

    useEffect(() => {
      if (monacoEditorRef.current && value !== monacoEditorRef.current.getValue()) {
        const model = monacoEditorRef.current.getModel();
        if (model) {
            monacoEditorRef.current.executeEdits('source', [{
                range: model.getFullModelRange(),
                text: value
            }]);
        } else {
            monacoEditorRef.current.setValue(value);
        }
      }
    }, [value]);

    useEffect(() => {
      if (monacoEditorRef.current && monacoInstance) {
        const model = monacoEditorRef.current.getModel();
        if(model) {
            monacoInstance.editor.setModelLanguage(model, language);
        }
      }
    }, [language]);

    // A bit of a hack to get monaco instance. We need it to set the language.
    // This is because the instance is created asynchronously in the useEffect hook.
    let monacoInstance: typeof import('monaco-editor') | null = null;
    if (isMounted) {
      import('monaco-editor').then(monaco => monacoInstance = monaco);
    }

    return <div ref={editorRef} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />;
  }
);

MonacoEditor.displayName = 'MonacoEditor';
