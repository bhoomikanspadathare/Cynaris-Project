import { forwardRef, useId } from "react";
import {
  FieldHint,
  FieldLabel,
  inputInnerStyle,
  inputSizeStyles,
  inputWrapperStyle,
  type InputSize,
} from "./TextInput";

export interface NumberInputProps {
  label?: string;
  error?: string;
  hint?: string;
  size?: InputSize;
  fullWidth?: boolean;
  id?: string;
  value?: number | string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  name?: string;
}

export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(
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
            type="number"
            inputMode="numeric"
            disabled={disabled}
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? hintId : undefined}
            style={inputInnerStyle}
            {...rest}
          />
        </div>
        <FieldHint id={hintId} error={error} hint={hint} />
      </div>
    );
  }
);

NumberInput.displayName = "NumberInput";