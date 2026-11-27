import { ChevronLeft, ChevronRight } from "lucide-react";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  siblingCount?: number;
}

function range(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

export function getPageNumbers(
  page: number,
  totalPages: number,
  siblingCount: number
): (number | "ellipsis")[] {
  const totalPageNumbers = siblingCount * 2 + 5;

  if (totalPages <= totalPageNumbers) {
    return range(1, totalPages);
  }

  const leftSibling = Math.max(page - siblingCount, 1);
  const rightSibling = Math.min(page + siblingCount, totalPages);

  const showLeftEllipsis = leftSibling > 2;
  const showRightEllipsis = rightSibling < totalPages - 1;

  const firstPage = 1;
  const lastPage = totalPages;

  if (!showLeftEllipsis && showRightEllipsis) {
    const leftRange = range(1, 3 + siblingCount * 2);
    return [...leftRange, "ellipsis", lastPage];
  }

  if (showLeftEllipsis && !showRightEllipsis) {
    const rightRange = range(lastPage - (3 + siblingCount * 2) + 1, lastPage);
    return [firstPage, "ellipsis", ...rightRange];
  }

  const middleRange = range(leftSibling, rightSibling);
  return [firstPage, "ellipsis", ...middleRange, "ellipsis", lastPage];
}

export function Pagination({
  page,
  totalPages,
  onChange,
  siblingCount = 1,
}: PaginationProps) {
  if (totalPages < 2) return null;

  const pages = getPageNumbers(page, totalPages, siblingCount);

  const btnBase: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minWidth: 32,
    height: 32,
    padding: "0 8px",
    borderRadius: "var(--cyn-radius-control)",
    border: "1px solid transparent",
    background: "transparent",
    color: "var(--cyn-text-secondary)",
    fontSize: "var(--cyn-font-size-sm)",
    fontWeight: 500,
    cursor: "pointer",
    fontFamily: "inherit",
    transition: "var(--cyn-transition-color)",
  };

  return (
    <nav aria-label="Pagination">
      <ul
        style={{
          display: "flex",
          alignItems: "center",
          gap: 4,
          listStyle: "none",
          margin: 0,
          padding: 0,
        }}
      >
        <li>
          <button
            aria-label="Previous page"
            disabled={page <= 1}
            onClick={() => onChange(page - 1)}
            style={{
              ...btnBase,
              opacity: page <= 1 ? 0.4 : 1,
              cursor: page <= 1 ? "not-allowed" : "pointer",
            }}
          >
            <ChevronLeft size={16} />
          </button>
        </li>

        {pages.map((p, i) =>
          p === "ellipsis" ? (
            <li key={`e-${i}`} aria-hidden="true">
              <span style={{ ...btnBase, cursor: "default" }}>…</span>
            </li>
          ) : (
            <li key={p}>
              <button
                aria-label={`Page ${p}`}
                aria-current={p === page ? "page" : undefined}
                onClick={() => onChange(p)}
                style={{
                  ...btnBase,
                  background:
                    p === page
                      ? "var(--cyn-action-primary-bg)"
                      : "transparent",
                  color:
                    p === page ? "var(--cyn-text-inverse)" : btnBase.color,
                }}
              >
                {p}
              </button>
            </li>
          )
        )}

        <li>
          <button
            aria-label="Next page"
            disabled={page >= totalPages}
            onClick={() => onChange(page + 1)}
            style={{
              ...btnBase,
              opacity: page >= totalPages ? 0.4 : 1,
              cursor: page >= totalPages ? "not-allowed" : "pointer",
            }}
          >
            <ChevronRight size={16} />
          </button>
        </li>
      </ul>
    </nav>
  );
}