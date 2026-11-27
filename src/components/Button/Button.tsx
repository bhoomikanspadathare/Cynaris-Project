import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Loader2 } from "lucide-react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "destructive"
  | "icon";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  children?: ReactNode;
}

const sizeStyles: Record<ButtonSize, React.CSSProperties> = {
  sm: {
    height: 32,
    paddingInline: "var(--cyn-space-3)",
    fontSize: "var(--cyn-font-size-sm)",
    gap: "var(--cyn-space-1)",
    borderRadius: "var(--cyn-radius-control)",
  },
  md: {
    height: 40,
    paddingInline: "var(--cyn-space-4)",
    fontSize: "var(--cyn-font-size-body)",
    gap: "var(--cyn-space-2)",
    borderRadius: "var(--cyn-radius-control)",
  },
  lg: {
    height: 48,
    paddingInline: "var(--cyn-space-5)",
    fontSize: "var(--cyn-font-size-body-lg)",
    gap: "var(--cyn-space-2)",
    borderRadius: "var(--cyn-radius-control)",
  },
};

const iconSizeStyles: Record<ButtonSize, React.CSSProperties> = {
  sm: { width: 32, height: 32, borderRadius: "var(--cyn-radius-control)" },
  md: { width: 40, height: 40, borderRadius: "var(--cyn-radius-control)" },
  lg: { width: 48, height: 48, borderRadius: "var(--cyn-radius-control)" },
};

function variantStyles(
  variant: ButtonVariant,
  disabled: boolean
): React.CSSProperties {
  const base: React.CSSProperties = {
    border: "1px solid transparent",
    fontFamily: "var(--cyn-font-sans)",
    fontWeight: 500,
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    transition: "var(--cyn-transition-color)",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    whiteSpace: "nowrap",
    userSelect: "none",
  };

  switch (variant) {
    case "primary":
      return {
        ...base,
        background: "var(--cyn-action-primary-bg)",
        color: "var(--cyn-action-primary-fg)",
        borderColor: "var(--cyn-action-primary-border)",
      };
    case "secondary":
      return {
        ...base,
        background: "var(--cyn-color-neutral-100)",
        color: "var(--cyn-text-primary)",
        borderColor: "var(--cyn-border-default)",
      };
    case "outline":
      return {
        ...base,
        background: "transparent",
        color: "var(--cyn-text-primary)",
        borderColor: "var(--cyn-border-default)",
      };
    case "ghost":
      return {
        ...base,
        background: "transparent",
        color: "var(--cyn-text-primary)",
      };
    case "destructive":
      return {
        ...base,
        background: "var(--cyn-status-danger-fg)",
        color: "var(--cyn-text-inverse)",
        borderColor: "var(--cyn-status-danger-fg)",
      };
    case "icon":
      return {
        ...base,
        background: "transparent",
        color: "var(--cyn-text-primary)",
        padding: 0,
      };
  }
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      loading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      disabled = false,
      children,
      style,
      ...rest
    },
    ref
  ) => {
    const isDisabled = disabled || loading;
    const isIconOnly = variant === "icon";

    const sizing = isIconOnly ? iconSizeStyles[size] : sizeStyles[size];

    return (
      <button
        ref={ref}
        disabled={isDisabled}
        aria-busy={loading || undefined}
        style={{
          ...variantStyles(variant, isDisabled),
          ...sizing,
          ...(fullWidth ? { width: "100%" } : {}),
          ...style,
        }}
        {...rest}
      >
        {loading ? (
          <Loader2
            size={size === "sm" ? 14 : size === "lg" ? 20 : 16}
            aria-hidden="true"
            style={{ animation: "cyn-spin 0.8s linear infinite" }}
          />
        ) : (
          leftIcon
        )}
        {!isIconOnly && children}
        {!loading && !isIconOnly && rightIcon}
      </button>
    );
  }
);

Button.displayName = "Button";