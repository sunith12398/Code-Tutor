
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

        const selection = editor.getSelection();
        const model = editor.getModel();

        // If no text is selected, select all text for copy/cut operations.
        const noSelection = selection?.isEmpty();

        if ((action === 'copy' || action === 'cut') && noSelection && model) {
            editor.setSelection(model.getFullModelRange());
        }

        if (action === 'copy') {
            editor.trigger('source', 'editor.action.clipboardCopyAction', null);
        } else if (action === 'cut') {
            editor.trigger('source', 'editor.action.clipboardCutAction', null);
        } else if (action === 'paste') {
            try {
                const clipboardText = await navigator.clipboard.readText();
                if (clipboardText) {
                    const currentSelection = editor.getSelection(); // Re-get selection in case it was changed
                    if (currentSelection) {
                        editor.executeEdits('clipboard', [{
                            range: currentSelection,
                            text: clipboardText,
                            forceMoveMarkers: true
                        }]);
                        // onChange?.(editor.getValue()); // This is handled by the event listener
                    }
                }
            } catch (err) {
                console.error('Failed to read clipboard contents: ', err);
            }
        }
        
        // If we selected all for copy/cut, reset selection to original position
        if ((action === 'copy' || action === 'cut') && noSelection && selection) {
            setTimeout(() => editor.setSelection(selection), 100);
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
        const setModelLanguage = async () => {
            if (monacoEditorRef.current) {
                const monaco = await import('monaco-editor');
                const model = monacoEditorRef.current.getModel();
                if(model) {
                    monaco.editor.setModelLanguage(model, language);
                }
            }
        };
        setModelLanguage();
    }, [language]);
    
    return <div ref={editorRef} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }} />;
  }
);

MonacoEditor.displayName = 'MonacoEditor';
