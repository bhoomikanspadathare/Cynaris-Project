import { forwardRef, useId, type CSSProperties } from "react";
import {
  FieldHint,
  FieldLabel,
  inputSizeStyles,
  type InputSize,
} from "./TextInput";

export interface TextareaProps {
  label?: string;
  error?: string;
  hint?: string;
  size?: InputSize;
  fullWidth?: boolean;
  id?: string;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  rows?: number;
  maxLength?: number;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  name?: string;
  style?: CSSProperties;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      hint,
      size = "md",
      fullWidth = true,
      id,
      disabled = false,
      required,
      rows = 4,
      style,
      ...rest
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const hintId = `${inputId}-hint`;
    const sizing = inputSizeStyles[size];

    return (
      <div style={{ width: fullWidth ? "100%" : "auto" }}>
        {label && (
          <FieldLabel htmlFor={inputId} required={required}>
            {label}
          </FieldLabel>
        )}
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          disabled={disabled}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? hintId : undefined}
          style={{
            width: "100%",
            padding: "var(--cyn-space-2) var(--cyn-space-3)",
            fontSize: sizing.fontSize,
            borderRadius: "var(--cyn-radius-control)",
            background: disabled
              ? "var(--cyn-surface-muted)"
              : "var(--cyn-surface-default)",
            border: `1px solid ${
              error
                ? "var(--cyn-status-danger-fg)"
                : "var(--cyn-border-default)"
            }`,
            color: "var(--cyn-text-primary)",
            fontFamily: "var(--cyn-font-sans)",
            outline: "none",
            resize: "vertical",
            transition: "var(--cyn-transition-color)",
            opacity: disabled ? 0.6 : 1,
            boxSizing: "border-box",
            ...style,
          }}
          {...rest}
        />
        <FieldHint id={hintId} error={error} hint={hint} />
      </div>
    );
  }
);

Textarea.displayName = "Textarea";