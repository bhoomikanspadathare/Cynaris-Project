import {
  forwardRef,
  useId,
  type InputHTMLAttributes,
} from "react";

export interface RadioProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: string;
  description?: string;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(
  ({ label, description, id, disabled, checked, onChange, ...rest }, ref) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const isChecked = Boolean(checked);

    return (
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
            borderRadius: "var(--cyn-radius-full)",
            border: `1px solid ${
              isChecked
                ? "var(--cyn-action-primary-bg)"
                : "var(--cyn-border-strong)"
            }`,
            background: "var(--cyn-surface-default)",
            transition: "var(--cyn-transition-color)",
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "var(--cyn-radius-full)",
              background: "var(--cyn-action-primary-bg)",
              transform: isChecked ? "scale(1)" : "scale(0)",
              transition:
                "transform var(--cyn-duration-fast) var(--cyn-ease-out)",
            }}
          />
        </span>
        <input
          ref={ref}
          id={inputId}
          type="radio"
          disabled={disabled}
          checked={checked}
          onChange={onChange}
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
          {description && (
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
    );
  }
);

Radio.displayName = "Radio";

export interface RadioGroupProps {
  name: string;
  value?: string;
  onChange?: (value: string) => void;
  options: { value: string; label: string; description?: string }[];
  direction?: "vertical" | "horizontal";
}

export function RadioGroup({
  name,
  value,
  onChange,
  options,
  direction = "vertical",
}: RadioGroupProps) {
  return (
    <div
      role="radiogroup"
      style={{
        display: "flex",
        flexDirection: direction === "horizontal" ? "row" : "column",
        gap: "var(--cyn-space-3)",
        flexWrap: "wrap",
      }}
    >
      {options.map((opt) => (
        <Radio
          key={opt.value}
          name={name}
          value={opt.value}
          label={opt.label}
          description={opt.description}
          checked={value === opt.value}
          onChange={() => onChange?.(opt.value)}
        />
      ))}
    </div>
  );
}