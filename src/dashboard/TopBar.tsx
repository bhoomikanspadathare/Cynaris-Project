import { Menu, Search, Command } from "lucide-react";
import { CynarisLogoPrimary } from "../brand";
import { ThemeToggle } from "../theme";

export interface TopBarProps {
  onOpenSearch: () => void;
  onOpenMenu?: () => void;
  showMenuButton?: boolean;
}

export function TopBar({
  onOpenSearch,
  onOpenMenu,
  showMenuButton = false,
}: TopBarProps) {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--cyn-space-3)",
        height: 56,
        paddingInline: "var(--cyn-space-4)",
        background: "var(--cyn-surface-default)",
        borderBottom: "1px solid var(--cyn-border-default)",
      }}
    >
      {showMenuButton && (
        <button
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 32,
            height: 32,
            borderRadius: "var(--cyn-radius-control)",
            background: "transparent",
            border: "1px solid var(--cyn-border-default)",
            color: "var(--cyn-text-secondary)",
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          <Menu size={16} />
        </button>
      )}

      <div style={{ flexShrink: 0 }}>
        <CynarisLogoPrimary size={26} />
      </div>

      <div style={{ flex: 1 }} />

      <button
        onClick={onOpenSearch}
        aria-label="Open search (Command-K)"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--cyn-space-2)",
          padding: "6px 10px",
          minWidth: 40,
          maxWidth: 320,
          border: "1px solid var(--cyn-border-default)",
          borderRadius: "var(--cyn-radius-control)",
          background: "var(--cyn-surface-subtle)",
          color: "var(--cyn-text-tertiary)",
          cursor: "pointer",
          fontFamily: "inherit",
          fontSize: "var(--cyn-font-size-sm)",
          transition: "var(--cyn-transition-color)",
        }}
      >
        <Search size={14} aria-hidden="true" />
        <span
          className="cyn-topbar-search-label"
          style={{ flex: 1, textAlign: "left" }}
        >
          Search…
        </span>
        <span
          className="cyn-topbar-kbd"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 2,
            padding: "1px 6px",
            border: "1px solid var(--cyn-border-default)",
            borderRadius: "var(--cyn-radius-sm)",
            fontSize: "var(--cyn-font-size-xs)",
            fontFamily: "var(--cyn-font-mono)",
          }}
        >
          <Command size={10} aria-hidden="true" />K
        </span>
      </button>

      <ThemeToggle variant="segmented" />

      <span
        className="cyn-topbar-version"
        style={{
          fontSize: "var(--cyn-font-size-xs)",
          color: "var(--cyn-text-tertiary)",
          fontFamily: "var(--cyn-font-mono)",
          whiteSpace: "nowrap",
        }}
      >
        v1.0.0
      </span>
    </header>
  );
}