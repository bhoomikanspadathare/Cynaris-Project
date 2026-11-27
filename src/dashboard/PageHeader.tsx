import type { ReactNode } from "react";

export interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: PageHeaderProps) {
  return (
    <header style={{ marginBottom: "var(--cyn-space-10)" }}>
      {eyebrow && (
        <div
          style={{
            fontSize: "var(--cyn-font-size-xs)",
            fontWeight: 600,
            letterSpacing: "var(--cyn-tracking-wide)",
            textTransform: "uppercase",
            color: "var(--cyn-text-link)",
            marginBottom: 10,
          }}
        >
          {eyebrow}
        </div>
      )}
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "var(--cyn-space-4)",
          flexWrap: "wrap",
        }}
      >
        <div>
          <h1
            style={{
              fontSize: "var(--cyn-font-size-display)",
              fontWeight: 700,
              letterSpacing: "var(--cyn-tracking-tight)",
              color: "var(--cyn-text-primary)",
              margin: 0,
              lineHeight: 1.1,
            }}
          >
            {title}
          </h1>
          {description && (
            <p
              style={{
                marginTop: "var(--cyn-space-3)",
                maxWidth: 640,
                fontSize: "var(--cyn-font-size-body-lg)",
                color: "var(--cyn-text-tertiary)",
                lineHeight: 1.55,
              }}
            >
              {description}
            </p>
          )}
        </div>
        {actions && <div style={{ flexShrink: 0 }}>{actions}</div>}
      </div>
    </header>
  );
}