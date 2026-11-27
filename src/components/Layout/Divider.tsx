export interface DividerProps {
  orientation?: "horizontal" | "vertical";
  label?: string;
}

export function Divider({ orientation = "horizontal", label }: DividerProps) {
  if (orientation === "vertical") {
    return (
      <div
        aria-hidden="true"
        style={{
          width: 1,
          alignSelf: "stretch",
          minHeight: 16,
          background: "var(--cyn-border-default)",
          marginInline: "var(--cyn-space-2)",
        }}
      />
    );
  }

  if (label) {
    return (
      <div
        role="separator"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "var(--cyn-space-3)",
          marginBlock: "var(--cyn-space-4)",
        }}
      >
        <span style={{ flex: 1, height: 1, background: "var(--cyn-border-default)" }} />
        <span
          style={{
            fontSize: "var(--cyn-font-size-xs)",
            color: "var(--cyn-text-tertiary)",
            textTransform: "uppercase",
            letterSpacing: "var(--cyn-tracking-wide)",
          }}
        >
          {label}
        </span>
        <span style={{ flex: 1, height: 1, background: "var(--cyn-border-default)" }} />
      </div>
    );
  }

  return (
    <hr
      style={{
        border: "none",
        height: 1,
        background: "var(--cyn-border-default)",
        marginBlock: "var(--cyn-space-4)",
      }}
    />
  );
}