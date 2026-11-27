import { forwardRef, useId } from "react";
import { ChevronDown } from "lucide-react";
import { FieldHint, FieldLabel } from "../Input/TextInput";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  label?: string;
  error?: string;
  hint?: string;
  options: SelectOption[];
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  name?: string;
  fullWidth?: boolean;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      error,
      hint,
      options,
      placeholder,
      value,
      defaultValue,
      onChange,
      disabled = false,
      required,
      id,
      name,
      fullWidth = true,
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
            position: "relative",
            display: "flex",
            alignItems: "center",
            background: disabled
              ? "var(--cyn-surface-muted)"
              : "var(--cyn-surface-default)",
            border: `1px solid ${
              error
                ? "var(--cyn-status-danger-fg)"
                : "var(--cyn-border-default)"
            }`,
            borderRadius: "var(--cyn-radius-control)",
            height: 40,
            paddingLeft: "var(--cyn-space-3)",
            paddingRight: "var(--cyn-space-2)",
            opacity: disabled ? 0.6 : 1,
          }}
        >
          <select
            ref={ref}
            id={inputId}
            name={name}
            value={value}
            defaultValue={defaultValue}
            disabled={disabled}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? hintId : undefined}
            onChange={(e) => onChange?.(e.target.value)}
            style={{
              flex: 1,
              height: "100%",
              border: "none",
              outline: "none",
              background: "transparent",
              color: "var(--cyn-text-primary)",
              fontFamily: "var(--cyn-font-sans)",
              fontSize: "var(--cyn-font-size-body)",
              appearance: "none",
              cursor: disabled ? "not-allowed" : "pointer",
            }}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            aria-hidden="true"
            style={{
              color: "var(--cyn-text-tertiary)",
              pointerEvents: "none",
              flexShrink: 0,
            }}
          />
        </div>
        <FieldHint id={hintId} error={error} hint={hint} />
      </div>
    );
  }
);

Select.displayName = "Select";