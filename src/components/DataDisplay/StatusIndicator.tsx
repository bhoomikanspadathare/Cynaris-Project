export type StatusTone = "online" | "away" | "offline" | "busy";

const tones: Record<StatusTone, string> = {
  online: "var(--cyn-status-success-fg)",
  away: "var(--cyn-status-warning-fg)",
  busy: "var(--cyn-status-danger-fg)",
  offline: "var(--cyn-color-neutral-400)",
};

export interface StatusIndicatorProps {
  tone: StatusTone;
  label?: string;
}

const defaultLabels: Record<StatusTone, string> = {
  online: "Online",
  away: "Away",
  busy: "Busy",
  offline: "Offline",
};

export function StatusIndicator({ tone, label }: StatusIndicatorProps) {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        fontSize: "var(--cyn-font-size-sm)",
        color: "var(--cyn-text-secondary)",
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: 8,
          height: 8,
          borderRadius: "var(--cyn-radius-full)",
          background: tones[tone],
          flexShrink: 0,
        }}
      />
      {label ?? defaultLabels[tone]}
    </span>
  );
}