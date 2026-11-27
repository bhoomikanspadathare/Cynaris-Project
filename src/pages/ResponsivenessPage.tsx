import type { ReactNode } from "react";
import { PageHeader } from "../dashboard";
import { Card } from "../components/Layout";
import { Badge } from "../components/DataDisplay";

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
    <section style={{ marginBottom: "var(--cyn-space-10)" }}>
      <h2
        style={{
          fontSize: "var(--cyn-font-size-h2)",
          fontWeight: 600,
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
            marginBottom: "var(--cyn-space-4)",
            color: "var(--cyn-text-tertiary)",
            fontSize: "var(--cyn-font-size-sm)",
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

const tiers = [
  { name: "Mobile", range: "320–767px", notes: "Sidebar hidden, hamburger drawer, single-column grids, horizontal scroll on tables." },
  { name: "Tablet", range: "768–1023px", notes: "Two-column grids, sidebar still hidden, topbar unchanged." },
  { name: "Desktop", range: "1024–1439px", notes: "Sidebar visible (240px), full topbar, 3–4 column grids." },
  { name: "Large desktop", range: "1440px+", notes: "Content max-width caps at 1080–1280px; no over-wide line lengths." },
];

export function ResponsivenessPage() {
  return (
    <div
      style={{
        maxWidth: 880,
        margin: "0 auto",
        padding: "var(--cyn-space-12) var(--cyn-space-8) var(--cyn-space-24)",
      }}
    >
      <PageHeader
        eyebrow="Week 10 · Quality"
        title="Responsiveness"
        description="Layout behavior across the four supported viewport tiers. Resize the browser to test live."
      />

      <Section
        title="Viewport tiers"
        description="Breakpoints from foundations/breakpoints.ts. The dashboard collapses below 900px."
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gap: "var(--cyn-space-4)",
          }}
        >
          {tiers.map((t) => (
            <Card key={t.name} title={t.name} description={t.range}>
              <div
                style={{
                  fontSize: "var(--cyn-font-size-sm)",
                  color: "var(--cyn-text-secondary)",
                  lineHeight: 1.6,
                }}
              >
                {t.notes}
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        title="What was fixed this week"
        description="Issues caught during the viewport audit and resolved."
      >
        <Card padded={false}>
          <div style={{ padding: "0 var(--cyn-space-4)" }}>
            {[
              ["Mobile sidebar", "Replaced CSS `display: none` with a real focus-trapped drawer."],
              ["Tables at 320px", "Wrapped Table in an overflow-x: auto container; no page overflow."],
              ["Command palette on mobile", "Max-width 100% with 16px padding; input stays focused."],
              ["Modals on mobile", "Panel max-width 90vw; content scrolls internally."],
              ["Search button label", "Collapses to icon-only below 640px via class hooks."],
              ["Topbar wrapping", "Uses flex with gap; no width overflow at 320px."],
              ["Dialog padding", "Uses var(--cyn-space-4) so it scales cleanly at 320."],
            ].map(([label, detail]) => (
              <div
                key={label}
                style={{
                  display: "grid",
                  gridTemplateColumns: "minmax(180px, 1fr) 2fr",
                  gap: "var(--cyn-space-3)",
                  padding: "12px 0",
                  borderBottom: "1px solid var(--cyn-border-subtle)",
                }}
              >
                <div style={{ fontWeight: 500, color: "var(--cyn-text-primary)" }}>
                  {label}
                </div>
                <div style={{ color: "var(--cyn-text-tertiary)", fontSize: "var(--cyn-font-size-sm)" }}>
                  {detail}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </Section>

      <Section
        title="Test manually"
        description="Open DevTools device emulation and check each tier."
      >
        <div style={{ display: "flex", gap: "var(--cyn-space-2)", flexWrap: "wrap" }}>
          {["320", "375", "768", "1024", "1440"].map((w) => (
            <Badge key={w} variant="info">
              {w}px
            </Badge>
          ))}
        </div>
      </Section>
    </div>
  );
}

export default ResponsivenessPage;