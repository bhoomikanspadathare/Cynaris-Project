import type { SVGProps } from "react";

export interface CynarisIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
  title?: string;
}

export function CynarisIcon({
  size = 24,
  title,
  className,
  ...rest
}: CynarisIconProps) {
  const labelled = Boolean(title);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={labelled ? "img" : undefined}
      aria-hidden={labelled ? undefined : true}
      aria-label={title}
      className={className}
      {...rest}
    >
      {labelled && <title>{title}</title>}
      <path
        d="M16 2.5 27.7 9.25v13.5L16 29.5 4.3 22.75V9.25L16 2.5Z"
        stroke="currentColor"
        strokeWidth={2.25}
        strokeLinejoin="round"
      />
      <path
        d="M27.7 13.5h-5.2v5h5.2"
        stroke="currentColor"
        strokeWidth={2.25}
        strokeLinejoin="round"
      />
      <circle cx={16} cy={16} r={3.1} fill="currentColor" />
    </svg>
  );
}

export default CynarisIcon;