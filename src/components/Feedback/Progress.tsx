export interface ProgressProps {
  value?: number;
  max?: number;
  indeterminate?: boolean;
  size?: "sm" | "md";
}

export function Progress({
  value = 0,
  max = 100,
  indeterminate = false,
  size = "md",
}: ProgressProps) {
  const height = size === "sm" ? 4 : 8;
  const pct = Math.max(0, Math.min(100, (value / max) * 100));

  return (
    <div
      role="progressbar"
      aria-valuenow={indeterminate ? undefined : Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
      style={{
        width: "100%",
        height,
        background: "var(--cyn-surface-muted)",
        borderRadius: "var(--cyn-radius-full)",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {indeterminate ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            width: "40%",
            background: "var(--cyn-action-primary-bg)",
            borderRadius: "var(--cyn-radius-full)",
            animation: "cyn-progress-indeterminate 1.4s var(--cyn-ease-in-out) infinite",
          }}
        />
      ) : (
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            background: "var(--cyn-action-primary-bg)",
            borderRadius: "var(--cyn-radius-full)",
            transition: "width var(--cyn-duration-base) var(--cyn-ease-out)",
          }}
        />
      )}
    </div>
  );
}