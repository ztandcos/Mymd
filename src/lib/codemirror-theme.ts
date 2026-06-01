import { EditorView } from "@codemirror/view";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { tags } from "@lezer/highlight";

const lightColors = {
  bg: "#ffffff",
  fg: "#1a1a1a",
  selection: "#b5d5ff",
  cursor: "#1a1a1a",
  gutterBg: "#f8f9fa",
  gutterFg: "#9ca3af",
  lineHighlight: "#f1f5f9",
};

const darkColors = {
  bg: "#0d0d0d",
  fg: "#e5e5e5",
  selection: "#264f78",
  cursor: "#e5e5e5",
  gutterBg: "#111111",
  gutterFg: "#6b7280",
  lineHighlight: "#1a1a1a",
};

function buildEditorTheme(colors: typeof lightColors) {
  return EditorView.theme({
    "&": {
      backgroundColor: colors.bg,
      color: colors.fg,
    },
    ".cm-content": {
      caretColor: colors.cursor,
      fontFamily: '"JetBrains Mono", "Fira Code", "SF Mono", "Cascadia Code", monospace',
      fontSize: "14px",
      lineHeight: "1.6",
    },
    ".cm-cursor, .cm-dropCursor": {
      borderLeftColor: colors.cursor,
    },
    "&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
      backgroundColor: colors.selection,
    },
    ".cm-activeLine": {
      backgroundColor: colors.lineHighlight,
    },
    ".cm-gutters": {
      backgroundColor: colors.gutterBg,
      color: colors.gutterFg,
      border: "none",
    },
    ".cm-activeLineGutter": {
      backgroundColor: colors.lineHighlight,
    },
    ".cm-lineNumbers .cm-gutterElement": {
      padding: "0 8px 0 12px",
    },
  });
}

const lightHighlightStyle = HighlightStyle.define([
  { tag: tags.heading, fontWeight: "bold", color: "#1a1a1a" },
  { tag: tags.strong, fontWeight: "bold" },
  { tag: tags.emphasis, fontStyle: "italic" },
  { tag: tags.strikethrough, textDecoration: "line-through" },
  { tag: tags.link, color: "#3b82f6", textDecoration: "underline" },
  { tag: tags.url, color: "#3b82f6" },
  { tag: tags.monospace, fontFamily: "monospace", color: "#d97706" },
  { tag: tags.meta, color: "#6b7280" },
  { tag: tags.quote, color: "#6b7280", fontStyle: "italic" },
  { tag: tags.comment, color: "#6b7280" },
  { tag: tags.keyword, color: "#7c3aed" },
  { tag: tags.string, color: "#059669" },
  { tag: tags.number, color: "#d97706" },
  { tag: tags.operator, color: "#6b7280" },
  { tag: tags.bracket, color: "#6b7280" },
]);

const darkHighlightStyle = HighlightStyle.define([
  { tag: tags.heading, fontWeight: "bold", color: "#e5e5e5" },
  { tag: tags.strong, fontWeight: "bold" },
  { tag: tags.emphasis, fontStyle: "italic" },
  { tag: tags.strikethrough, textDecoration: "line-through" },
  { tag: tags.link, color: "#60a5fa", textDecoration: "underline" },
  { tag: tags.url, color: "#60a5fa" },
  { tag: tags.monospace, fontFamily: "monospace", color: "#fbbf24" },
  { tag: tags.meta, color: "#9ca3af" },
  { tag: tags.quote, color: "#9ca3af", fontStyle: "italic" },
  { tag: tags.comment, color: "#6b7280" },
  { tag: tags.keyword, color: "#a78bfa" },
  { tag: tags.string, color: "#34d399" },
  { tag: tags.number, color: "#fbbf24" },
  { tag: tags.operator, color: "#9ca3af" },
  { tag: tags.bracket, color: "#9ca3af" },
]);

export const lightTheme = [buildEditorTheme(lightColors), syntaxHighlighting(lightHighlightStyle)];
export const darkTheme = [buildEditorTheme(darkColors), syntaxHighlighting(darkHighlightStyle)];
