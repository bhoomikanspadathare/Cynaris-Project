import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info, AlertTriangle, X } from "lucide-react";

export type AlertVariant = "info" | "success" | "warning" | "error";

const config: Record<
  AlertVariant,
  { fg: string; bg: string; border: string; Icon: typeof AlertCircle }
> = {
  info: {
    fg: "var(--cyn-status-info-fg)",
    bg: "var(--cyn-status-info-bg)",
    border: "var(--cyn-status-info-fg)",
    Icon: Info,
  },
  success: {
    fg: "var(--cyn-status-success-fg)",
    bg: "var(--cyn-status-success-bg)",
    border: "var(--cyn-status-success-fg)",
    Icon: CheckCircle2,
  },
  warning: {
    fg: "var(--cyn-status-warning-fg)",
    bg: "var(--cyn-status-warning-bg)",
    border: "var(--cyn-status-warning-fg)",
    Icon: AlertTriangle,
  },
  error: {
    fg: "var(--cyn-status-danger-fg)",
    bg: "var(--cyn-status-danger-bg)",
    border: "var(--cyn-status-danger-fg)",
    Icon: AlertCircle,
  },
};

export interface AlertBannerProps {
  variant?: AlertVariant;
  title?: string;
  children?: ReactNode;
  onDismiss?: () => void;
}

export function AlertBanner({
  variant = "info",
  title,
  children,
  onDismiss,
}: AlertBannerProps) {
  const { fg, bg, border, Icon } = config[variant];
  return (
    <div
      role="alert"
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 10,
        padding: "12px 14px",
        background: bg,
        borderLeft: `3px solid ${border}`,
        borderRadius: "var(--cyn-radius-md)",
        color: "var(--cyn-text-primary)",
        fontSize: "var(--cyn-font-size-sm)",
      }}
    >
      <Icon size={18} aria-hidden="true" style={{ color: fg, flexShrink: 0, marginTop: 1 }} />
      <div style={{ flex: 1 }}>
        {title && (
          <div style={{ fontWeight: 600, marginBottom: children ? 2 : 0 }}>
            {title}
          </div>
        )}
        {children && (
          <div style={{ color: "var(--cyn-text-secondary)" }}>{children}</div>
        )}
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          aria-label="Dismiss alert"
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: "var(--cyn-text-tertiary)",
            display: "flex",
            padding: 2,
          }}
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}