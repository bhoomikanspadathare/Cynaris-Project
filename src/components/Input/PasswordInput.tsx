import { forwardRef, useId, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import {
  FieldHint,
  FieldLabel,
  inputInnerStyle,
  inputSizeStyles,
  inputWrapperStyle,
  type InputSize,
} from "./TextInput";

export interface PasswordInputProps {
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
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  name?: string;
  autoComplete?: string;
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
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
      ...rest
    },
    ref
  ) => {
    const [visible, setVisible] = useState(false);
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
          }}
        >
          <input
            ref={ref}
            id={inputId}
            type={visible ? "text" : "password"}
            disabled={disabled}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? hintId : undefined}
            style={inputInnerStyle}
            {...rest}
          />
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            tabIndex={0}
            style={{
              background: "transparent",
              border: "none",
              padding: "var(--cyn-space-1)",
              cursor: "pointer",
              display: "flex",
              color: "var(--cyn-text-tertiary)",
            }}
          >
            {visible ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        <FieldHint id={hintId} error={error} hint={hint} />
      </div>
    );
  }
);

PasswordInput.displayName = "PasswordInput";