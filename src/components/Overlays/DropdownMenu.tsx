import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, ChevronRight } from "lucide-react";

export interface OverlayDropdownItem {
  id: string;
  label: string;
  icon?: ReactNode;
  shortcut?: string;
  danger?: boolean;
  checked?: boolean;
  separator?: boolean;
  onSelect?: () => void;
}

export interface OverlayDropdownProps {
  trigger: ReactNode;
  items: OverlayDropdownItem[];
  align?: "start" | "end";
}

export function OverlayDropdownMenu({
  trigger,
  items,
  align = "start",
}: OverlayDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        style={{
          background: "transparent",
          border: "none",
          padding: 0,
          cursor: "pointer",
          fontFamily: "inherit",
        }}
      >
        {trigger}
      </button>
      {open && (
        <div
          role="menu"
          style={{
            position: "absolute",
            top: "calc(100% + 4px)",
            [align]: 0,
            minWidth: 220,
            background: "var(--cyn-surface-default)",
            border: "1px solid var(--cyn-border-default)",
            borderRadius: "var(--cyn-radius-md)",
            boxShadow: "var(--cyn-shadow-lg)",
            padding: 4,
            zIndex: 500,
          }}
        >
          {items.map((item, i) =>
            item.separator ? (
              <div
                key={`sep-${i}`}
                role="separator"
                style={{
                  height: 1,
                  background: "var(--cyn-border-subtle)",
                  margin: "4px 0",
                }}
              />
            ) : (
              <button
                key={item.id}
                role="menuitem"
                onClick={() => {
                  item.onSelect?.();
                  setOpen(false);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  width: "100%",
                  padding: "8px 10px",
                  background: "transparent",
                  border: "none",
                  borderRadius: "var(--cyn-radius-sm)",
                  color: item.danger
                    ? "var(--cyn-status-danger-fg)"
                    : "var(--cyn-text-primary)",
                  fontSize: "var(--cyn-font-size-sm)",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  textAlign: "left",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "var(--cyn-surface-muted)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "transparent")
                }
              >
                {item.icon && (
                  <span style={{ display: "flex", width: 16 }} aria-hidden="true">
                    {item.icon}
                  </span>
                )}
                <span style={{ flex: 1 }}>{item.label}</span>
                {item.checked && <Check size={14} aria-hidden="true" />}
                {item.shortcut && (
                  <span
                    style={{
                      fontSize: "var(--cyn-font-size-xs)",
                      color: "var(--cyn-text-tertiary)",
                      fontFamily: "var(--cyn-font-mono)",
                    }}
                  >
                    {item.shortcut}
                  </span>
                )}
                {!item.checked && !item.shortcut && item.icon === undefined && <ChevronRight size={14} />}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}