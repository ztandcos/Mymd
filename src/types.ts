export type Theme = "light" | "dark";

export interface FileState {
  path: string | null;
  content: string;
  modified: boolean;
}
