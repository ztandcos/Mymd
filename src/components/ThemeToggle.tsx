import { useState, useRef, useEffect } from "react";
import { useTheme } from "../hooks/useTheme";
import type { Theme } from "../types";

const THEME_LABELS: Record<Theme, string> = {
  light: "Light",
  dark: "Dark",
  hermes: "Hermes",
  vscode: "VS Code",
  catppuccin: "Catppuccin",
};

const THEME_ICONS: Record<Theme, string> = {
  light: "☀️",
  dark: "🌙",
  hermes: "🟤",
  vscode: "💎",
  catppuccin: "🐱",
};

export function ThemeToggle() {
  const { theme, setTheme, themes } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // 点击外部关闭下拉菜单
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-center w-8 h-8 rounded-md transition-colors cursor-pointer"
        style={{ color: "var(--fg)", background: "transparent" }}
        onMouseEnter={(e) => (e.currentTarget.style.background = "var(--btn-hover)")}
        onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
        title={`Theme: ${THEME_LABELS[theme]}`}
      >
        {theme === "light" ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        ) : theme === "dark" ? (
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="5" />
            <line x1="12" y1="1" x2="12" y2="3" />
            <line x1="12" y1="21" x2="12" y2="23" />
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
            <line x1="1" y1="12" x2="3" y2="12" />
            <line x1="21" y1="12" x2="23" y2="12" />
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
          </svg>
        ) : (
          <span className="text-sm">{THEME_ICONS[theme]}</span>
        )}
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-1 py-1 rounded-lg shadow-lg z-50"
          style={{
            background: "var(--bg-secondary)",
            border: "1px solid var(--border)",
            minWidth: "140px",
          }}
        >
          {themes.map((t) => (
            <button
              key={t}
              onClick={() => {
                setTheme(t);
                setOpen(false);
              }}
              className="flex items-center gap-2 w-full px-3 py-1.5 text-sm text-left transition-colors cursor-pointer"
              style={{
                color: t === theme ? "var(--accent)" : "var(--fg)",
                background: t === theme ? "var(--btn-hover)" : "transparent",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--btn-hover)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = t === theme ? "var(--btn-hover)" : "transparent")}
            >
              <span>{THEME_ICONS[t]}</span>
              <span>{THEME_LABELS[t]}</span>
              {t === theme && <span className="ml-auto">✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
