import type { ReactNode } from "react";
import { CheckCircle2, AlertCircle, Info } from "lucide-react";

export type FormMessageVariant = "error" | "success" | "info";

export interface FormMessageProps {
  variant?: FormMessageVariant;
  children: ReactNode;
}

const colorMap: Record<FormMessageVariant, { fg: string; Icon: typeof AlertCircle }> = {
  error: { fg: "var(--cyn-status-danger-fg)", Icon: AlertCircle },
  success: { fg: "var(--cyn-status-success-fg)", Icon: CheckCircle2 },
  info: { fg: "var(--cyn-status-info-fg)", Icon: Info },
};

export function FormMessage({
  variant = "error",
  children,
}: FormMessageProps) {
  const { fg, Icon } = colorMap[variant];
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "var(--cyn-space-2)",
        fontSize: "var(--cyn-font-size-sm)",
        color: fg,
      }}
    >
      <Icon size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }} />
      <span>{children}</span>
    </div>
  );
}