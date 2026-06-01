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

// ========== Hermes (奢华温暖) ==========
const hermesColors = {
  bg: "#faf6f1",
  fg: "#2c1810",
  selection: "#e8d5c0",
  cursor: "#2c1810",
  gutterBg: "#f0e8df",
  gutterFg: "#a08878",
  lineHighlight: "#f0e8df",
};

const hermesHighlight = HighlightStyle.define([
  { tag: tags.heading, fontWeight: "bold", color: "#2c1810" },
  { tag: tags.strong, fontWeight: "bold" },
  { tag: tags.emphasis, fontStyle: "italic" },
  { tag: tags.strikethrough, textDecoration: "line-through" },
  { tag: tags.link, color: "#c47d2b", textDecoration: "underline" },
  { tag: tags.url, color: "#c47d2b" },
  { tag: tags.monospace, fontFamily: "monospace", color: "#8b5e3c" },
  { tag: tags.meta, color: "#7a5c4f" },
  { tag: tags.quote, color: "#7a5c4f", fontStyle: "italic" },
  { tag: tags.comment, color: "#a08878" },
  { tag: tags.keyword, color: "#8b3a62" },
  { tag: tags.string, color: "#5a7a3a" },
  { tag: tags.number, color: "#c47d2b" },
  { tag: tags.operator, color: "#7a5c4f" },
  { tag: tags.bracket, color: "#7a5c4f" },
]);

export const hermesTheme = [buildEditorTheme(hermesColors), syntaxHighlighting(hermesHighlight)];

// ========== VS Code Dark+ ==========
const vscodeColors = {
  bg: "#1e1e1e",
  fg: "#d4d4d4",
  selection: "#264f78",
  cursor: "#d4d4d4",
  gutterBg: "#252526",
  gutterFg: "#858585",
  lineHighlight: "#2a2d2e",
};

const vscodeHighlight = HighlightStyle.define([
  { tag: tags.heading, fontWeight: "bold", color: "#d4d4d4" },
  { tag: tags.strong, fontWeight: "bold" },
  { tag: tags.emphasis, fontStyle: "italic" },
  { tag: tags.strikethrough, textDecoration: "line-through" },
  { tag: tags.link, color: "#569cd6", textDecoration: "underline" },
  { tag: tags.url, color: "#569cd6" },
  { tag: tags.monospace, fontFamily: "monospace", color: "#ce9178" },
  { tag: tags.meta, color: "#858585" },
  { tag: tags.quote, color: "#6a9955", fontStyle: "italic" },
  { tag: tags.comment, color: "#6a9955" },
  { tag: tags.keyword, color: "#569cd6" },
  { tag: tags.string, color: "#ce9178" },
  { tag: tags.number, color: "#b5cea8" },
  { tag: tags.operator, color: "#d4d4d4" },
  { tag: tags.bracket, color: "#d4d4d4" },
]);

export const vscodeTheme = [buildEditorTheme(vscodeColors), syntaxHighlighting(vscodeHighlight)];

// ========== Catppuccin Mocha ==========
const catppuccinColors = {
  bg: "#1e1e2e",
  fg: "#cdd6f4",
  selection: "#45475a",
  cursor: "#f5e0dc",
  gutterBg: "#181825",
  gutterFg: "#6c7086",
  lineHighlight: "#313244",
};

const catppuccinHighlight = HighlightStyle.define([
  { tag: tags.heading, fontWeight: "bold", color: "#cba6f7" },
  { tag: tags.strong, fontWeight: "bold" },
  { tag: tags.emphasis, fontStyle: "italic" },
  { tag: tags.strikethrough, textDecoration: "line-through" },
  { tag: tags.link, color: "#89b4fa", textDecoration: "underline" },
  { tag: tags.url, color: "#89b4fa" },
  { tag: tags.monospace, fontFamily: "monospace", color: "#fab387" },
  { tag: tags.meta, color: "#6c7086" },
  { tag: tags.quote, color: "#a6adc8", fontStyle: "italic" },
  { tag: tags.comment, color: "#6c7086" },
  { tag: tags.keyword, color: "#cba6f7" },
  { tag: tags.string, color: "#a6e3a1" },
  { tag: tags.number, color: "#fab387" },
  { tag: tags.operator, color: "#89dceb" },
  { tag: tags.bracket, color: "#9399b2" },
]);

export const catppuccinTheme = [buildEditorTheme(catppuccinColors), syntaxHighlighting(catppuccinHighlight)];
