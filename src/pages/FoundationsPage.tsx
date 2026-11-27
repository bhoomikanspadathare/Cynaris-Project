import type { ReactNode } from "react";

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section style={{ marginBottom: 56 }}>
      <h2
        style={{
          fontSize: "var(--cyn-text-h2-size)",
          fontWeight: "var(--cyn-text-h2-weight)",
          lineHeight: "var(--cyn-text-h2-lh)",
          letterSpacing: "var(--cyn-tracking-tight)",
          color: "var(--cyn-text-primary)",
          margin: 0,
        }}
      >
        {title}
      </h2>
      {description && (
        <p
          style={{
            marginTop: 8,
            marginBottom: 24,
            color: "var(--cyn-text-tertiary)",
            fontSize: "var(--cyn-text-body-size)",
            maxWidth: 640,
          }}
        >
          {description}
        </p>
      )}
      {children}
    </section>
  );
}

function Card({ children }: { children: ReactNode }) {
  return (
    <div
      style={{
        border: "1px solid var(--cyn-border-default)",
        borderRadius: "var(--cyn-radius-card)",
        background: "var(--cyn-surface-default)",
        overflow: "hidden",
      }}
    >
      {children}
    </div>
  );
}

const spacingScale = [
  { token: "--cyn-space-1", value: "4px" },
  { token: "--cyn-space-2", value: "8px" },
  { token: "--cyn-space-3", value: "12px" },
  { token: "--cyn-space-4", value: "16px" },
  { token: "--cyn-space-5", value: "20px" },
  { token: "--cyn-space-6", value: "24px" },
  { token: "--cyn-space-8", value: "32px" },
  { token: "--cyn-space-10", value: "40px" },
  { token: "--cyn-space-12", value: "48px" },
  { token: "--cyn-space-16", value: "64px" },
  { token: "--cyn-space-20", value: "80px" },
  { token: "--cyn-space-24", value: "96px" },
];

const semanticColorGroups = [
  {
    title: "Surfaces",
    rows: [
      ["--cyn-surface-default", "var(--cyn-surface-default)"],
      ["--cyn-surface-subtle", "var(--cyn-surface-subtle)"],
      ["--cyn-surface-muted", "var(--cyn-surface-muted)"],
      ["--cyn-surface-sunken", "var(--cyn-surface-sunken)"],
      ["--cyn-surface-inverse", "var(--cyn-surface-inverse)"],
    ] as const,
  },
  {
    title: "Text",
    rows: [
      ["--cyn-text-primary", "var(--cyn-text-primary)"],
      ["--cyn-text-secondary", "var(--cyn-text-secondary)"],
      ["--cyn-text-tertiary", "var(--cyn-text-tertiary)"],
      ["--cyn-text-placeholder", "var(--cyn-text-placeholder)"],
      ["--cyn-text-disabled", "var(--cyn-text-disabled)"],
      ["--cyn-text-link", "var(--cyn-text-link)"],
    ] as const,
  },
  {
    title: "Borders",
    rows: [
      ["--cyn-border-subtle", "var(--cyn-border-subtle)"],
      ["--cyn-border-default", "var(--cyn-border-default)"],
      ["--cyn-border-strong", "var(--cyn-border-strong)"],
      ["--cyn-border-focus", "var(--cyn-border-focus)"],
    ] as const,
  },
  {
    title: "Action",
    rows: [
      ["--cyn-action-primary-bg", "var(--cyn-action-primary-bg)"],
      ["--cyn-action-primary-bg-hover", "var(--cyn-action-primary-bg-hover)"],
      ["--cyn-action-primary-bg-active", "var(--cyn-action-primary-bg-active)"],
      ["--cyn-action-secondary-bg", "var(--cyn-action-secondary-bg)"],
      ["--cyn-action-ghost-bg-hover", "var(--cyn-action-ghost-bg-hover)"],
    ] as const,
  },
  {
    title: "Status",
    rows: [
      ["--cyn-status-success-fg", "var(--cyn-status-success-fg)"],
      ["--cyn-status-warning-fg", "var(--cyn-status-warning-fg)"],
      ["--cyn-status-danger-fg", "var(--cyn-status-danger-fg)"],
      ["--cyn-status-info-fg", "var(--cyn-status-info-fg)"],
    ] as const,
  },
];

