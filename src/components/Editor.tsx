import { useMemo, useCallback, useRef, useEffect } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import { languages } from "@codemirror/language-data";
import { EditorView } from "@codemirror/view";
import { lightTheme, darkTheme, hermesTheme, vscodeTheme, catppuccinTheme } from "../lib/codemirror-theme";
import type { Theme } from "../types";

interface EditorProps {
  value: string;
  onChange: (value: string) => void;
  theme: Theme;
  onCursorChange: (line: number) => void;
  scrollToLine: number;
}

export function Editor({ value, onChange, theme, onCursorChange, scrollToLine }: EditorProps) {
  const viewRef = useRef<EditorView | null>(null);

  const extensions = useMemo(
    () => [
      markdown({ base: markdownLanguage, codeLanguages: languages }),
      EditorView.lineWrapping,
      EditorView.updateListener.of((update) => {
        if (update.selectionSet) {
          const line = update.state.doc.lineAt(update.state.selection.main.head);
          onCursorChange(line.number);
        }
      }),
    ],
    [onCursorChange]
  );

  const themeExtensions = useMemo(() => {
    switch (theme) {
      case "dark": return darkTheme;
      case "hermes": return hermesTheme;
      case "vscode": return vscodeTheme;
      case "catppuccin": return catppuccinTheme;
      default: return lightTheme;
    }
  }, [theme]);

  // 预览区点击时，编辑器滚动到对应行
  useEffect(() => {
    if (!viewRef.current || scrollToLine <= 0) return;
    const view = viewRef.current;
    const doc = view.state.doc;
    if (scrollToLine > doc.lines) return;
    const line = doc.line(scrollToLine);
    view.dispatch({
      effects: EditorView.scrollIntoView(line.from, { y: "start", yMargin: 50 }),
      selection: { anchor: line.from },
    });
  }, [scrollToLine]);

  const handleCreateEditor = useCallback((view: EditorView) => {
    viewRef.current = view;
  }, []);

  return (
    <div className="h-full overflow-hidden" style={{ background: "var(--editor-bg)" }}>
      <CodeMirror
        value={value}
        onChange={onChange}
        extensions={extensions}
        theme={themeExtensions}
        height="100%"
        onCreateEditor={handleCreateEditor}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLineGutter: true,
          highlightActiveLine: true,
          foldGutter: false,
          dropCursor: true,
          indentOnInput: true,
          bracketMatching: true,
          closeBrackets: true,
          autocompletion: false,
          rectangularSelection: true,
          crosshairCursor: false,
          highlightSelectionMatches: false,
        }}
      />
    </div>
  );
}
