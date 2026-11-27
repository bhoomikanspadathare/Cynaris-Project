import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useFocusTrap } from "../../hooks/useFocusTrap";

export type DrawerSide = "left" | "right";

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  side?: DrawerSide;
  width?: number;
  children?: ReactNode;
  footer?: ReactNode;
}

export function Drawer({
  open,
  onClose,
  title,
  side = "right",
  width = 400,
  children,
  footer,
}: DrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useFocusTrap(panelRef, { active: open, initialFocus: closeRef });

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title ?? "Drawer"}
      style={{ position: "fixed", inset: 0, zIndex: 400 }}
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
          position: "absolute",
          top: 0,
          bottom: 0,
          [side]: 0,
          width,
          maxWidth: "100%",
          background: "var(--cyn-surface-default)",
          borderLeft:
            side === "right" ? "1px solid var(--cyn-border-default)" : "none",
          borderRight:
            side === "left" ? "1px solid var(--cyn-border-default)" : "none",
          boxShadow: "var(--cyn-shadow-xl)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            padding: "var(--cyn-space-4) var(--cyn-space-5)",
            borderBottom: "1px solid var(--cyn-border-subtle)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "var(--cyn-space-3)",
          }}
        >
          <span
            style={{
              fontSize: "var(--cyn-font-size-h4)",
              fontWeight: 600,
              color: "var(--cyn-text-primary)",
            }}
          >
            {title ?? ""}
          </span>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close drawer"
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              display: "flex",
              padding: 4,
              color: "var(--cyn-text-tertiary)",
            }}
          >
            <X size={18} />
          </button>
        </div>
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "var(--cyn-space-5)",
            fontSize: "var(--cyn-font-size-sm)",
            color: "var(--cyn-text-secondary)",
            lineHeight: 1.6,
          }}
        >
          {children}
        </div>
        {footer && (
          <div
            style={{
              padding: "var(--cyn-space-4) var(--cyn-space-5)",
              borderTop: "1px solid var(--cyn-border-subtle)",
              background: "var(--cyn-surface-subtle)",
              display: "flex",
              justifyContent: "flex-end",
              gap: "var(--cyn-space-2)",
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}