const shadowRows = [
  { token: "--cyn-shadow-xs", value: "0 1px 2px" },
  { token: "--cyn-shadow-sm", value: "0 1px 3px" },
  { token: "--cyn-shadow-md", value: "0 4px 8px" },
  { token: "--cyn-shadow-lg", value: "0 12px 24px" },
  { token: "--cyn-shadow-xl", value: "0 24px 48px" },
];

const zRows = [
  ["--cyn-z-base", "0"],
  ["--cyn-z-raised", "10"],
  ["--cyn-z-dropdown", "100"],
  ["--cyn-z-sticky", "200"],
  ["--cyn-z-overlay", "300"],
  ["--cyn-z-modal", "400"],
  ["--cyn-z-popover", "500"],
  ["--cyn-z-toast", "600"],
  ["--cyn-z-tooltip", "700"],
] as const;

const transitionRows = [
  ["--cyn-duration-fast", "150ms"],
  ["--cyn-duration-base", "200ms"],
  ["--cyn-duration-slow", "250ms"],
] as const;

const breakpointRows = [
  ["--cyn-breakpoint-sm", "640px"],
  ["--cyn-breakpoint-md", "768px"],
  ["--cyn-breakpoint-lg", "1024px"],
  ["--cyn-breakpoint-xl", "1280px"],
  ["--cyn-breakpoint-2xl", "1536px"],
] as const;

