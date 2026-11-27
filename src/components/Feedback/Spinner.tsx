import { Loader2 } from "lucide-react";

export interface SpinnerProps {
  size?: number;
  label?: string;
}

export function Spinner({ size = 20, label = "Loading" }: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      style={{ display: "inline-flex", color: "var(--cyn-action-primary-bg)" }}
    >
      <Loader2
        size={size}
        aria-hidden="true"
        style={{ animation: "cyn-spin 0.8s linear infinite" }}
      />
    </span>
  );
}