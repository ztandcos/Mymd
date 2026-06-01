import { useEffect, useState, useCallback } from "react";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { ask } from "@tauri-apps/plugin-dialog";
import { useThemeProvider, ThemeContext } from "./hooks/useTheme";
import { useFileOperations } from "./hooks/useFileOperations";
import { Toolbar } from "./components/Toolbar";
import { Editor } from "./components/Editor";
import { Preview } from "./components/Preview";
import { SplitPane } from "./components/SplitPane";

export default function App() {
  const { theme, toggleTheme, setTheme, themes, ThemeContext: Ctx } = useThemeProvider();
  const {
    fileState,
    setContent,
    openFile,
    saveFile,
    saveFileAs,
    newFile,
    fileName,
  } = useFileOperations();

  // 编辑器光标所在行 → 预览区滚动到对应位置
  const [editorLine, setEditorLine] = useState(0);
  // 预览区点击的行 → 编辑器滚动到对应位置
  const [previewLine, setPreviewLine] = useState(0);

  const handleCursorChange = useCallback((line: number) => {
    setEditorLine(line);
  }, []);

  const handlePreviewClick = useCallback((line: number) => {
    setPreviewLine(line);
  }, []);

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

  // 关闭窗口时，如果有未保存的修改，弹出确认框
  useEffect(() => {
    const unlisten = getCurrentWindow().onCloseRequested(async (event) => {
      if (fileState.modified) {
        // 阻止默认关闭，先问用户
        event.preventDefault();

        const answer = await ask("当前文件已修改但未保存，是否保存？", {
          title: "Mymd",
          kind: "warning",
          okLabel: "保存并关闭",
          cancelLabel: "不保存直接关闭",
        });

        if (answer) {
          // 用户选"保存并关闭"
          await saveFile();
        }
        // 两种情况都关闭窗口
        await getCurrentWindow().destroy();
      }
      // 没有修改 → 不阻止，正常关闭
    });

    return () => {
      unlisten.then((fn) => fn());
    };
  }, [fileState.modified, saveFile]);

  return (
    <Ctx.Provider value={{ theme, toggleTheme, setTheme, themes }}>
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
            <Editor
              value={fileState.content}
              onChange={setContent}
              theme={theme}
              onCursorChange={handleCursorChange}
              scrollToLine={previewLine}
            />
            <Preview
              content={fileState.content}
              scrollToLine={editorLine}
              onElementClick={handlePreviewClick}
            />
          </SplitPane>
        </div>
      </div>
    </Ctx.Provider>
  );
}
