import type { ReactNode } from "react";

export interface PanelProps {
  children: ReactNode;
  padding?: string;
}

export function Panel({ children, padding = "var(--cyn-space-5)" }: PanelProps) {
  return (
    <div
      style={{
        background: "var(--cyn-surface-subtle)",
        border: "1px solid var(--cyn-border-subtle)",
        borderRadius: "var(--cyn-radius-lg)",
        padding,
      }}
    >
      {children}
    </div>
  );
}