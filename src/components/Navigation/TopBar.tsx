import type { ReactNode } from "react";

export interface TopBarProps {
  logo?: ReactNode;
  center?: ReactNode;
  right?: ReactNode;
  height?: number;
}

export function TopBar({ logo, center, right, height = 56 }: TopBarProps) {
  return (
    <header
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--cyn-space-4)",
        height,
        paddingInline: "var(--cyn-space-6)",
        background: "var(--cyn-surface-default)",
        borderBottom: "1px solid var(--cyn-border-default)",
      }}
    >
      <div style={{ flexShrink: 0 }}>{logo}</div>
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          gap: "var(--cyn-space-2)",
          minWidth: 0,
        }}
      >
        {center}
      </div>
      <div
        style={{
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          gap: "var(--cyn-space-2)",
        }}
      >
        {right}
      </div>
    </header>
  );
}