import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";

export type InputSize = "sm" | "md" | "lg";

export interface TextInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: string;
  error?: string;
  hint?: string;
  size?: InputSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

export const inputSizeStyles: Record<InputSize, React.CSSProperties> = {
  sm: {
    height: 32,
    paddingInline: "var(--cyn-space-2)",
    fontSize: "var(--cyn-font-size-sm)",
    borderRadius: "var(--cyn-radius-control)",
  },
  md: {
    height: 40,
    paddingInline: "var(--cyn-space-3)",
    fontSize: "var(--cyn-font-size-body)",
    borderRadius: "var(--cyn-radius-control)",
  },
  lg: {
    height: 48,
    paddingInline: "var(--cyn-space-4)",
    fontSize: "var(--cyn-font-size-body-lg)",
    borderRadius: "var(--cyn-radius-control)",
  },
};

export function inputWrapperStyle(
  hasError: boolean,
  disabled: boolean
): React.CSSProperties {
  return {
    display: "flex",
    alignItems: "center",
    gap: "var(--cyn-space-2)",
    background: disabled
      ? "var(--cyn-surface-muted)"
      : "var(--cyn-surface-default)",
    border: `1px solid ${
      hasError ? "var(--cyn-status-danger-fg)" : "var(--cyn-border-default)"
    }`,
    transition: "var(--cyn-transition-color)",
    opacity: disabled ? 0.6 : 1,
    width: "100%",
  };
}

export const inputInnerStyle: React.CSSProperties = {
  flex: 1,
  minWidth: 0,
  border: "none",
  outline: "none",
  background: "transparent",
  color: "var(--cyn-text-primary)",
  fontFamily: "var(--cyn-font-sans)",
  height: "100%",
};

export function FieldLabel({
  htmlFor,
  children,
  required,
}: {
  htmlFor: string;
  children: ReactNode;
  required?: boolean;
}) {
  return (
    <label
      htmlFor={htmlFor}
      style={{
        display: "block",
        marginBottom: "var(--cyn-space-1)",
        fontSize: "var(--cyn-font-size-sm)",
        fontWeight: 500,
        color: "var(--cyn-text-secondary)",
      }}
    >
      {children}
      {required && (
        <span aria-hidden="true" style={{ color: "var(--cyn-status-danger-fg)" }}>
          {" "}*
        </span>
      )}
    </label>
  );
}

export function FieldHint({
  id,
  error,
  hint,
}: {
  id: string;
  error?: string;
  hint?: string;
}) {
  if (!error && !hint) return null;
  return (
    <div
      id={id}
      style={{
        marginTop: "var(--cyn-space-1)",
        fontSize: "var(--cyn-font-size-xs)",
        color: error
          ? "var(--cyn-status-danger-fg)"
          : "var(--cyn-text-tertiary)",
      }}
    >
      {error ?? hint}
    </div>
  );
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  (
    {
      label,
      error,
      hint,
      size = "md",
      leftIcon,
      rightIcon,
      fullWidth = true,
      id,
      disabled = false,
      required,
      style,
      ...rest
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const hintId = `${inputId}-hint`;

    return (
      <div style={{ width: fullWidth ? "100%" : "auto" }}>
        {label && (
          <FieldLabel htmlFor={inputId} required={required}>
            {label}
          </FieldLabel>
        )}
        <div
          style={{
            ...inputWrapperStyle(Boolean(error), disabled),
            ...inputSizeStyles[size],
            ...style,
          }}
        >
          {leftIcon && (
            <span aria-hidden="true" style={{ display: "flex", color: "var(--cyn-text-tertiary)" }}>
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? hintId : undefined}
            style={inputInnerStyle}
            {...rest}
          />
          {rightIcon && (
            <span aria-hidden="true" style={{ display: "flex", color: "var(--cyn-text-tertiary)" }}>
              {rightIcon}
            </span>
          )}
        </div>
        <FieldHint id={hintId} error={error} hint={hint} />
      </div>
    );
  }
);

TextInput.displayName = "TextInput";