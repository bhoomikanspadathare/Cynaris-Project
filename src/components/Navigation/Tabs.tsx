export interface TabItem {
  id: string;
  label: string;
  badge?: string | number;
}

export interface TabsProps {
  tabs: TabItem[];
  activeId: string;
  onChange: (id: string) => void;
}

export function Tabs({ tabs, activeId, onChange }: TabsProps) {
  return (
    <div
      role="tablist"
      style={{
        display: "flex",
        gap: 2,
        borderBottom: "1px solid var(--cyn-border-default)",
      }}
    >
      {tabs.map((tab) => {
        const active = tab.id === activeId;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "10px 14px",
              background: "transparent",
              border: "none",
              borderBottom: `2px solid ${
                active ? "var(--cyn-action-primary-bg)" : "transparent"
              }`,
              color: active
                ? "var(--cyn-text-primary)"
                : "var(--cyn-text-tertiary)",
              fontWeight: active ? 500 : 400,
              fontSize: "var(--cyn-font-size-sm)",
              cursor: "pointer",
              fontFamily: "inherit",
              marginBottom: -1,
            }}
          >
            {tab.label}
            {tab.badge !== undefined && (
              <span
                style={{
                  fontSize: "var(--cyn-font-size-xs)",
                  background: "var(--cyn-surface-muted)",
                  color: "var(--cyn-text-tertiary)",
                  padding: "1px 6px",
                  borderRadius: "var(--cyn-radius-full)",
                }}
              >
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}