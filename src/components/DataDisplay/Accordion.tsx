import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export interface AccordionItem {
  id: string;
  title: string;
  content: ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  allowMultiple?: boolean;
}

export function Accordion({ items, allowMultiple = false }: AccordionProps) {
  const [open, setOpen] = useState<string[]>([]);

  const toggle = (id: string) => {
    if (open.includes(id)) {
      setOpen(open.filter((x) => x !== id));
    } else {
      setOpen(allowMultiple ? [...open, id] : [id]);
    }
  };

  return (
    <div
      style={{
        border: "1px solid var(--cyn-border-default)",
        borderRadius: "var(--cyn-radius-card)",
        overflow: "hidden",
        background: "var(--cyn-surface-default)",
      }}
    >
      {items.map((item, i) => {
        const isOpen = open.includes(item.id);
        return (
          <div
            key={item.id}
            style={{
              borderTop:
                i === 0 ? "none" : "1px solid var(--cyn-border-subtle)",
            }}
          >
            <button
              aria-expanded={isOpen}
              aria-controls={`${item.id}-panel`}
              onClick={() => toggle(item.id)}
              style={{
                display: "flex",
                width: "100%",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "var(--cyn-space-3)",
                padding: "14px 16px",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                fontFamily: "inherit",
                fontSize: "var(--cyn-font-size-body)",
                fontWeight: 500,
                color: "var(--cyn-text-primary)",
                textAlign: "left",
              }}
            >
              {item.title}
              <ChevronDown
                size={16}
                aria-hidden="true"
                style={{
                  color: "var(--cyn-text-tertiary)",
                  transform: isOpen ? "rotate(180deg)" : "rotate(0)",
                  transition:
                    "transform var(--cyn-duration-fast) var(--cyn-ease-out)",
                }}
              />
            </button>
            {isOpen && (
              <div
                id={`${item.id}-panel`}
                role="region"
                style={{
                  padding: "0 16px 14px",
                  fontSize: "var(--cyn-font-size-sm)",
                  color: "var(--cyn-text-secondary)",
                  lineHeight: 1.6,
                }}
              >
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}