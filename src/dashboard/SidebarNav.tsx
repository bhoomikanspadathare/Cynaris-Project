import { NAV_GROUPS, type PageId } from "./nav";

export interface SidebarNavProps {
  activeId: PageId;
  onSelect: (id: PageId) => void;
}

export function SidebarNav({ activeId, onSelect }: SidebarNavProps) {
  return (
    <nav
      aria-label="Primary"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--cyn-space-4)",
        padding: "var(--cyn-space-4)",
      }}
    >
      {NAV_GROUPS.map((group) => (
        <div key={group.name}>
          <div
            style={{
              padding: "0 10px",
              fontSize: "var(--cyn-font-size-xs)",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "var(--cyn-tracking-wide)",
              color: "var(--cyn-text-tertiary)",
              marginBottom: 6,
            }}
          >
            {group.name}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {group.items.map((item) => {
              const active = item.id === activeId;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelect(item.id)}
                  aria-current={active ? "page" : undefined}
                  style={{
                    display: "block",
                    padding: "6px 10px",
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
                    width: "100%",
                    transition: "var(--cyn-transition-color)",
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}