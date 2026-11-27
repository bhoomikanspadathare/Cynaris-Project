import {
  CynarisIcon,
  CynarisLogoPrimary,
  CynarisLogoSecondary,
} from "../brand";

/* ---------- tiny presentational helpers (local to this page) ---------- */

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section style={{ marginBottom: 56 }}>
      <h2
        style={{
          fontSize: "var(--cyn-font-size-h2)",
          fontWeight: 600,
          letterSpacing: "var(--cyn-tracking-tight)",
          color: "var(--cyn-color-neutral-900)",
          margin: 0,
          lineHeight: "var(--cyn-line-height-tight)",
        }}
      >
        {title}
      </h2>
      {description && (
        <p
          style={{
            marginTop: 8,
            marginBottom: 24,
            color: "var(--cyn-color-neutral-500)",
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

function Swatch({ token, hex }: { token: string; hex: string }) {
  return (
    <div style={{ minWidth: 0 }}>
      <div
        style={{
          height: 56,
          borderRadius: "var(--cyn-radius-md)",
          background: `var(${token})`,
          border: "1px solid var(--cyn-color-neutral-200)",
        }}
      />
      <div
        style={{
          marginTop: 6,
          fontSize: "var(--cyn-font-size-xs)",
          fontWeight: 500,
          color: "var(--cyn-color-neutral-700)",
          fontFamily: "var(--cyn-font-mono)",
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {token.replace("--cyn-color-", "")}
      </div>
      <div
        style={{
          fontSize: "var(--cyn-font-size-xs)",
          color: "var(--cyn-color-neutral-500)",
          fontFamily: "var(--cyn-font-mono)",
        }}
      >
        {hex}
      </div>
    </div>
  );
}

function Palette({
  title,
  swatches,
}: {
  title: string;
  swatches: { token: string; hex: string }[];
}) {
  return (
    <div style={{ marginBottom: 28 }}>
      <h3
        style={{
          fontSize: "var(--cyn-font-size-sm)",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "var(--cyn-tracking-wide)",
          color: "var(--cyn-color-neutral-500)",
          margin: "0 0 12px",
        }}
      >
        {title}
      </h3>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(112px, 1fr))",
          gap: 12,
        }}
      >
        {swatches.map((s) => (
          <Swatch key={s.token} {...s} />
        ))}
      </div>
    </div>
  );
}

/* ---------- data ---------- */

const primary = [
  { token: "--cyn-color-primary-50", hex: "#EEF0FF" },
  { token: "--cyn-color-primary-100", hex: "#DCE0FF" },
  { token: "--cyn-color-primary-200", hex: "#BCC3FF" },
  { token: "--cyn-color-primary-300", hex: "#959FFF" },
  { token: "--cyn-color-primary-400", hex: "#6E7BFF" },
  { token: "--cyn-color-primary-500", hex: "#4F5DFF" },
  { token: "--cyn-color-primary-600", hex: "#3A46E0" },
  { token: "--cyn-color-primary-700", hex: "#2E37B0" },
  { token: "--cyn-color-primary-800", hex: "#232A85" },
  { token: "--cyn-color-primary-900", hex: "#181D5C" },
];

const secondary = [
  { token: "--cyn-color-secondary-50", hex: "#E6FBF6" },
  { token: "--cyn-color-secondary-100", hex: "#C2F5EA" },
  { token: "--cyn-color-secondary-300", hex: "#5FDCC2" },
  { token: "--cyn-color-secondary-500", hex: "#14B89A" },
  { token: "--cyn-color-secondary-700", hex: "#0B7A66" },
  { token: "--cyn-color-secondary-900", hex: "#06453A" },
];

const neutrals = [
  { token: "--cyn-color-neutral-0", hex: "#FFFFFF" },
  { token: "--cyn-color-neutral-50", hex: "#F7F8FA" },
  { token: "--cyn-color-neutral-100", hex: "#EEF0F4" },
  { token: "--cyn-color-neutral-200", hex: "#DDE1E8" },
  { token: "--cyn-color-neutral-300", hex: "#C3C9D4" },
  { token: "--cyn-color-neutral-400", hex: "#9AA2B1" },
  { token: "--cyn-color-neutral-500", hex: "#6E7686" },
  { token: "--cyn-color-neutral-600", hex: "#4F5665" },
  { token: "--cyn-color-neutral-700", hex: "#3A404C" },
  { token: "--cyn-color-neutral-800", hex: "#262B34" },
  { token: "--cyn-color-neutral-900", hex: "#15181E" },
];

const status = [
  { token: "--cyn-color-success-500", hex: "#1FA97A" },
  { token: "--cyn-color-warning-500", hex: "#D99A0B" },
  { token: "--cyn-color-danger-500", hex: "#D64545" },
  { token: "--cyn-color-info-500", hex: "#3A7BD5" },
];

const typeScale = [
  { name: "Display", token: "--cyn-font-size-display", size: "48px", weight: 700 },
  { name: "H1", token: "--cyn-font-size-h1", size: "36px", weight: 700 },
  { name: "H2", token: "--cyn-font-size-h2", size: "28px", weight: 600 },
  { name: "H3", token: "--cyn-font-size-h3", size: "22px", weight: 600 },
  { name: "H4", token: "--cyn-font-size-h4", size: "18px", weight: 600 },
  { name: "Body Large", token: "--cyn-font-size-body-lg", size: "17px", weight: 400 },
  { name: "Body", token: "--cyn-font-size-body", size: "15px", weight: 400 },
  { name: "Small", token: "--cyn-font-size-sm", size: "13px", weight: 400 },
  { name: "Extra Small", token: "--cyn-font-size-xs", size: "12px", weight: 500 },
];

const radii = [
  { token: "--cyn-radius-none", label: "none · 0" },
  { token: "--cyn-radius-sm", label: "sm · 4" },
  { token: "--cyn-radius-md", label: "md · 8" },
  { token: "--cyn-radius-lg", label: "lg · 12" },
  { token: "--cyn-radius-xl", label: "xl · 16" },
  { token: "--cyn-radius-full", label: "full" },
];

/* ---------- page ---------- */

export function BrandPage() {
  return (
    <div
      style={{
        maxWidth: 1080,
        margin: "0 auto",
        padding: "48px 24px 96px",
      }}
    >
      {/* Header */}
      <header style={{ marginBottom: 56 }}>
        <div
          style={{
            fontSize: "var(--cyn-font-size-xs)",
            fontWeight: 600,
            letterSpacing: "var(--cyn-tracking-wide)",
            textTransform: "uppercase",
            color: "var(--cyn-color-primary-600)",
            marginBottom: 12,
          }}
        >
          Week 2 · Brand Identity
        </div>
        <h1
          style={{
            fontSize: "var(--cyn-font-size-display)",
            fontWeight: 700,
            letterSpacing: "var(--cyn-tracking-tight)",
            lineHeight: "var(--cyn-line-height-tight)",
            color: "var(--cyn-color-neutral-900)",
            margin: 0,
          }}
        >
          CYNARIS Brand Foundation
        </h1>
        <p
          style={{
            marginTop: 16,
            maxWidth: 640,
            fontSize: "var(--cyn-font-size-body-lg)",
            color: "var(--cyn-color-neutral-500)",
            lineHeight: "var(--cyn-line-height-normal)",
          }}
        >
          A precise, calm, technical identity — hexagonal geometry, restrained
          indigo, and a single token-core. This page is the living proof that
          every Week 2 decision is rendered from centralized CSS variables.
        </p>
      </header>

      {/* Logo system */}
      <Section
        title="Logo System"
        description="Primary horizontal lockup, stacked secondary lockup, and the standalone brand icon."
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 16,
          }}
        >
          {[
            {
              label: "Primary · horizontal",
              node: <CynarisLogoPrimary size={40} showTagline />,
            },
            {
              label: "Secondary · stacked",
              node: <CynarisLogoSecondary width={200} />,
            },
            {
              label: "Icon · standalone",
              node: (
                <CynarisIcon size={64} title="Cynaris brand icon" />
              ),
            },
          ].map(({ label, node }) => (
            <div
              key={label}
              style={{
                border: "1px solid var(--cyn-color-neutral-200)",
                borderRadius: "var(--cyn-radius-lg)",
                background: "var(--cyn-color-neutral-0)",
                padding: 32,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 20,
                minHeight: 180,
              }}
            >
              {node}
              <span
                style={{
                  fontSize: "var(--cyn-font-size-xs)",
                  fontWeight: 500,
                  letterSpacing: "var(--cyn-tracking-wide)",
                  textTransform: "uppercase",
                  color: "var(--cyn-color-neutral-500)",
                }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>

        {/* On dark */}
        <div
          style={{
            marginTop: 16,
            borderRadius: "var(--cyn-radius-lg)",
            background: "var(--cyn-color-neutral-900)",
            padding: 32,
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: 40,
            color: "var(--cyn-color-neutral-0)",
          }}
        >
          <span style={{ color: "var(--cyn-color-neutral-0)" }}>
            <CynarisLogoPrimary size={36} showTagline />
          </span>
          <span style={{ color: "var(--cyn-color-neutral-0)" }}>
            <CynarisIcon size={48} title="Cynaris icon on dark" />
          </span>
        </div>
      </Section>

      {/* Color */}
      <Section
        title="Color Palette"
        description="Primary indigo drives action, teal supports, warm slate carries structure, status colors communicate state."
      >
        <Palette title="Primary — Cynaris Indigo" swatches={primary} />
        <Palette title="Secondary — Cynaris Teal" swatches={secondary} />
        <Palette title="Neutrals — Cynaris Slate" swatches={neutrals} />
        <Palette title="Status" swatches={status} />
      </Section>

      {/* Typography */}
      <Section
        title="Typography"
        description="Inter for UI, JetBrains Mono for tokens and code. A nine-step scale, no arbitrary sizes."
      >
        <div
          style={{
            border: "1px solid var(--cyn-color-neutral-200)",
            borderRadius: "var(--cyn-radius-lg)",
            background: "var(--cyn-color-neutral-0)",
            overflow: "hidden",
          }}
        >
          {typeScale.map((t, i) => (
            <div
              key={t.token}
              style={{
                display: "flex",
                alignItems: "baseline",
                gap: 24,
                padding: "16px 24px",
                borderTop:
                  i === 0 ? "none" : "1px solid var(--cyn-color-neutral-100)",
              }}
            >
              <div
                style={{
                  width: 110,
                  flexShrink: 0,
                  fontSize: "var(--cyn-font-size-xs)",
                  fontWeight: 500,
                  textTransform: "uppercase",
                  letterSpacing: "var(--cyn-tracking-wide)",
                  color: "var(--cyn-color-neutral-500)",
                }}
              >
                {t.name}
              </div>
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  fontFamily: "var(--cyn-font-sans)",
                  fontSize: `var(${t.token})`,
                  fontWeight: t.weight,
                  lineHeight: 1.2,
                  color: "var(--cyn-color-neutral-900)",
                  letterSpacing: t.size === "48px" || t.size === "36px" ? "var(--cyn-tracking-tight)" : "normal",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                The quick brown fox
              </div>
              <div
                style={{
                  flexShrink: 0,
                  fontFamily: "var(--cyn-font-mono)",
                  fontSize: "var(--cyn-font-size-xs)",
                  color: "var(--cyn-color-neutral-400)",
                }}
              >
                {t.size}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Radii */}
      <Section
        title="Borders & Radii"
        description="One border weight for surfaces, one for focus. Radii step 4 → 8 → 12 → 16, nested elements one step smaller."
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
            gap: 12,
          }}
        >
          {radii.map((r) => (
            <div key={r.token} style={{ textAlign: "center" }}>
              <div
                style={{
                  height: 72,
                  borderRadius: `var(${r.token})`,
                  border: "var(--cyn-border-emphasis) solid var(--cyn-color-primary-500)",
                  background: "var(--cyn-color-primary-50)",
                }}
              />
              <div
                style={{
                  marginTop: 8,
                  fontFamily: "var(--cyn-font-mono)",
                  fontSize: "var(--cyn-font-size-xs)",
                  color: "var(--cyn-color-neutral-600)",
                }}
              >
                {r.label}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Principles */}
      <Section
        title="Visual Principles"
        description="The rules every future component in this system will be judged against."
      >
        <ol
          style={{
            margin: 0,
            paddingLeft: 0,
            listStyle: "none",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 12,
          }}
        >
          {[
            ["One idea per surface.", "Each panel answers one question."],
            ["Space is structure.", "Use the spacing scale, never arbitrary margins."],
            ["Contrast is a feature.", "WCAG AA minimum: 4.5:1 body, 3:1 large."],
            ["Borders over shadows.", "Hairline 1px borders; elevation only for overlays."],
            ["Color earns its place.", "Primary marks the one action that matters."],
            ["Motion is feedback.", "150ms state, 250ms overlays, ease-out."],
            ["No decoration without function.", "Every pixel justifies its existence."],
          ].map(([title, body], i) => (
            <li
              key={title}
              style={{
                border: "1px solid var(--cyn-color-neutral-200)",
                borderRadius: "var(--cyn-radius-md)",
                background: "var(--cyn-color-neutral-0)",
                padding: 20,
              }}
            >
              <div
                style={{
                  fontFamily: "var(--cyn-font-mono)",
                  fontSize: "var(--cyn-font-size-xs)",
                  color: "var(--cyn-color-primary-600)",
                  marginBottom: 6,
                }}
              >
                0{i + 1}
              </div>
              <div
                style={{
                  fontSize: "var(--cyn-font-size-body)",
                  fontWeight: 600,
                  color: "var(--cyn-color-neutral-900)",
                }}
              >
                {title}
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontSize: "var(--cyn-font-size-sm)",
                  color: "var(--cyn-color-neutral-500)",
                  lineHeight: "var(--cyn-line-height-normal)",
                }}
              >
                {body}
              </div>
            </li>
          ))}
        </ol>
      </Section>
    </div>
  );
}

export default BrandPage;