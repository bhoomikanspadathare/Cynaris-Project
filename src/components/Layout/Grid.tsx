import type { CSSProperties, ReactNode } from "react";

export interface GridProps {
  columns?: number | string;
  gap?: string;
  children: ReactNode;
  style?: CSSProperties;
  minItemWidth?: number;
}

export function Grid({
  columns = 1,
  gap = "var(--cyn-space-4)",
  children,
  style,
  minItemWidth,
}: GridProps) {
  const gridTemplateColumns =
    minItemWidth !== undefined
      ? `repeat(auto-fill, minmax(${minItemWidth}px, 1fr))`
      : typeof columns === "number"
      ? `repeat(${columns}, minmax(0, 1fr))`
      : columns;

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns,
        gap,
        ...style,
      }}
    >
      {children}
    </div>
  );
}