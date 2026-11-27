export interface SkeletonProps {
  width?: string | number;
  height?: string | number;
  radius?: string;
  lines?: number;
}

export function Skeleton({
  width = "100%",
  height = 16,
  radius = "var(--cyn-radius-sm)",
  lines,
}: SkeletonProps) {
  const bg = "var(--cyn-surface-muted)";

  if (lines && lines > 1) {
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            style={{
              width: i === lines - 1 ? "60%" : width,
              height,
              borderRadius: radius,
              background: bg,
              animation: "cyn-pulse 1.6s ease-in-out infinite",
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      style={{
        width,
        height,
        borderRadius: radius,
        background: bg,
        animation: "cyn-pulse 1.6s ease-in-out infinite",
      }}
    />
  );
}