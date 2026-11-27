export type AvatarSize = "sm" | "md" | "lg";

const sizes: Record<AvatarSize, { size: number; font: string }> = {
  sm: { size: 24, font: "var(--cyn-font-size-xs)" },
  md: { size: 32, font: "var(--cyn-font-size-sm)" },
  lg: { size: 40, font: "var(--cyn-font-size-body)" },
};

export interface AvatarProps {
  name: string;
  src?: string;
  size?: AvatarSize;
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function Avatar({ name, src, size = "md" }: AvatarProps) {
  const dims = sizes[size];
  return (
    <span
      aria-label={name}
      title={name}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: dims.size,
        height: dims.size,
        flexShrink: 0,
        borderRadius: "var(--cyn-radius-full)",
        background: src ? undefined : "var(--cyn-color-primary-500)",
        color: "var(--cyn-text-inverse)",
        fontSize: dims.font,
        fontWeight: 600,
        overflow: "hidden",
      }}
    >
      {src ? (
        <img
          src={src}
          alt=""
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        initials(name)
      )}
    </span>
  );
}