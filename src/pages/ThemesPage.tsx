import type { ReactNode } from "react";
import { useTheme } from "../theme";
import { Button } from "../components/Button";
import { TextInput } from "../components/Input";
import { Card } from "../components/Layout";
import { Badge } from "../components/DataDisplay";
import { AlertBanner, Progress } from "../components/Feedback";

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
    <section style={{ marginBottom: "var(--cyn-space-12)" }}>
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
            marginBottom: "var(--cyn-space-6)",
            color: "var(--cyn-text-tertiary)",
            fontSize: "var(--cyn-font-size-body)",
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

function TokenTile({ name, token }: { name: string; token: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--cyn-space-2)",
        padding: "var(--cyn-space-2)",
        border: "1px solid var(--cyn-border-subtle)",
        borderRadius: "var(--cyn-radius-md)",
        background: "var(--cyn-surface-default)",
      }}
    >
      <div
        style={{
          width: 24,
          height: 24,
          borderRadius: "var(--cyn-radius-sm)",
          background: `var(${token})`,
          border: "1px solid var(--cyn-border-default)",
          flexShrink: 0,
        }}
      />
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontSize: "var(--cyn-font-size-xs)",
            fontWeight: 500,
            color: "var(--cyn-text-primary)",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {name}
        </div>
        <code
          style={{
            fontSize: "10px",
            color: "var(--cyn-text-tertiary)",
            fontFamily: "var(--cyn-font-mono)",
          }}
        >
          {token}
        </code>
      </div>
    </div>
  );
}

const surfaceTokens = [
  ["Default", "--cyn-surface-default"],
  ["Subtle", "--cyn-surface-subtle"],
  ["Muted", "--cyn-surface-muted"],
  ["Raised", "--cyn-surface-raised"],
  ["Sunken", "--cyn-surface-sunken"],
  ["Inverse", "--cyn-surface-inverse"],
];

const textTokens = [
  ["Primary", "--cyn-text-primary"],
  ["Secondary", "--cyn-text-secondary"],
  ["Tertiary", "--cyn-text-tertiary"],
  ["Placeholder", "--cyn-text-placeholder"],
  ["Disabled", "--cyn-text-disabled"],
  ["Link", "--cyn-text-link"],
];

const borderTokens = [
  ["Subtle", "--cyn-border-subtle"],
  ["Default", "--cyn-border-default"],
  ["Strong", "--cyn-border-strong"],
  ["Focus", "--cyn-border-focus"],
];

const actionTokens = [
  ["Primary bg", "--cyn-action-primary-bg"],
  ["Primary hover", "--cyn-action-primary-bg-hover"],
  ["Secondary bg", "--cyn-action-secondary-bg"],
];

export function ThemesPage() {
  const { theme, resolvedTheme } = useTheme();

  return (
    <div
      style={{
        maxWidth: 1080,
        margin: "0 auto",
        padding: "var(--cyn-space-12) var(--cyn-space-6) var(--cyn-space-24)",
      }}
    >
      <header style={{ marginBottom: "var(--cyn-space-12)" }}>
        <div
          style={{
            fontSize: "var(--cyn-font-size-xs)",
            fontWeight: 600,
            letterSpacing: "var(--cyn-tracking-wide)",
            textTransform: "uppercase",
            color: "var(--cyn-text-link)",
            marginBottom: 12,
          }}
        >
          Week 8 · Themes
        </div>
        <h1
          style={{
            fontSize: "var(--cyn-text-display-size)",
            fontWeight: 700,
            color: "var(--cyn-text-primary)",
            margin: 0,
          }}
        >
          Light & Dark Themes
        </h1>
        <p
          style={{
            marginTop: 16,
            maxWidth: 640,
            fontSize: "var(--cyn-font-size-body-lg)",
            color: "var(--cyn-text-tertiary)",
          }}
        >
          Toggle between light, dark, and system themes in the header.
          Every value below re-resolves from the same semantic token —
          no component code changes between themes.
        </p>
        <div
          style={{
            display: "inline-flex",
            gap: 8,
            marginTop: 20,
            padding: "6px 12px",
            borderRadius: "var(--cyn-radius-full)",
            background: "var(--cyn-surface-muted)",
            fontSize: "var(--cyn-font-size-sm)",
            color: "var(--cyn-text-secondary)",
          }}
        >
          <span>
            Preference: <strong>{theme}</strong>
          </span>
          <span style={{ color: "var(--cyn-text-tertiary)" }}>·</span>
          <span>
            Rendering: <strong>{resolvedTheme}</strong>
          </span>
        </div>
      </header>

      <Section
        title="Surfaces"
        description="Layer one on top of another. Subtle is the app background; default is a card."
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: "var(--cyn-space-3)",
          }}
        >
          {surfaceTokens.map(([name, token]) => (
            <TokenTile key={token} name={name} token={token} />
          ))}
        </div>
      </Section>

      <Section title="Text colors">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: "var(--cyn-space-3)",
          }}
        >
          {textTokens.map(([name, token]) => (
            <TokenTile key={token} name={name} token={token} />
          ))}
        </div>
      </Section>

      <Section title="Borders">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: "var(--cyn-space-3)",
          }}
        >
          {borderTokens.map(([name, token]) => (
            <TokenTile key={token} name={name} token={token} />
          ))}
        </div>
      </Section>

      <Section title="Actions">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
            gap: "var(--cyn-space-3)",
          }}
        >
          {actionTokens.map(([name, token]) => (
            <TokenTile key={token} name={name} token={token} />
          ))}
        </div>
      </Section>

      <Section
        title="Components in this theme"
        description="Every component below uses only semantic tokens. Flip the theme to verify."
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--cyn-space-4)" }}>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "var(--cyn-space-3)" }}>
            <TextInput label="Text input" placeholder="Type here…" />
            <TextInput label="With error" error="Something is wrong." defaultValue="bad" />
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <Badge variant="default">Default</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="success" dot>Success</Badge>
            <Badge variant="warning" dot>Warning</Badge>
            <Badge variant="danger" dot>Danger</Badge>
            <Badge variant="info">Info</Badge>
          </div>
          <Card title="Card surface" description="This card sits on --cyn-surface-default.">
            <div style={{ color: "var(--cyn-text-secondary)", fontSize: "var(--cyn-font-size-sm)" }}>
              Body text uses --cyn-text-secondary. Borders use --cyn-border-default.
            </div>
          </Card>
          <AlertBanner variant="info" title="Heads up">
            Alert banners use status tokens which have separate dark values.
          </AlertBanner>
          <Progress value={62} />
        </div>
      </Section>
    </div>
  );
}

export default ThemesPage;