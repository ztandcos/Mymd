import { useEffect } from "react";
import { useThemeProvider, ThemeContext } from "./hooks/useTheme";
import { useFileOperations } from "./hooks/useFileOperations";
import { Toolbar } from "./components/Toolbar";
import { Editor } from "./components/Editor";
import { Preview } from "./components/Preview";
import { SplitPane } from "./components/SplitPane";

export default function App() {
  const { theme, toggleTheme, ThemeContext: Ctx } = useThemeProvider();
  const {
    fileState,
    setContent,
    openFile,
    saveFile,
    saveFileAs,
    newFile,
    fileName,
  } = useFileOperations();

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (!mod) return;

      if (e.key === "n" && !e.shiftKey) {
        e.preventDefault();
        newFile();
      } else if (e.key === "o" && !e.shiftKey) {
        e.preventDefault();
        openFile();
      } else if (e.key === "s" && e.shiftKey) {
        e.preventDefault();
        saveFileAs();
      } else if (e.key === "s" && !e.shiftKey) {
        e.preventDefault();
        saveFile();
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [newFile, openFile, saveFile, saveFileAs]);

  return (
    <Ctx.Provider value={{ theme, toggleTheme }}>
      <div className="h-screen flex flex-col" style={{ background: "var(--bg)", color: "var(--fg)" }}>
        <Toolbar
          fileName={fileName}
          modified={fileState.modified}
          onNew={newFile}
          onOpen={openFile}
          onSave={saveFile}
          onSaveAs={saveFileAs}
        />
        <div className="flex-1 min-h-0">
          <SplitPane>
            <Editor value={fileState.content} onChange={setContent} theme={theme} />
            <Preview content={fileState.content} />
          </SplitPane>
        </div>
      </div>
    </Ctx.Provider>
  );
}
