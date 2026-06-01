export type Theme = "light" | "dark" | "hermes" | "vscode" | "catppuccin";

export interface FileState {
  path: string | null;
  content: string;
  modified: boolean;
}
