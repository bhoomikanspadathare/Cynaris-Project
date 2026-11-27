import type { ReactNode } from "react";

export interface Column<T> {
  key: string;
  header: string;
  render?: (row: T) => ReactNode;
  align?: "left" | "right" | "center";
  width?: string | number;
}

export interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  rowKey: (row: T) => string;
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
}

export function Table<T>({
  columns,
  data,
  rowKey,
  emptyMessage = "No data",
  onRowClick,
}: TableProps<T>) {
  return (
    <div
      style={{
        border: "1px solid var(--cyn-border-default)",
        borderRadius: "var(--cyn-radius-card)",
        overflow: "hidden",
        background: "var(--cyn-surface-default)",
      }}
    >
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "var(--cyn-font-size-sm)" }}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  scope="col"
                  style={{
                    textAlign: col.align ?? "left",
                    padding: "10px 14px",
                    fontSize: "var(--cyn-font-size-xs)",
                    fontWeight: 600,
                    color: "var(--cyn-text-tertiary)",
                    textTransform: "uppercase",
                    letterSpacing: "var(--cyn-tracking-wide)",
                    borderBottom: "1px solid var(--cyn-border-default)",
                    background: "var(--cyn-surface-subtle)",
                    width: col.width,
                    whiteSpace: "nowrap",
                  }}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td
                  colSpan={columns.length}
                  style={{
                    padding: "var(--cyn-space-8)",
                    textAlign: "center",
                    color: "var(--cyn-text-tertiary)",
                  }}
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              data.map((row, i) => (
                <tr
                  key={rowKey(row)}
                  onClick={onRowClick ? () => onRowClick(row) : undefined}
                  style={{
                    cursor: onRowClick ? "pointer" : undefined,
                    borderTop:
                      i === 0 ? "none" : "1px solid var(--cyn-border-subtle)",
                  }}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      style={{
                        padding: "10px 14px",
                        textAlign: col.align ?? "left",
                        color: "var(--cyn-text-primary)",
                        verticalAlign: "middle",
                      }}
                    >
                      {col.render
                        ? col.render(row)
                        : String((row as Record<string, unknown>)[col.key] ?? "")}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}