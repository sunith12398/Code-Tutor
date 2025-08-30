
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
  trigger: (action: 'cut' | 'copy' | 'paste') => void;
}

export const MonacoEditor = forwardRef<MonacoEditorRef, MonacoEditorProps>(
  ({ language = 'javascript', value = '', onChange, options }, ref) => {
    const editorRef = useRef<HTMLDivElement>(null);
    const monacoEditorRef = useRef<editor.IStandaloneCodeEditor | null>(null);
    const [isMounted, setIsMounted] = useState(false);

    useImperativeHandle(ref, () => ({
      trigger: (action) => {
        monacoEditorRef.current?.focus();
        document.execCommand(action);
      }
    }));

    useEffect(() => {
      setIsMounted(true);
      let monacoInstance: typeof import('monaco-editor') | null = null;

      const initMonaco = async () => {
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
        monacoEditorRef.current.setValue(value);
      }
    }, [value]);

    useEffect(() => {
      if (monacoEditorRef.current && monacoInstance) {
        monacoInstance.editor.setModelLanguage(monacoEditorRef.current.getModel()!, language);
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
