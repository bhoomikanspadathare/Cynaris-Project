import type { ReactNode } from "react";

export interface ListItem {
  id: string;
  title: string;
  description?: string;
  trailing?: ReactNode;
  leading?: ReactNode;
}

export interface ListProps {
  items: ListItem[];
}

export function List({ items }: ListProps) {
  return (
    <ul
      style={{
        listStyle: "none",
        margin: 0,
        padding: 0,
        border: "1px solid var(--cyn-border-default)",
        borderRadius: "var(--cyn-radius-card)",
        overflow: "hidden",
        background: "var(--cyn-surface-default)",
      }}
    >
      {items.map((item, i) => (
        <li
          key={item.id}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--cyn-space-3)",
            padding: "12px 16px",
            borderTop:
              i === 0 ? "none" : "1px solid var(--cyn-border-subtle)",
          }}
        >
          {item.leading}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: "var(--cyn-font-size-body)",
                fontWeight: 500,
                color: "var(--cyn-text-primary)",
              }}
            >
              {item.title}
            </div>
            {item.description && (
              <div
                style={{
                  marginTop: 2,
                  fontSize: "var(--cyn-font-size-sm)",
                  color: "var(--cyn-text-tertiary)",
                }}
              >
                {item.description}
              </div>
            )}
          </div>
          {item.trailing}
        </li>
      ))}
    </ul>
  );
}