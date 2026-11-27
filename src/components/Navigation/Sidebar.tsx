import type { ReactNode } from "react";

export interface SidebarItem {
  id: string;
  label: string;
  icon?: ReactNode;
  badge?: string | number;
}

export interface SidebarProps {
  items: SidebarItem[];
  activeId: string;
  onSelect: (id: string) => void;
  header?: ReactNode;
  footer?: ReactNode;
  width?: number;
}

export function Sidebar({
  items,
  activeId,
  onSelect,
  header,
  footer,
  width = 240,
}: SidebarProps) {
  return (
    <aside
      style={{
        width,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "var(--cyn-surface-default)",
        borderRight: "1px solid var(--cyn-border-default)",
      }}
    >
      {header && (
        <div
          style={{
            padding: "var(--cyn-space-3) var(--cyn-space-4)",
            borderBottom: "1px solid var(--cyn-border-subtle)",
          }}
        >
          {header}
        </div>
      )}
      <nav
        aria-label="Sidebar"
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "var(--cyn-space-2)",
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              onClick={() => onSelect(item.id)}
              aria-current={active ? "page" : undefined}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "var(--cyn-space-2)",
                padding: "8px 10px",
                borderRadius: "var(--cyn-radius-md)",
                background: active
                  ? "var(--cyn-color-primary-50)"
                  : "transparent",
                color: active
                  ? "var(--cyn-color-primary-700)"
                  : "var(--cyn-text-secondary)",
                fontWeight: active ? 500 : 400,
                fontSize: "var(--cyn-font-size-sm)",
                border: "none",
                cursor: "pointer",
                fontFamily: "inherit",
                textAlign: "left",
              }}
            >
              {item.icon && (
                <span
                  aria-hidden="true"
                  style={{
                    display: "flex",
                    color: active
                      ? "var(--cyn-color-primary-600)"
                      : "var(--cyn-text-tertiary)",
                  }}
                >
                  {item.icon}
                </span>
              )}
              <span style={{ flex: 1 }}>{item.label}</span>
              {item.badge !== undefined && (
                <span
                  style={{
                    fontSize: "var(--cyn-font-size-xs)",
                    background: "var(--cyn-surface-muted)",
                    color: "var(--cyn-text-tertiary)",
                    padding: "1px 6px",
                    borderRadius: "var(--cyn-radius-full)",
                  }}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>
      {footer && (
        <div
          style={{
            padding: "var(--cyn-space-3) var(--cyn-space-4)",
            borderTop: "1px solid var(--cyn-border-subtle)",
          }}
        >
          {footer}
        </div>
      )}
    </aside>
  );
}