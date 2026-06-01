import { ThemeToggle } from "./ThemeToggle";

interface ToolbarProps {
  fileName: string;
  modified: boolean;
  onNew: () => void;
  onOpen: () => void;
  onSave: () => void;
  onSaveAs: () => void;
}

export function Toolbar({ fileName, modified, onNew, onOpen, onSave, onSaveAs }: ToolbarProps) {
  return (
    <div
      className="flex items-center h-10 px-3 gap-1 shrink-0 select-none"
      style={{ background: "var(--toolbar-bg)", borderBottom: "1px solid var(--border)" }}
    >
      {/* File actions */}
      <ToolBtn label="New" onClick={onNew} title="New file (⌘N)">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="12" y1="18" x2="12" y2="12" />
          <line x1="9" y1="15" x2="15" y2="15" />
        </svg>
      </ToolBtn>
      <ToolBtn label="Open" onClick={onOpen} title="Open file (⌘O)">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
        </svg>
      </ToolBtn>
      <ToolBtn label="Save" onClick={onSave} title="Save (⌘S)">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
          <polyline points="17 21 17 13 7 13 7 21" />
          <polyline points="7 3 7 8 15 8" />
        </svg>
      </ToolBtn>
      <ToolBtn label="Save As" onClick={onSaveAs} title="Save As (⌘⇧S)">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
          <polyline points="17 21 17 13 7 13 7 21" />
          <polyline points="7 3 7 8 15 8" />
          <line x1="12" y1="11" x2="12" y2="17" />
          <line x1="9" y1="14" x2="15" y2="14" />
        </svg>
      </ToolBtn>

      {/* Filename */}
      <div className="flex-1 text-center text-sm" style={{ color: "var(--fg-secondary)" }}>
        <span style={{ color: "var(--fg)" }}>{fileName}</span>
        {modified && (
          <span className="ml-1.5 inline-block w-2 h-2 rounded-full" style={{ background: "var(--accent)" }} />
        )}
      </div>

      {/* Theme toggle */}
      <ThemeToggle />
    </div>
  );
}

function ToolBtn({ children, onClick, title }: { label: string; children: React.ReactNode; onClick: () => void; title: string }) {
  return (
    <button
      onClick={onClick}
      title={title}
      className="flex items-center justify-center w-8 h-8 rounded-md transition-colors cursor-pointer"
      style={{ color: "var(--fg-secondary)", background: "transparent" }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = "var(--btn-hover)";
        e.currentTarget.style.color = "var(--fg)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.color = "var(--fg-secondary)";
      }}
    >
      {children}
    </button>
  );
}
