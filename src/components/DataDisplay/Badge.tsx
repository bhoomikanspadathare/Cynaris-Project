import type { ReactNode } from "react";

export type BadgeVariant =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "info";

export interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  dot?: boolean;
}

const styles: Record<BadgeVariant, { bg: string; fg: string }> = {
  default: {
    bg: "var(--cyn-surface-muted)",
    fg: "var(--cyn-text-secondary)",
  },
  primary: {
    bg: "var(--cyn-color-primary-50)",
    fg: "var(--cyn-color-primary-700)",
  },
  success: {
    bg: "var(--cyn-status-success-bg)",
    fg: "var(--cyn-status-success-fg)",
  },
  warning: {
    bg: "var(--cyn-status-warning-bg)",
    fg: "var(--cyn-status-warning-fg)",
  },
  danger: {
    bg: "var(--cyn-status-danger-bg)",
    fg: "var(--cyn-status-danger-fg)",
  },
  info: {
    bg: "var(--cyn-status-info-bg)",
    fg: "var(--cyn-status-info-fg)",
  },
};

export function Badge({ variant = "default", children, dot = false }: BadgeProps) {
  const { bg, fg } = styles[variant];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 4,
        padding: "2px 8px",
        borderRadius: "var(--cyn-radius-badge)",
        background: bg,
        color: fg,
        fontSize: "var(--cyn-font-size-xs)",
        fontWeight: 500,
        lineHeight: 1.4,
        whiteSpace: "nowrap",
      }}
    >
      {dot && (
        <span
          aria-hidden="true"
          style={{
            width: 6,
            height: 6,
            borderRadius: "var(--cyn-radius-full)",
            background: fg,
          }}
        />
      )}
      {children}
    </span>
  );
}