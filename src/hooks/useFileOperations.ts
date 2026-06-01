import { useState, useCallback } from "react";
import { open, save } from "@tauri-apps/plugin-dialog";
import { readTextFile, writeTextFile } from "@tauri-apps/plugin-fs";
import type { FileState } from "../types";

const MARKDOWN_FILTER = { name: "Markdown", extensions: ["md", "markdown", "txt"] };

export function useFileOperations() {
  const [fileState, setFileState] = useState<FileState>({
    path: null,
    content: "",
    modified: false,
  });

  const setContent = useCallback((content: string) => {
    setFileState((prev) => ({ ...prev, content, modified: true }));
  }, []);

  const setContentClean = useCallback((content: string) => {
    setFileState((prev) => ({ ...prev, content }));
  }, []);

  const openFile = useCallback(async () => {
    try {
      const selected = await open({
        multiple: false,
        filters: [MARKDOWN_FILTER],
      });
      if (selected) {
        const content = await readTextFile(selected);
        setFileState({ path: selected, content, modified: false });
      }
    } catch (e) {
      console.error("Failed to open file:", e);
    }
  }, []);

  const saveFile = useCallback(async () => {
    try {
      if (fileState.path) {
        await writeTextFile(fileState.path, fileState.content);
        setFileState((prev) => ({ ...prev, modified: false }));
      } else {
        return await saveFileAs();
      }
    } catch (e) {
      console.error("Failed to save file:", e);
    }
  }, [fileState.path, fileState.content]);

  const saveFileAs = useCallback(async () => {
    try {
      const path = await save({
        filters: [MARKDOWN_FILTER],
        defaultPath: fileState.path ?? "untitled.md",
      });
      if (path) {
        await writeTextFile(path, fileState.content);
        setFileState((prev) => ({ ...prev, path, modified: false }));
        return true;
      }
      return false;
    } catch (e) {
      console.error("Failed to save file:", e);
      return false;
    }
  }, [fileState.path, fileState.content]);

  const newFile = useCallback(() => {
    setFileState({ path: null, content: "", modified: false });
  }, []);

  const fileName = fileState.path
    ? fileState.path.split(/[\\/]/).pop() ?? "Untitled"
    : "Untitled";

  return {
    fileState,
    setContent,
    setContentClean,
    openFile,
    saveFile,
    saveFileAs,
    newFile,
    fileName,
  };
}
