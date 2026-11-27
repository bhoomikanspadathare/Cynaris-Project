import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Search, CornerDownLeft } from "lucide-react";
import { NAV_ITEMS, type PageId } from "./nav";
import { useFocusTrap } from "../hooks/useFocusTrap";

export interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (id: PageId) => void;
}

export function CommandPalette({ open, onClose, onNavigate }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useFocusTrap(panelRef, {
    active: open,
    initialFocus: inputRef,
  });

  const results = NAV_ITEMS.filter((item) => {
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      item.label.toLowerCase().includes(q) ||
      item.group.toLowerCase().includes(q) ||
      (item.description ?? "").toLowerCase().includes(q)
    );
  });

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, results.length - 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter") {
        const item = results[activeIndex];
        if (item) {
          onNavigate(item.id);
          onClose();
        }
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [open, results, activeIndex, onNavigate, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 600,
        display: "flex",
        alignItems: "flex-start",
        justifyContent: "center",
        padding: "12vh 16px 16px",
      }}
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(21, 24, 30, 0.55)",
        }}
      />
      <div
        ref={panelRef}
        style={{
          position: "relative",
          width: "100%",
          maxWidth: 560,
          background: "var(--cyn-surface-default)",
          border: "1px solid var(--cyn-border-default)",
          borderRadius: "var(--cyn-radius-modal)",
          boxShadow: "var(--cyn-shadow-xl)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--cyn-space-2)",
            padding: "var(--cyn-space-3) var(--cyn-space-4)",
            borderBottom: "1px solid var(--cyn-border-subtle)",
          }}
        >
          <Search size={16} aria-hidden="true" style={{ color: "var(--cyn-text-tertiary)", flexShrink: 0 }} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Search components, tokens, pages…"
            aria-label="Search"
            style={{
              flex: 1,
              border: "none",
              outline: "none",
              background: "transparent",
              color: "var(--cyn-text-primary)",
              fontFamily: "var(--cyn-font-sans)",
              fontSize: "var(--cyn-font-size-body)",
            }}
          />
          <kbd
            style={{
              fontSize: "var(--cyn-font-size-xs)",
              fontFamily: "var(--cyn-font-mono)",
              color: "var(--cyn-text-tertiary)",
              border: "1px solid var(--cyn-border-default)",
              borderRadius: "var(--cyn-radius-sm)",
              padding: "2px 6px",
            }}
          >
            ESC
          </kbd>
        </div>
        <div
          role="listbox"
          style={{ maxHeight: 400, overflowY: "auto", padding: 4 }}
        >
          {results.length === 0 && (
            <div
              style={{
                padding: "var(--cyn-space-6)",
                textAlign: "center",
                color: "var(--cyn-text-tertiary)",
                fontSize: "var(--cyn-font-size-sm)",
              }}
            >
              No results for "{query}"
            </div>
          )}
          {results.map((item, i) => {
            const active = i === activeIndex;
            return (
              <button
                key={item.id}
                role="option"
                aria-selected={active}
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "var(--cyn-space-3)",
                  width: "100%",
                  padding: "8px 10px",
                  background: active
                    ? "var(--cyn-color-primary-50)"
                    : "transparent",
                  border: "none",
                  borderRadius: "var(--cyn-radius-sm)",
                  color: "var(--cyn-text-primary)",
                  cursor: "pointer",
                  fontFamily: "inherit",
                  textAlign: "left",
                }}
              >
                <span
                  style={{
                    fontSize: "var(--cyn-font-size-xs)",
                    color: "var(--cyn-text-tertiary)",
                    textTransform: "uppercase",
                    letterSpacing: "var(--cyn-tracking-wide)",
                    width: 100,
                    flexShrink: 0,
                  }}
                >
                  {item.group}
                </span>
                <span style={{ flex: 1 }}>
                  <div style={{ fontSize: "var(--cyn-font-size-sm)", fontWeight: 500 }}>
                    {item.label}
                  </div>
                  {item.description && (
                    <div
                      style={{
                        fontSize: "var(--cyn-font-size-xs)",
                        color: "var(--cyn-text-tertiary)",
                        marginTop: 1,
                      }}
                    >
                      {item.description}
                    </div>
                  )}
                </span>
                {active && (
                  <CornerDownLeft
                    size={14}
                    aria-hidden="true"
                    style={{ color: "var(--cyn-text-tertiary)" }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>,
    document.body
  );
}