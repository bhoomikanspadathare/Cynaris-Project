import { useState } from "react";
import { Check, Copy } from "lucide-react";

export interface CopyButtonProps {
  value: string;
  label?: string;
  size?: "sm" | "md";
}

export function CopyButton({ value, label = "Copy", size = "sm" }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const onClick = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard unavailable
    }
  };

  const dims = size === "sm" ? 24 : 32;
  const iconSize = size === "sm" ? 12 : 14;

  return (
    <button
      onClick={onClick}
      aria-label={copied ? "Copied" : label}
      title={copied ? "Copied" : label}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 4,
        height: dims,
        minWidth: dims,
        padding: size === "sm" ? "0 6px" : "0 10px",
        borderRadius: "var(--cyn-radius-sm)",
        border: "1px solid var(--cyn-border-default)",
        background: "var(--cyn-surface-default)",
        color: copied
          ? "var(--cyn-status-success-fg)"
          : "var(--cyn-text-tertiary)",
        cursor: "pointer",
        fontSize: "var(--cyn-font-size-xs)",
        fontFamily: "var(--cyn-font-mono)",
        transition: "var(--cyn-transition-color)",
      }}
    >
      {copied ? <Check size={iconSize} /> : <Copy size={iconSize} />}
    </button>
  );
}