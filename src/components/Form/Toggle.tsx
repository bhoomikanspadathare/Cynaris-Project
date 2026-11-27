import {
  forwardRef,
  useId,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
} from "react";

export interface ToggleProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  label?: string;
  description?: string;
}

export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(
  (
    {
      label,
      description,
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

    const [internal, setInternal] = useState<boolean>(defaultChecked ?? false);
    const isControlled = checked !== undefined;
    const isOn = isControlled ? Boolean(checked) : internal;

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) setInternal(e.target.checked);
      onChange?.(e);
    };

    return (
      <label
        htmlFor={inputId}
        style={{
          display: "inline-flex",
          alignItems: "flex-start",
          gap: "var(--cyn-space-3)",
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.6 : 1,
        }}
      >
        <span
          aria-hidden="true"
          style={{
            position: "relative",
            display: "inline-block",
            width: 36,
            height: 20,
            flexShrink: 0,
            marginTop: 1,
            borderRadius: "var(--cyn-radius-full)",
            background: isOn
              ? "var(--cyn-action-primary-bg)"
              : "var(--cyn-color-neutral-300)",
            transition:
              "background var(--cyn-duration-fast) var(--cyn-ease-out)",
          }}
        >
          <span
            style={{
              position: "absolute",
              top: 2,
              left: 2,
              width: 16,
              height: 16,
              borderRadius: "var(--cyn-radius-full)",
              background: "var(--cyn-surface-default)",
              boxShadow: "var(--cyn-shadow-xs)",
              transform: isOn ? "translateX(16px)" : "translateX(0)",
              transition:
                "transform var(--cyn-duration-fast) var(--cyn-ease-out)",
            }}
          />
        </span>
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          role="switch"
          disabled={disabled}
          checked={isControlled ? checked : undefined}
          defaultChecked={!isControlled ? defaultChecked : undefined}
          onChange={handleChange}
          aria-checked={isOn}
          style={{
            position: "absolute",
            opacity: 0,
            pointerEvents: "none",
            width: 0,
            height: 0,
          }}
          {...rest}
        />
        {(label || description) && (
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
        )}
      </label>
    );
  }
);

Toggle.displayName = "Toggle";