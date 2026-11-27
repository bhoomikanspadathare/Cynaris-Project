import { useState, type ReactNode } from "react";
import { CopyButton } from "./CopyButton";

export interface PropRow {
  name: string;
  type: string;
  default?: string;
  description: string;
}

export interface DocSectionProps {
  id: string;
  title: string;
  description?: string;
  preview: ReactNode;
  code: string;
  language?: string;
  props?: PropRow[];
}

type Tab = "preview" | "code" | "props";

export function DocSection({
  id,
  title,
  description,
  preview,
  code,
  language = "tsx",
  props,
}: DocSectionProps) {
  const [tab, setTab] = useState<Tab>("preview");

  const tabBtn = (t: Tab, label: string) => (
    <button
      key={t}
      role="tab"
      aria-selected={tab === t}
      onClick={() => setTab(t)}
      style={{
        padding: "6px 12px",
        fontSize: "var(--cyn-font-size-xs)",
        fontWeight: 500,
        textTransform: "uppercase",
        letterSpacing: "var(--cyn-tracking-wide)",
        background: "transparent",
        border: "none",
        borderBottom: `2px solid ${
          tab === t ? "var(--cyn-action-primary-bg)" : "transparent"
        }`,
        color:
          tab === t
            ? "var(--cyn-text-primary)"
            : "var(--cyn-text-tertiary)",
        cursor: "pointer",
        fontFamily: "inherit",
        marginBottom: -1,
      }}
    >
      {label}
    </button>
  );

  return (
    <section id={id} style={{ marginBottom: "var(--cyn-space-16)" }}>
      <div style={{ marginBottom: "var(--cyn-space-4)" }}>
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
              marginTop: 6,
              color: "var(--cyn-text-tertiary)",
              fontSize: "var(--cyn-font-size-sm)",
              maxWidth: 640,
            }}
          >
            {description}
          </p>
        )}
      </div>

      <div
        style={{
          border: "1px solid var(--cyn-border-default)",
          borderRadius: "var(--cyn-radius-card)",
          background: "var(--cyn-surface-default)",
          overflow: "hidden",
        }}
      >
        <div
          role="tablist"
          style={{
            display: "flex",
            gap: 4,
            borderBottom: "1px solid var(--cyn-border-default)",
            padding: "0 var(--cyn-space-3)",
            background: "var(--cyn-surface-subtle)",
          }}
        >
          {tabBtn("preview", "Preview")}
          {tabBtn("code", "Code")}
          {props && props.length > 0 && tabBtn("props", "Props")}
        </div>

        {tab === "preview" && (
          <div style={{ padding: "var(--cyn-space-6)" }}>{preview}</div>
        )}

        {tab === "code" && (
          <div style={{ position: "relative" }}>
            <div
              style={{
                position: "absolute",
                top: 8,
                right: 8,
                zIndex: 1,
              }}
            >
              <CopyButton value={code} />
            </div>
            <pre
              style={{
                margin: 0,
                padding: "var(--cyn-space-5)",
                background: "var(--cyn-color-neutral-900)",
                color: "var(--cyn-color-neutral-100)",
                fontFamily: "var(--cyn-font-mono)",
                fontSize: "var(--cyn-font-size-sm)",
                lineHeight: 1.6,
                overflowX: "auto",
              }}
            >
              <code>{code}</code>
            </pre>
            <div
              style={{
                position: "absolute",
                bottom: 8,
                right: 12,
                fontSize: "var(--cyn-font-size-xs)",
                color: "var(--cyn-color-neutral-400)",
                fontFamily: "var(--cyn-font-mono)",
              }}
            >
              {language}
            </div>
          </div>
        )}

        {tab === "props" && props && (
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "var(--cyn-font-size-sm)" }}>
              <thead>
                <tr>
                  {["Prop", "Type", "Default", "Description"].map((h) => (
                    <th
                      key={h}
                      style={{
                        textAlign: "left",
                        padding: "10px 14px",
                        fontSize: "var(--cyn-font-size-xs)",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "var(--cyn-tracking-wide)",
                        color: "var(--cyn-text-tertiary)",
                        borderBottom: "1px solid var(--cyn-border-default)",
                        background: "var(--cyn-surface-subtle)",
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {props.map((p, i) => (
                  <tr
                    key={p.name}
                    style={{
                      borderTop:
                        i === 0
                          ? "none"
                          : "1px solid var(--cyn-border-subtle)",
                    }}
                  >
                    <td
                      style={{
                        padding: "10px 14px",
                        fontFamily: "var(--cyn-font-mono)",
                        fontSize: "var(--cyn-font-size-xs)",
                        color: "var(--cyn-text-primary)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {p.name}
                    </td>
                    <td
                      style={{
                        padding: "10px 14px",
                        fontFamily: "var(--cyn-font-mono)",
                        fontSize: "var(--cyn-font-size-xs)",
                        color: "var(--cyn-text-secondary)",
                      }}
                    >
                      {p.type}
                    </td>
                    <td
                      style={{
                        padding: "10px 14px",
                        fontFamily: "var(--cyn-font-mono)",
                        fontSize: "var(--cyn-font-size-xs)",
                        color: "var(--cyn-text-tertiary)",
                      }}
                    >
                      {p.default ?? "—"}
                    </td>
                    <td
                      style={{
                        padding: "10px 14px",
                        color: "var(--cyn-text-secondary)",
                      }}
                    >
                      {p.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}