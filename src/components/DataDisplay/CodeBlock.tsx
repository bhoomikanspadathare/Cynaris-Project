import { useState } from "react";
import { Check, Copy } from "lucide-react";

export interface CodeBlockProps {
  code: string;
  language?: string;
}

export function CodeBlock({ code, language = "tsx" }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard unavailable — no-op
    }
  };

  return (
    <div
      style={{
        position: "relative",
        background: "var(--cyn-color-neutral-900)",
        borderRadius: "var(--cyn-radius-card)",
        overflow: "hidden",
        border: "1px solid var(--cyn-border-subtle)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 12px",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <span
          style={{
            fontSize: "var(--cyn-font-size-xs)",
            color: "var(--cyn-color-neutral-400)",
            fontFamily: "var(--cyn-font-mono)",
            textTransform: "uppercase",
            letterSpacing: "var(--cyn-tracking-wide)",
          }}
        >
          {language}
        </span>
        <button
          onClick={copy}
          aria-label={copied ? "Copied" : "Copy code"}
          style={{
            background: "transparent",
            border: "none",
            cursor: "pointer",
            color: copied
              ? "var(--cyn-status-success-fg)"
              : "var(--cyn-color-neutral-400)",
            display: "flex",
            alignItems: "center",
            gap: 4,
            fontSize: "var(--cyn-font-size-xs)",
            padding: 4,
          }}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre
        style={{
          margin: 0,
          padding: "var(--cyn-space-4)",
          overflowX: "auto",
          fontFamily: "var(--cyn-font-mono)",
          fontSize: "var(--cyn-font-size-sm)",
          lineHeight: 1.6,
          color: "var(--cyn-color-neutral-100)",
        }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}