import React from 'react';
import Editor, { useMonaco } from '@monaco-editor/react';
import { useEffect } from 'react';

interface CodeEditorProps {
    value: string;
    onChange: (value: string) => void;
    height?: string;
    readOnly?: boolean;
    language?: string;
}

const CodeEditor: React.FC<CodeEditorProps> = ({
    value,
    onChange,
    height = '400px',
    readOnly = false,
    language = 'java',
}) => {
    const monaco = useMonaco();

    useEffect(() => {
        if (monaco) {
            monaco.editor.defineTheme('zorvyn-dark', {
                base: 'vs-dark',
                inherit: true,
                rules: [
                    { token: 'comment', foreground: '6272A4', fontStyle: 'italic' },
                    { token: 'keyword', foreground: 'FF79C6', fontStyle: 'bold' },
                    { token: 'identifier', foreground: '8BE9FD' },
                    { token: 'string', foreground: 'F1FA8C' },
                    { token: 'number', foreground: 'BD93F9' },
                    { token: 'type', foreground: '00D9A3', fontStyle: 'bold' }, // Teal for types
                ],
                colors: {
                    'editor.background': '#0A162800', // Transparent background
                    'editor.foreground': '#F8F8F2',
                    'editor.lineHighlightBackground': '#1A2942',
                    'editorCursor.foreground': '#00D9A3',
                    'editorIndentGuide.background': '#1E293B',
                    'editorIndentGuide.activeBackground': '#00D9A3',
                },
            });
            monaco.editor.setTheme('zorvyn-dark');
        }
    }, [monaco]);

    const handleEditorChange = (value: string | undefined) => {
        onChange(value || '');
    };

    return (
        <div className="border border-accent/30 rounded-lg overflow-hidden bg-primary-light/30 backdrop-blur-sm">
            <Editor
                height={height}
                language={language}
                value={value}
                onChange={handleEditorChange}
                theme="zorvyn-dark"
                options={{
                    readOnly,
                    minimap: { enabled: false },
                    fontSize: 14,
                    lineNumbers: 'on',
                    scrollBeyondLastLine: false,
                    automaticLayout: true,
                    tabSize: 4,
                    wordWrap: 'on',
                    formatOnPaste: true,
                    formatOnType: true,
                    padding: { top: 16, bottom: 16 },
                    fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
                    scrollbar: {
                        verticalScrollbarSize: 8,
                        horizontalScrollbarSize: 8,
                        useShadows: false,
                    },
                    renderLineHighlight: 'all',
                }}
            />
        </div>
    );
};

export default CodeEditor;
