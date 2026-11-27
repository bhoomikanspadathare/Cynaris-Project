import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  onClick?: () => void;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb">
      <ol
        style={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 4,
          listStyle: "none",
          margin: 0,
          padding: 0,
          fontSize: "var(--cyn-font-size-sm)",
        }}
      >
        {items.map((item, i) => {
          const isLast = i === items.length - 1;
          return (
            <li
              key={`${item.label}-${i}`}
              style={{ display: "inline-flex", alignItems: "center", gap: 4 }}
            >
              {item.onClick && !isLast ? (
                <button
                  onClick={item.onClick}
                  style={{
                    background: "transparent",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    color: "var(--cyn-text-tertiary)",
                    fontFamily: "inherit",
                    fontSize: "inherit",
                  }}
                >
                  {item.label}
                </button>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  style={{
                    color: isLast
                      ? "var(--cyn-text-primary)"
                      : "var(--cyn-text-tertiary)",
                    fontWeight: isLast ? 500 : 400,
                  }}
                >
                  {item.label}
                </span>
              )}
              {!isLast && (
                <ChevronRight
                  size={14}
                  aria-hidden="true"
                  style={{ color: "var(--cyn-text-tertiary)" }}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}