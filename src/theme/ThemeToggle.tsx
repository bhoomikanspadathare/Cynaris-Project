import { Sun, Moon, Monitor } from "lucide-react";
import { useTheme, type Theme } from "./ThemeProvider";

const options: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

export interface ThemeToggleProps {
  /** "segmented" shows three buttons; "cycle" shows one toggle button. */
  variant?: "segmented" | "cycle";
}

export function ThemeToggle({ variant = "cycle" }: ThemeToggleProps) {
  const { theme, resolvedTheme, setTheme, toggle } = useTheme();

  if (variant === "segmented") {
    return (
      <div
        role="group"
        aria-label="Theme"
        style={{
          display: "inline-flex",
          background: "var(--cyn-surface-muted)",
          borderRadius: "var(--cyn-radius-full)",
          padding: 2,
          gap: 2,
        }}
      >
        {options.map(({ value, label, icon: Icon }) => {
          const active = theme === value;
          return (
            <button
              key={value}
              onClick={() => setTheme(value)}
              aria-pressed={active}
              aria-label={`${label} theme`}
              title={label}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 28,
                height: 28,
                borderRadius: "var(--cyn-radius-full)",
                background: active ? "var(--cyn-surface-default)" : "transparent",
                border: "none",
                cursor: "pointer",
                color: active
                  ? "var(--cyn-text-primary)"
                  : "var(--cyn-text-tertiary)",
                boxShadow: active ? "var(--cyn-shadow-xs)" : "none",
                transition: "var(--cyn-transition-color)",
              }}
            >
              <Icon size={14} />
            </button>
          );
        })}
      </div>
    );
  }

  const Icon = resolvedTheme === "dark" ? Sun : Moon;
  return (
    <button
      onClick={toggle}
      aria-label={`Switch to ${resolvedTheme === "dark" ? "light" : "dark"} theme`}
      title={`Theme: ${resolvedTheme}`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: 32,
        height: 32,
        borderRadius: "var(--cyn-radius-control)",
        background: "transparent",
        border: "1px solid var(--cyn-border-default)",
        color: "var(--cyn-text-secondary)",
        cursor: "pointer",
        transition: "var(--cyn-transition-color)",
      }}
    >
      <Icon size={16} />
    </button>
  );
}