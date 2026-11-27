import {
  forwardRef,
  useId,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
} from "react";
import { Check, Minus } from "lucide-react";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: string;
  description?: string;
  error?: string;
  indeterminate?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      description,
      error,
      indeterminate = false,
      id,
      disabled,
      checked,
      defaultChecked,
      onChange,
      ...rest
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    const [internalChecked, setInternalChecked] = useState<boolean>(
      defaultChecked ?? false
    );
    const isControlled = checked !== undefined;
    const isChecked = isControlled ? Boolean(checked) : internalChecked;

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) setInternalChecked(e.target.checked);
      onChange?.(e);
    };

    const filled = isChecked || indeterminate;

    return (
      <div>
        <label
          htmlFor={inputId}
          style={{
            display: "inline-flex",
            alignItems: "flex-start",
            gap: "var(--cyn-space-2)",
            cursor: disabled ? "not-allowed" : "pointer",
            opacity: disabled ? 0.6 : 1,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 18,
              height: 18,
              marginTop: 1,
              flexShrink: 0,
              borderRadius: "var(--cyn-radius-sm)",
              border: `1px solid ${
                filled
                  ? "var(--cyn-action-primary-bg)"
                  : error
                  ? "var(--cyn-status-danger-fg)"
                  : "var(--cyn-border-strong)"
              }`,
              background: filled
                ? "var(--cyn-action-primary-bg)"
                : "var(--cyn-surface-default)",
              transition: "var(--cyn-transition-color)",
              color: "var(--cyn-text-inverse)",
            }}
          >
            {indeterminate ? <Minus size={12} /> : isChecked ? <Check size={12} /> : null}
          </span>
          <input
            ref={ref}
            id={inputId}
            type="checkbox"
            disabled={disabled}
            checked={isControlled ? checked : undefined}
            defaultChecked={!isControlled ? defaultChecked : undefined}
            onChange={handleChange}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || description ? `${inputId}-hint` : undefined}
            style={{
              position: "absolute",
              opacity: 0,
              pointerEvents: "none",
              width: 0,
              height: 0,
            }}
            {...rest}
          />
          <span style={{ display: "flex", flexDirection: "column" }}>
            {label && (
              <span
                style={{
                  fontSize: "var(--cyn-font-size-body)",
                  color: "var(--cyn-text-primary)",
                }}
              >
                {label}
              </span>
            )}
            {description && !error && (
              <span
                style={{
                  marginTop: 2,
                  fontSize: "var(--cyn-font-size-xs)",
                  color: "var(--cyn-text-tertiary)",
                }}
              >
                {description}
              </span>
            )}
          </span>
        </label>
        {error && (
          <div
            id={`${inputId}-hint`}
            style={{
              marginTop: "var(--cyn-space-1)",
              marginLeft: 26,
              fontSize: "var(--cyn-font-size-xs)",
              color: "var(--cyn-status-danger-fg)",
            }}
          >
            {error}
          </div>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";