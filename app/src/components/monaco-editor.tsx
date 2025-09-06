
"use client";

import React, { forwardRef } from 'react';
import dynamic from 'next/dynamic';
import type { EditorProps, Monaco } from '@monaco-editor/react';

// Dynamically import the Monaco Editor to ensure it's only loaded on the client side.
const MonacoEditorComponent = dynamic(() => import('@monaco-editor/react').then(mod => mod.default), {
  ssr: false,
  loading: () => <div style={{ color: '#888', padding: '1rem' }}>Loading Editor...</div>,
});

export interface MonacoEditorRef {
  trigger: (action: 'cut' | 'copy' | 'paste') => void;
  editor: any; // Allow access to the editor instance
}

interface CustomMonacoEditorProps extends EditorProps {
  // We can add custom props here if needed in the future
}

export const MonacoEditor = forwardRef<MonacoEditorRef, CustomMonacoEditorProps>(
  (props, ref) => {
    return <MonacoEditorComponent {...props} editorRef={ref} />;
  }
);

MonacoEditor.displayName = 'MonacoEditor';
