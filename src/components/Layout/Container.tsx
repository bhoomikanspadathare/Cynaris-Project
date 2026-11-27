import type { ReactNode } from "react";

export type ContainerSize = "sm" | "md" | "lg" | "xl" | "full";

const maxWidth: Record<ContainerSize, string> = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  full: "100%",
};

export interface ContainerProps {
  size?: ContainerSize;
  children: ReactNode;
  padded?: boolean;
}

export function Container({ size = "lg", children, padded = true }: ContainerProps) {
  return (
    <div
      style={{
        maxWidth: maxWidth[size],
        margin: "0 auto",
        width: "100%",
        paddingInline: padded ? "var(--cyn-space-6)" : 0,
      }}
    >
      {children}
    </div>
  );
}