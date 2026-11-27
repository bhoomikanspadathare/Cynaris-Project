import { CynarisIcon } from "./CynarisIcon";

export interface CynarisLogoPrimaryProps {
  size?: number;
  showTagline?: boolean;
  className?: string;
}

export function CynarisLogoPrimary({
  size = 32,
  showTagline = false,
  className,
}: CynarisLogoPrimaryProps) {
  const iconSize = size;
  const wordSize = Math.round(size * 0.62);

  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: `${Math.round(size * 0.3)}px`,
        color: "var(--cyn-color-neutral-900)",
      }}
    >
      <CynarisIcon size={iconSize} />
      <span
        style={{
          display: "inline-flex",
          flexDirection: "column",
          lineHeight: 1,
        }}
      >
        <span
          style={{
            fontFamily: "var(--cyn-font-sans)",
            fontSize: `${wordSize}px`,
            fontWeight: 700,
            letterSpacing: "var(--cyn-tracking-tight)",
            color: "inherit",
          }}
        >
          CYNARIS
        </span>
        {showTagline && (
          <span
            style={{
              marginTop: `${Math.max(2, Math.round(size * 0.12))}px`,
              fontFamily: "var(--cyn-font-sans)",
              fontSize: `${Math.max(9, Math.round(size * 0.22))}px`,
              fontWeight: 500,
              letterSpacing: "var(--cyn-tracking-wide)",
              textTransform: "uppercase",
              color: "var(--cyn-color-neutral-500)",
            }}
          >
            Design System
          </span>
        )}
      </span>
    </span>
  );
}

export default CynarisLogoPrimary;