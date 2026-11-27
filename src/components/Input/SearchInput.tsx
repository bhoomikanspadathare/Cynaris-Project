import { forwardRef, useId } from "react";
import { Search } from "lucide-react";
import {
  FieldHint,
  FieldLabel,
  inputInnerStyle,
  inputSizeStyles,
  inputWrapperStyle,
  type InputSize,
} from "./TextInput";

export interface SearchInputProps {
  label?: string;
  error?: string;
  hint?: string;
  size?: InputSize;
  fullWidth?: boolean;
  id?: string;
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  name?: string;
  "aria-label"?: string;
}

export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(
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
      "aria-label": ariaLabel,
      ...rest
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const hintId = `${inputId}-hint`;

    return (
      <div style={{ width: fullWidth ? "100%" : "auto" }}>
        {label && <FieldLabel htmlFor={inputId}>{label}</FieldLabel>}
        <div
          style={{
            ...inputWrapperStyle(Boolean(error), disabled),
            ...inputSizeStyles[size],
          }}
        >
          <span
            aria-hidden="true"
            style={{ display: "flex", color: "var(--cyn-text-tertiary)" }}
          >
            <Search size={16} />
          </span>
          <input
            ref={ref}
            id={inputId}
            type="search"
            role="searchbox"
            disabled={disabled}
            required={required}
            aria-label={label ? undefined : ariaLabel ?? "Search"}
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

SearchInput.displayName = "SearchInput";