import type { ReactNode } from "react";

export interface ResponsiveColumnsProps {
  children: ReactNode[];
  minWidth?: number;
  gap?: string;
}

export function ResponsiveColumns({
  children,
  minWidth = 240,
  gap = "var(--cyn-space-4)",
}: ResponsiveColumnsProps) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(auto-fill, minmax(${minWidth}px, 1fr))`,
        gap,
      }}
    >
      {children}
    </div>
  );
}