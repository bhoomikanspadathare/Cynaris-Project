import type { ReactNode } from "react";

export type Trend = "up" | "down" | "neutral";

export interface StatCardProps {
  label: string;
  value: string | number;
  delta?: string;
  trend?: Trend;
  icon?: ReactNode;
}

const trendColor: Record<Trend, string> = {
  up: "var(--cyn-status-success-fg)",
  down: "var(--cyn-status-danger-fg)",
  neutral: "var(--cyn-text-tertiary)",
};

const trendArrow: Record<Trend, string> = {
  up: "↑",
  down: "↓",
  neutral: "→",
};

export function StatCard({
  label,
  value,
  delta,
  trend = "neutral",
  icon,
}: StatCardProps) {
  return (
    <div
      style={{
        background: "var(--cyn-surface-default)",
        border: "1px solid var(--cyn-border-default)",
        borderRadius: "var(--cyn-radius-card)",
        padding: "var(--cyn-space-5)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--cyn-space-2)",
        }}
      >
        <span
          style={{
            fontSize: "var(--cyn-font-size-sm)",
            color: "var(--cyn-text-tertiary)",
          }}
        >
          {label}
        </span>
        {icon && (
          <span aria-hidden="true" style={{ color: "var(--cyn-text-tertiary)" }}>
            {icon}
          </span>
        )}
      </div>
      <div
        style={{
          marginTop: "var(--cyn-space-2)",
          fontSize: "var(--cyn-font-size-h2)",
          fontWeight: 700,
          color: "var(--cyn-text-primary)",
          lineHeight: 1.1,
        }}
      >
        {value}
      </div>
      {delta && (
        <div
          style={{
            marginTop: "var(--cyn-space-1)",
            fontSize: "var(--cyn-font-size-xs)",
            color: trendColor[trend],
          }}
        >
          {trendArrow[trend]} {delta}
        </div>
      )}
    </div>
  );
}