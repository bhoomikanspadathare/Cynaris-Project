import type { CSSProperties, ReactNode } from "react";

export interface FlexProps {
  direction?: "row" | "column";
  align?: CSSProperties["alignItems"];
  justify?: CSSProperties["justifyContent"];
  gap?: string;
  wrap?: boolean;
  children: ReactNode;
  style?: CSSProperties;
}

export function Flex({
  direction = "row",
  align = "center",
  justify = "flex-start",
  gap = "var(--cyn-space-2)",
  wrap = false,
  children,
  style,
}: FlexProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: direction,
        alignItems: align,
        justifyContent: justify,
        gap,
        flexWrap: wrap ? "wrap" : "nowrap",
        ...style,
      }}
    >
      {children}
    </div>
  );
}