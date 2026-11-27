import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

export interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
}

export function MobileNav({ open, onClose, children, title }: MobileNavProps) {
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

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title ?? "Navigation"}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 300,
        display: "flex",
      }}
    >
      <div
        onClick={onClose}
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(21, 24, 30, 0.5)",
        }}
      />
      <div
        style={{
          position: "relative",
          width: 280,
          maxWidth: "80%",
          background: "var(--cyn-surface-default)",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          boxShadow: "var(--cyn-shadow-xl)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 16px",
            borderBottom: "1px solid var(--cyn-border-default)",
          }}
        >
          <span
            style={{
              fontSize: "var(--cyn-font-size-sm)",
              fontWeight: 600,
              color: "var(--cyn-text-primary)",
            }}
          >
            {title ?? "Menu"}
          </span>
          <button
            onClick={onClose}
            aria-label="Close menu"
            style={{
              background: "transparent",
              border: "none",
              cursor: "pointer",
              display: "flex",
              padding: 4,
              color: "var(--cyn-text-secondary)",
            }}
          >
            <X size={18} />
          </button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: 8 }}>
          {children}
        </div>
      </div>
    </div>
  );
}