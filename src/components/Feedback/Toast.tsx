import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

export type ToastVariant = "success" | "error" | "info";

export interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  toast: (message: string, variant?: ToastVariant) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const variantIcon: Record<ToastVariant, typeof CheckCircle2> = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
};

const variantColor: Record<ToastVariant, string> = {
  success: "var(--cyn-status-success-fg)",
  error: "var(--cyn-status-danger-fg)",
  info: "var(--cyn-status-info-fg)",
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const toast = useCallback((message: string, variant: ToastVariant = "info") => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, message, variant }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const dismiss = (id: string) =>
    setToasts((prev) => prev.filter((t) => t.id !== id));

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      {createPortal(
        <div
          aria-live="polite"
          style={{
            position: "fixed",
            bottom: 16,
            right: 16,
            zIndex: 700,
            display: "flex",
            flexDirection: "column",
            gap: 8,
            maxWidth: 360,
            width: "100%",
          }}
        >
          {toasts.map((t) => {
            const Icon = variantIcon[t.variant];
            return (
              <div
                key={t.id}
                role="status"
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  padding: "12px 14px",
                  background: "var(--cyn-surface-default)",
                  border: "1px solid var(--cyn-border-default)",
                  borderRadius: "var(--cyn-radius-md)",
                  boxShadow: "var(--cyn-shadow-lg)",
                  fontSize: "var(--cyn-font-size-sm)",
                  color: "var(--cyn-text-primary)",
                }}
              >
                <Icon
                  size={18}
                  aria-hidden="true"
                  style={{
                    color: variantColor[t.variant],
                    flexShrink: 0,
                    marginTop: 1,
                  }}
                />
                <span style={{ flex: 1 }}>{t.message}</span>
                <button
                  onClick={() => dismiss(t.id)}
                  aria-label="Dismiss"
                  style={{
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    color: "var(--cyn-text-tertiary)",
                    display: "flex",
                    padding: 2,
                  }}
                >
                  <X size={14} />
                </button>
              </div>
            );
          })}
        </div>,
        document.body
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}