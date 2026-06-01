import { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { Theme } from "../types";

const ALL_THEMES: Theme[] = ["light", "dark", "hermes", "vscode", "catppuccin"];

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (theme: Theme) => void;
  themes: Theme[];
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  toggleTheme: () => {},
  setTheme: () => {},
  themes: ALL_THEMES,
});

export function useThemeProvider() {
  const [theme, setThemeState] = useState<Theme>(() => {
    const saved = localStorage.getItem("mymd-theme");
    if (saved && ALL_THEMES.includes(saved as Theme)) return saved as Theme;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("mymd-theme", theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const idx = ALL_THEMES.indexOf(prev);
      return ALL_THEMES[(idx + 1) % ALL_THEMES.length];
    });
  }, []);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
  }, []);

  return { theme, toggleTheme, setTheme, themes: ALL_THEMES, ThemeContext };
}

export function useTheme() {
  return useContext(ThemeContext);
}

export { ThemeContext };
