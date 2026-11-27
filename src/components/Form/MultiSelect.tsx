import { useId, useState } from "react";
import { X } from "lucide-react";
import { FieldHint, FieldLabel } from "../Input/TextInput";

export interface MultiSelectOption {
  value: string;
  label: string;
}

export interface MultiSelectProps {
  label?: string;
  error?: string;
  hint?: string;
  options: MultiSelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
  placeholder?: string;
  id?: string;
}

export function MultiSelect({
  label,
  error,
  hint,
  options,
  value,
  onChange,
  disabled = false,
  placeholder = "Select…",
  id,
}: MultiSelectProps) {
  const [open, setOpen] = useState(false);
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = `${inputId}-hint`;

  const toggle = (val: string) => {
    if (value.includes(val)) onChange(value.filter((v) => v !== val));
    else onChange([...value, val]);
  };

  return (
    <div>
      {label && <FieldLabel htmlFor={inputId}>{label}</FieldLabel>}
      <div
        style={{
          position: "relative",
          background: disabled
            ? "var(--cyn-surface-muted)"
            : "var(--cyn-surface-default)",
          border: `1px solid ${
            error ? "var(--cyn-status-danger-fg)" : "var(--cyn-border-default)"
          }`,
          borderRadius: "var(--cyn-radius-control)",
          minHeight: 40,
          padding: "4px 8px",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: 4,
          cursor: disabled ? "not-allowed" : "pointer",
          opacity: disabled ? 0.6 : 1,
        }}
        onClick={() => !disabled && setOpen((o) => !o)}
        role="combobox"
        aria-expanded={open}
        aria-controls={`${inputId}-list`}
        aria-describedby={error || hint ? hintId : undefined}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen((o) => !o);
          } else if (e.key === "Escape") {
            setOpen(false);
          }
        }}
      >
        {value.length === 0 && (
          <span
            style={{
              padding: "4px 4px",
              fontSize: "var(--cyn-font-size-body)",
              color: "var(--cyn-text-placeholder)",
            }}
          >
            {placeholder}
          </span>
        )}
        {value.map((v) => {
          const opt = options.find((o) => o.value === v);
          if (!opt) return null;
          return (
            <span
              key={v}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 4,
                padding: "2px 6px 2px 8px",
                background: "var(--cyn-color-primary-50)",
                color: "var(--cyn-color-primary-700)",
                borderRadius: "var(--cyn-radius-sm)",
                fontSize: "var(--cyn-font-size-xs)",
              }}
            >
              {opt.label}
              <button
                type="button"
                aria-label={`Remove ${opt.label}`}
                onClick={(e) => {
                  e.stopPropagation();
                  toggle(v);
                }}
                style={{
                  background: "transparent",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  display: "flex",
                  color: "inherit",
                }}
              >
                <X size={12} />
              </button>
            </span>
          );
        })}
      </div>
      {open && !disabled && (
        <div
          id={`${inputId}-list`}
          role="listbox"
          style={{
            marginTop: 4,
            border: "1px solid var(--cyn-border-default)",
            borderRadius: "var(--cyn-radius-control)",
            background: "var(--cyn-surface-default)",
            boxShadow: "var(--cyn-shadow-md)",
            maxHeight: 220,
            overflowY: "auto",
            padding: 4,
          }}
        >
          {options.map((opt) => {
            const checked = value.includes(opt.value);
            return (
              <div
                key={opt.value}
                role="option"
                aria-selected={checked}
                tabIndex={0}
                onClick={() => toggle(opt.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggle(opt.value);
                  }
                }}
                style={{
                  padding: "8px 10px",
                  borderRadius: "var(--cyn-radius-sm)",
                  cursor: "pointer",
                  fontSize: "var(--cyn-font-size-body)",
                  color: "var(--cyn-text-primary)",
                  background: checked
                    ? "var(--cyn-color-primary-50)"
                    : "transparent",
                }}
              >
                {opt.label}
              </div>
            );
          })}
        </div>
      )}
      <FieldHint id={hintId} error={error} hint={hint} />
    </div>
  );
}