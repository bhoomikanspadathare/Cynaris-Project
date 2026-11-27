import { useEffect, useRef, useState, type ReactNode } from "react";

export interface PopoverProps {
  trigger: ReactNode;
  content: ReactNode;
  align?: "start" | "end";
}

export function Popover({ trigger, content, align = "start" }: PopoverProps) {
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
        aria-haspopup="dialog"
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
          role="dialog"
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            [align]: 0,
            minWidth: 220,
            background: "var(--cyn-surface-default)",
            border: "1px solid var(--cyn-border-default)",
            borderRadius: "var(--cyn-radius-md)",
            boxShadow: "var(--cyn-shadow-lg)",
            padding: "var(--cyn-space-3)",
            zIndex: 500,
          }}
        >
          {content}
        </div>
      )}
    </div>
  );
}