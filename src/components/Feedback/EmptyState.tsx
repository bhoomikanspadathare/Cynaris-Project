import type { ReactNode } from "react";

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: "var(--cyn-space-12) var(--cyn-space-6)",
        border: "1px dashed var(--cyn-border-default)",
        borderRadius: "var(--cyn-radius-card)",
        background: "var(--cyn-surface-subtle)",
      }}
    >
      {icon && (
        <div
          aria-hidden="true"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 48,
            height: 48,
            borderRadius: "var(--cyn-radius-full)",
            background: "var(--cyn-surface-muted)",
            color: "var(--cyn-text-tertiary)",
            marginBottom: "var(--cyn-space-3)",
          }}
        >
          {icon}
        </div>
      )}
      <h3
        style={{
          margin: 0,
          fontSize: "var(--cyn-font-size-h4)",
          fontWeight: 600,
          color: "var(--cyn-text-primary)",
        }}
      >
        {title}
      </h3>
      {description && (
        <p
          style={{
            marginTop: 6,
            marginBottom: action ? "var(--cyn-space-4)" : 0,
            maxWidth: 400,
            fontSize: "var(--cyn-font-size-sm)",
            color: "var(--cyn-text-tertiary)",
            lineHeight: 1.6,
          }}
        >
          {description}
        </p>
      )}
      {action}
    </div>
  );
}