export function FoundationsPage() {
  return (
    <div
      style={{
        maxWidth: 1080,
        margin: "0 auto",
        padding: "var(--cyn-space-12) var(--cyn-space-6) var(--cyn-space-24)",
      }}
    >
      <header style={{ marginBottom: 56 }}>
        <div
          style={{
            fontSize: "var(--cyn-text-xs-size)",
            fontWeight: "var(--cyn-text-xs-weight)",
            letterSpacing: "var(--cyn-text-xs-ls)",
            textTransform: "uppercase",
            color: "var(--cyn-text-link)",
            marginBottom: 12,
          }}
        >
          Week 3 · Foundations
        </div>
        <h1
          style={{
            fontSize: "var(--cyn-text-display-size)",
            fontWeight: "var(--cyn-text-display-weight)",
            lineHeight: "var(--cyn-text-display-lh)",
            letterSpacing: "var(--cyn-text-display-ls)",
            color: "var(--cyn-text-primary)",
            margin: 0,
          }}
        >
          Design Token Foundation
        </h1>
        <p
          style={{
            marginTop: 16,
            maxWidth: 640,
            fontSize: "var(--cyn-text-body-lg-size)",
            color: "var(--cyn-text-tertiary)",
            lineHeight: "var(--cyn-text-body-lh)",
          }}
        >
          Every value on this page is consumed through a semantic token.
          Change a primitive in <code>brand.css</code>, and the entire system
          updates — no component touched.
        </p>
      </header>

      <Section
        title="Spacing Scale"
        description="4px base unit. Twelve steps from 0 to 96px."
      >
        <Card>
          {spacingScale.map((s, i) => (
            <div
              key={s.token}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "10px 16px",
                borderTop:
                  i === 0 ? "none" : "1px solid var(--cyn-border-subtle)",
              }}
            >
              <code
                style={{
                  width: 160,
                  fontFamily: "var(--cyn-font-mono)",
                  fontSize: "var(--cyn-text-xs-size)",
                  color: "var(--cyn-text-secondary)",
                }}
              >
                {s.token}
              </code>
              <div
                style={{
                  width: `var(${s.token})`,
                  height: 16,
                  background: "var(--cyn-action-primary-bg)",
                  borderRadius: "var(--cyn-radius-sm)",
                }}
              />
              <code
                style={{
                  marginLeft: "auto",
                  fontFamily: "var(--cyn-font-mono)",
                  fontSize: "var(--cyn-text-xs-size)",
                  color: "var(--cyn-text-tertiary)",
                }}
              >
                {s.value}
              </code>
            </div>
          ))}
        </Card>
      </Section>

      <Section
        title="Semantic Color Roles"
        description="Components reference these, never raw primitives."
      >
        {semanticColorGroups.map((group) => (
          <div key={group.title} style={{ marginBottom: 20 }}>
            <h3
              style={{
                fontSize: "var(--cyn-text-sm-size)",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "var(--cyn-tracking-wide)",
                color: "var(--cyn-text-tertiary)",
                margin: "0 0 8px",
              }}
            >
              {group.title}
            </h3>
            <Card>
              {group.rows.map(([token, value], i) => (
                <div
                  key={token}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    padding: "10px 16px",
                    borderTop:
                      i === 0 ? "none" : "1px solid var(--cyn-border-subtle)",
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      flexShrink: 0,
                      borderRadius: "var(--cyn-radius-sm)",
                      border: "1px solid var(--cyn-border-default)",
                      background: value,
                    }}
                  />
                  <code
                    style={{
                      flex: 1,
                      fontFamily: "var(--cyn-font-mono)",
                      fontSize: "var(--cyn-text-xs-size)",
                      color: "var(--cyn-text-secondary)",
                    }}
                  >
                    {token}
                  </code>
                </div>
              ))}
            </Card>
          </div>
        ))}
      </Section>

      <Section
        title="Elevation"
        description="Shadows express depth only. Cards use borders; overlays use shadows."
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
            gap: "var(--cyn-space-4)",
          }}
        >
          {shadowRows.map((s) => (
            <div
              key={s.token}
              style={{
                background: "var(--cyn-surface-default)",
                border: "1px solid var(--cyn-border-subtle)",
                borderRadius: "var(--cyn-radius-md)",
                padding: "var(--cyn-space-5)",
                textAlign: "center",
                boxShadow: `var(${s.token})`,
              }}
            >
              <div
                style={{
                  fontFamily: "var(--cyn-font-mono)",
                  fontSize: "var(--cyn-text-xs-size)",
                  color: "var(--cyn-text-secondary)",
                }}
              >
                {s.token.replace("--cyn-shadow-", "")}
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: "var(--cyn-font-mono)",
                  fontSize: "10px",
                  color: "var(--cyn-text-tertiary)",
                }}
              >
                {s.value}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        title="Motion"
        description="Fast for state, slow for overlays."
      >
        <Card>
          {transitionRows.map(([token, value]) => (
            <div
              key={token}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "12px 16px",
                borderTop: "1px solid var(--cyn-border-subtle)",
              }}
            >
              <div style={{ width: 80 }}>
                <div
                  style={{
                    height: 8,
                    background: "var(--cyn-action-primary-bg)",
                    borderRadius: "var(--cyn-radius-full)",
                  }}
                />
              </div>
              <code
                style={{
                  flex: 1,
                  fontFamily: "var(--cyn-font-mono)",
                  fontSize: "var(--cyn-text-xs-size)",
                  color: "var(--cyn-text-secondary)",
                }}
              >
                {token}
              </code>
              <code
                style={{
                  fontFamily: "var(--cyn-font-mono)",
                  fontSize: "var(--cyn-text-xs-size)",
                  color: "var(--cyn-text-tertiary)",
                }}
              >
                {value}
              </code>
            </div>
          ))}
        </Card>
      </Section>

      <Section
        title="Z-Index Layers"
        description="Nine named layers. Never use arbitrary z-index values."
      >
        <Card>
          {zRows.map(([token, value], i) => (
            <div
              key={token}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "12px 16px",
                borderTop:
                  i === 0 ? "none" : "1px solid var(--cyn-border-subtle)",
              }}
            >
              <code
                style={{
                  flex: 1,
                  fontFamily: "var(--cyn-font-mono)",
                  fontSize: "var(--cyn-text-xs-size)",
                  color: "var(--cyn-text-secondary)",
                }}
              >
                {token}
              </code>
              <code
                style={{
                  fontFamily: "var(--cyn-font-mono)",
                  fontSize: "var(--cyn-text-xs-size)",
                  color: "var(--cyn-text-tertiary)",
                }}
              >
                {value}
              </code>
            </div>
          ))}
        </Card>
      </Section>

      <Section
        title="Breakpoints"
        description="Mirrored in breakpoints.ts for JS media-query logic."
      >
        <Card>
          {breakpointRows.map(([token, value], i) => (
            <div
              key={token}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                padding: "12px 16px",
                borderTop:
                  i === 0 ? "none" : "1px solid var(--cyn-border-subtle)",
              }}
            >
              <code
                style={{
                  flex: 1,
                  fontFamily: "var(--cyn-font-mono)",
                  fontSize: "var(--cyn-text-xs-size)",
                  color: "var(--cyn-text-secondary)",
                }}
              >
                {token}
              </code>
              <code
                style={{
                  fontFamily: "var(--cyn-font-mono)",
                  fontSize: "var(--cyn-text-xs-size)",
                  color: "var(--cyn-text-tertiary)",
                }}
              >
                {value}
              </code>
            </div>
          ))}
        </Card>
      </Section>
    </div>
  );
}

export default FoundationsPage;