import { useMemo } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import { languages } from "@codemirror/language-data";
import { EditorView } from "@codemirror/view";
import { lightTheme, darkTheme } from "../lib/codemirror-theme";
import type { Theme } from "../types";

interface EditorProps {
  value: string;
  onChange: (value: string) => void;
  theme: Theme;
}

export function Editor({ value, onChange, theme }: EditorProps) {
  const extensions = useMemo(
    () => [
      markdown({ base: markdownLanguage, codeLanguages: languages }),
      EditorView.lineWrapping,
    ],
    []
  );

  const themeExtensions = useMemo(
    () => (theme === "dark" ? darkTheme : lightTheme),
    [theme]
  );

  return (
    <div className="h-full overflow-hidden" style={{ background: "var(--editor-bg)" }}>
      <CodeMirror
        value={value}
        onChange={onChange}
        extensions={extensions}
        theme={themeExtensions}
        height="100%"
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
