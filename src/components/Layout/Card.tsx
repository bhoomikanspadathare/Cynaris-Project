import type { ReactNode } from "react";

export interface CardProps {
  title?: string;
  description?: string;
  actions?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
  padded?: boolean;
  interactive?: boolean;
}

export function Card({
  title,
  description,
  actions,
  footer,
  children,
  padded = true,
  interactive = false,
}: CardProps) {
  const hasHeader = title || description || actions;

  return (
    <div
      style={{
        background: "var(--cyn-surface-default)",
        border: "1px solid var(--cyn-border-default)",
        borderRadius: "var(--cyn-radius-card)",
        overflow: "hidden",
        transition: interactive ? "var(--cyn-transition-shadow)" : undefined,
        cursor: interactive ? "pointer" : undefined,
      }}
    >
      {hasHeader && (
        <div
          style={{
            padding: "var(--cyn-space-4) var(--cyn-space-5)",
            borderBottom: "1px solid var(--cyn-border-subtle)",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: "var(--cyn-space-3)",
          }}
        >
          <div style={{ minWidth: 0 }}>
            {title && (
              <div
                style={{
                  fontSize: "var(--cyn-font-size-h4)",
                  fontWeight: 600,
                  color: "var(--cyn-text-primary)",
                  lineHeight: 1.3,
                }}
              >
                {title}
              </div>
            )}
            {description && (
              <div
                style={{
                  marginTop: 4,
                  fontSize: "var(--cyn-font-size-sm)",
                  color: "var(--cyn-text-tertiary)",
                }}
              >
                {description}
              </div>
            )}
          </div>
          {actions && <div style={{ flexShrink: 0 }}>{actions}</div>}
        </div>
      )}
      {children && (
        <div style={{ padding: padded ? "var(--cyn-space-5)" : 0 }}>
          {children}
        </div>
      )}
      {footer && (
        <div
          style={{
            padding: "var(--cyn-space-3) var(--cyn-space-5)",
            borderTop: "1px solid var(--cyn-border-subtle)",
            background: "var(--cyn-surface-subtle)",
          }}
        >
          {footer}
        </div>
      )}
    </div>
  );
}