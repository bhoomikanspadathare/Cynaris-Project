import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { SidebarNav } from "./SidebarNav";
import { useFocusTrap } from "../hooks/useFocusTrap";
import { type PageId } from "./nav";

export interface MobileSidebarDrawerProps {
  open: boolean;
  onClose: () => void;
  activeId: PageId;
  onSelect: (id: PageId) => void;
}

export function MobileSidebarDrawer({
  open,
  onClose,
  activeId,
  onSelect,
}: MobileSidebarDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useFocusTrap(panelRef, { active: open });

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
      aria-label="Navigation menu"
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
          left: 0,
          bottom: 0,
          width: 280,
          maxWidth: "85vw",
          background: "var(--cyn-surface-default)",
          borderRight: "1px solid var(--cyn-border-default)",
          boxShadow: "var(--cyn-shadow-xl)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "12px 16px",
            borderBottom: "1px solid var(--cyn-border-subtle)",
          }}
        >
          <span
            style={{
              fontSize: "var(--cyn-font-size-sm)",
              fontWeight: 600,
              color: "var(--cyn-text-primary)",
            }}
          >
            CYNARIS
          </span>
          <button
            onClick={onClose}
            aria-label="Close navigation"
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
        <div style={{ flex: 1, overflowY: "auto" }}>
          <SidebarNav
            activeId={activeId}
            onSelect={(id) => {
              onSelect(id);
              onClose();
            }}
          />
        </div>
      </div>
    </div>,
    document.body
  );
}