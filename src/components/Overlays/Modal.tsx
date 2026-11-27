import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { useFocusTrap } from "../../hooks/useFocusTrap";

export type ModalSize = "sm" | "md" | "lg";

const sizes: Record<ModalSize, string> = {
  sm: "400px",
  md: "560px",
  lg: "720px",
};

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  size?: ModalSize;
  children?: ReactNode;
  footer?: ReactNode;
}

export function Modal({
  open,
  onClose,
  title,
  description,
  size = "md",
  children,
  footer,
}: ModalProps) {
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

  const titleId = "cyn-modal-title";
  const descId = "cyn-modal-desc";

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
      aria-describedby={description ? descId : undefined}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 400,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "var(--cyn-space-4)",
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
          maxWidth: sizes[size],
          maxHeight: "90vh",
          background: "var(--cyn-surface-default)",
          border: "1px solid var(--cyn-border-default)",
          borderRadius: "var(--cyn-radius-modal)",
          boxShadow: "var(--cyn-shadow-xl)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "var(--cyn-space-5)",
            borderBottom: "1px solid var(--cyn-border-subtle)",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: "var(--cyn-space-3)",
          }}
        >
          <div>
            {title && (
              <h2
                id={titleId}
                style={{
                  margin: 0,
                  fontSize: "var(--cyn-font-size-h4)",
                  fontWeight: 600,
                  color: "var(--cyn-text-primary)",
                }}
              >
                {title}
              </h2>
            )}
            {description && (
              <p
                id={descId}
                style={{
                  margin: "4px 0 0",
                  fontSize: "var(--cyn-font-size-sm)",
                  color: "var(--cyn-text-tertiary)",
                }}
              >
                {description}
              </p>
            )}
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close dialog"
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
        {children && (
          <div
            style={{
              padding: "var(--cyn-space-5)",
              overflowY: "auto",
              fontSize: "var(--cyn-font-size-sm)",
              color: "var(--cyn-text-secondary)",
              lineHeight: 1.6,
            }}
          >
            {children}
          </div>
        )}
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