import { CynarisIcon } from "./CynarisIcon";

export interface CynarisLogoSecondaryProps {
  width?: number;
  className?: string;
}

export function CynarisLogoSecondary({
  width = 160,
  className,
}: CynarisLogoSecondaryProps) {
  const iconSize = Math.round(width * 0.42);
  const wordSize = Math.round(width * 0.19);

  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: `${Math.round(width * 0.08)}px`,
        color: "var(--cyn-color-neutral-900)",
      }}
    >
      <CynarisIcon size={iconSize} />
      <span
        style={{
          fontFamily: "var(--cyn-font-sans)",
          fontSize: `${wordSize}px`,
          fontWeight: 700,
          letterSpacing: "0.12em",
          lineHeight: 1,
          color: "inherit",
        }}
      >
        CYNARIS
      </span>
      <span
        aria-hidden="true"
        style={{
          width: `${Math.round(width * 0.5)}px`,
          height: "1px",
          background: "var(--cyn-color-neutral-300)",
        }}
      />
      <span
        style={{
          fontFamily: "var(--cyn-font-sans)",
          fontSize: `${Math.max(10, Math.round(width * 0.07))}px`,
          fontWeight: 500,
          letterSpacing: "var(--cyn-tracking-wide)",
          textTransform: "uppercase",
          color: "var(--cyn-color-neutral-500)",
        }}
      >
        Design System
      </span>
    </span>
  );
}

export default CynarisLogoSecondary;