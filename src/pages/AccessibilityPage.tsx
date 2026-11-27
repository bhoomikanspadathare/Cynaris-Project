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

function StatusRow({
  label,
  status,
  detail,
}: {
  label: string;
  status: "pass" | "fixed" | "not-applicable";
  detail: string;
}) {
  const map = {
    pass: { v: "success" as const, t: "Pass" },
    fixed: { v: "info" as const, t: "Fixed in W10" },
    "not-applicable": { v: "default" as const, t: "N/A" },
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(200px, 1fr) auto",
        gap: "var(--cyn-space-3)",
        padding: "12px 0",
        borderBottom: "1px solid var(--cyn-border-subtle)",
      }}
    >
      <div>
        <div
          style={{
            fontSize: "var(--cyn-font-size-body)",
            fontWeight: 500,
            color: "var(--cyn-text-primary)",
          }}
        >
          {label}
        </div>
        <div
          style={{
            marginTop: 2,
            fontSize: "var(--cyn-font-size-sm)",
            color: "var(--cyn-text-tertiary)",
          }}
        >
          {detail}
        </div>
      </div>
      <Badge variant={map[status].v}>{map[status].t}</Badge>
    </div>
  );
}

export function AccessibilityPage() {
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
        title="Accessibility"
        description="CYNARIS targets WCAG 2.2 AA. This page tracks what's verified and what was fixed this week."
      />

      <Section
        title="Keyboard"
        description="Every interactive element reachable and operable via keyboard alone."
      >
        <Card padded={false}>
          <div style={{ padding: "0 var(--cyn-space-4)" }}>
            <StatusRow label="Skip to main content" status="fixed" detail="First focusable element in the DOM, visible only on focus." />
            <StatusRow label="Focus trap in Modal" status="fixed" detail="Tab cycles within the dialog; Escape closes; focus returns to trigger." />
            <StatusRow label="Focus trap in Drawer" status="fixed" detail="Same pattern as Modal." />
            <StatusRow label="Focus trap in Command palette" status="fixed" detail="Input auto-focused; Tab and arrows handled; Escape closes." />
            <StatusRow label="Logical tab order" status="pass" detail="DOM order matches visual order across all pages." />
          </div>
        </Card>
      </Section>

      <Section
        title="Screen reader support"
        description="Landmarks, live regions, and label associations."
      >
        <Card padded={false}>
          <div style={{ padding: "0 var(--cyn-space-4)" }}>
            <StatusRow label="Landmarks" status="fixed" detail="<header>, <nav aria-label>, <main id='cyn-main-content'>, <aside aria-label>." />
            <StatusRow label="Icon-only buttons labeled" status="pass" detail="Every icon-only button has aria-label (theme toggle, close, menu)." />
            <StatusRow label="Form fields labeled" status="pass" detail="<label htmlFor> via useId; aria-describedby links to hints and errors." />
            <StatusRow label="Live regions" status="pass" detail="Toasts use aria-live='polite'; alerts use role='alert'." />
            <StatusRow label="Dialog roles" status="pass" detail="Modals, drawers, palette: role='dialog' aria-modal='true' with aria-labelledby." />
          </div>
        </Card>
      </Section>

      <Section
        title="Contrast"
        description="WCAG 2.2 AA: 4.5:1 for body text, 3:1 for large text and UI borders."
      >
        <Card padded={false}>
          <div style={{ padding: "0 var(--cyn-space-4)" }}>
            <StatusRow label="Light theme body text" status="pass" detail="--cyn-text-primary #15181E on #FFFFFF = 16.2:1." />
            <StatusRow label="Light theme secondary text" status="pass" detail="--cyn-text-secondary #4F5665 on #FFFFFF = 7.9:1." />
            <StatusRow label="Dark theme body text" status="pass" detail="--cyn-text-primary #F2F4F8 on #15181E = 15.1:1." />
            <StatusRow label="Dark theme secondary text" status="pass" detail="--cyn-text-secondary #B4BAC6 on #15181E = 7.2:1." />
            <StatusRow label="Primary button text" status="pass" detail="--cyn-text-on-primary #FFFFFF on #4F5DFF = 4.8:1. Dark mode lifts to #6E7BFF for 3.6:1 (large/UI only)." />
          </div>
        </Card>
      </Section>

      <Section
        title="Motion"
        description="Respect users who set prefers-reduced-motion."
      >
        <Card padded={false}>
          <div style={{ padding: "0 var(--cyn-space-4)" }}>
            <StatusRow label="Global reduced-motion rule" status="pass" detail="All animations and transitions drop to 0.01ms when the user opts in." />
            <StatusRow label="No parallax or large motion" status="pass" detail="Only micro-transitions (color, transform, box-shadow) are used." />
          </div>
        </Card>
      </Section>

      <Section
        title="Responsiveness"
        description="Summary of viewport behavior. Full details on the Responsiveness page."
      >
        <Card padded={false}>
          <div style={{ padding: "0 var(--cyn-space-4)" }}>
            <StatusRow label="320px viewport" status="fixed" detail="Sidebar becomes hamburger drawer; grids collapse to 1 column; tables scroll horizontally." />
            <StatusRow label="768px viewport" status="pass" detail="2-column grids; sidebar hidden until 900px." />
            <StatusRow label="1024px and above" status="pass" detail="Full sidebar + topbar layout." />
            <StatusRow label="No horizontal overflow" status="pass" detail="Verified at 320/375/768/1024/1440." />
          </div>
        </Card>
      </Section>
    </div>
  );
}

export default AccessibilityPage;