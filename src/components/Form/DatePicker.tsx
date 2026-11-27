import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { Calendar } from "lucide-react";
import { FieldHint, FieldLabel } from "../Input/TextInput";

export interface DatePickerProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: string;
  error?: string;
  hint?: string;
  fullWidth?: boolean;
}

export const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(
  (
    { label, error, hint, fullWidth = true, id, disabled, required, ...rest },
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
            position: "relative",
            display: "flex",
            alignItems: "center",
            height: 40,
            background: disabled
              ? "var(--cyn-surface-muted)"
              : "var(--cyn-surface-default)",
            border: `1px solid ${
              error
                ? "var(--cyn-status-danger-fg)"
                : "var(--cyn-border-default)"
            }`,
            borderRadius: "var(--cyn-radius-control)",
            paddingInline: "var(--cyn-space-3)",
            opacity: disabled ? 0.6 : 1,
          }}
        >
          <Calendar
            size={16}
            aria-hidden="true"
            style={{ color: "var(--cyn-text-tertiary)", marginRight: 8 }}
          />
          <input
            ref={ref}
            id={inputId}
            type="date"
            disabled={disabled}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? hintId : undefined}
            style={{
              flex: 1,
              height: "100%",
              border: "none",
              outline: "none",
              background: "transparent",
              color: "var(--cyn-text-primary)",
              fontFamily: "var(--cyn-font-sans)",
              fontSize: "var(--cyn-font-size-body)",
            }}
            {...rest}
          />
        </div>
        <FieldHint id={hintId} error={error} hint={hint} />
      </div>
    );
  }
);

DatePicker.displayName = "DatePicker";