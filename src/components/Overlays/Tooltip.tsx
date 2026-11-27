import { useState, type ReactNode } from "react";

export type TooltipSide = "top" | "bottom";

export interface TooltipProps {
  label: string;
  side?: TooltipSide;
  children: ReactNode;
}

export function Tooltip({ label, side = "top", children }: TooltipProps) {
  const [visible, setVisible] = useState(false);

  return (
    <span
      style={{ position: "relative", display: "inline-flex" }}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      {visible && (
        <span
          role="tooltip"
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            [side]: "calc(100% + 8px)",
            padding: "4px 8px",
            background: "var(--cyn-color-neutral-900)",
            color: "var(--cyn-text-inverse)",
            fontSize: "var(--cyn-font-size-xs)",
            borderRadius: "var(--cyn-radius-sm)",
            whiteSpace: "nowrap",
            boxShadow: "var(--cyn-shadow-md)",
            zIndex: 700,
            pointerEvents: "none",
          }}
        >
          {label}
        </span>
      )}
    </span>
  );
}