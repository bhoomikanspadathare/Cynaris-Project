import { useState, type ReactNode } from "react";
import { FileText, Trash2, Upload, Settings } from "lucide-react";
import {
  Modal,
  ConfirmDialog,
  Drawer,
  Popover,
  Tooltip,
  OverlayDropdownMenu,
  ContextMenu,
} from "../components/Overlays";
import {
  ToastProvider,
  useToast,
  AlertBanner,
  Progress,
  Spinner,
  Skeleton,
  EmptyState,
} from "../components/Feedback";
import { Button } from "../components/Button";
import { Card } from "../components/Layout";
import { TextInput } from "../components/Input";

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section style={{ marginBottom: "var(--cyn-space-12)" }}>
      <h2
        style={{
          fontSize: "var(--cyn-font-size-h2)",
          fontWeight: 600,
          color: "var(--cyn-text-primary)",
          margin: 0,
        }}
      >
        {title}
      </h2>
      {description && (
        <p
          style={{
            marginTop: 8,
            marginBottom: "var(--cyn-space-6)",
            color: "var(--cyn-text-tertiary)",
            fontSize: "var(--cyn-font-size-body)",
            maxWidth: 640,
          }}
        >
          {description}
        </p>
      )}
      {children}
    </section>
  );
}

function DemoBody() {
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [progress, setProgress] = useState(35);
  const { toast } = useToast();

  return (
    <div
      style={{
        maxWidth: 1080,
        margin: "0 auto",
        padding: "var(--cyn-space-12) var(--cyn-space-6) var(--cyn-space-24)",
      }}
    >
      <header style={{ marginBottom: "var(--cyn-space-12)" }}>
        <div
          style={{
            fontSize: "var(--cyn-font-size-xs)",
            fontWeight: 600,
            letterSpacing: "var(--cyn-tracking-wide)",
            textTransform: "uppercase",
            color: "var(--cyn-text-link)",
            marginBottom: 12,
          }}
        >
          Week 7 · Overlays & Feedback
        </div>
        <h1
          style={{
            fontSize: "var(--cyn-text-display-size)",
            fontWeight: 700,
            color: "var(--cyn-text-primary)",
            margin: 0,
          }}
        >
          Advanced Components & Overlays
        </h1>
        <p
          style={{
            marginTop: 16,
            maxWidth: 640,
            fontSize: "var(--cyn-font-size-body-lg)",
            color: "var(--cyn-text-tertiary)",
          }}
        >
          Modals, drawers, popovers, tooltips, toasts, progress, and empty
          states — all keyboard-accessible and portaled.
        </p>
      </header>

      <Section
        title="Dialogs"
        description="Modals trap focus, close on Escape, and lock body scroll. ConfirmDialog is a specialized Modal for destructive actions."
      >
        <div style={{ display: "flex", gap: "var(--cyn-space-3)", flexWrap: "wrap" }}>
          <Button onClick={() => setModalOpen(true)}>Open modal</Button>
          <Button variant="destructive" onClick={() => setConfirmOpen(true)}>
            Delete item…
          </Button>
          <Button variant="outline" onClick={() => setDrawerOpen(true)}>
            Open drawer
          </Button>
        </div>

        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Edit profile"
          description="Update your account information."
          footer={
            <>
              <Button variant="outline" onClick={() => setModalOpen(false)}>
                Cancel
              </Button>
              <Button variant="primary" onClick={() => setModalOpen(false)}>
                Save
              </Button>
            </>
          }
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--cyn-space-3)" }}>
            <TextInput label="Full name" defaultValue="Ada Lovelace" />
            <TextInput label="Email" defaultValue="ada@cynaris.dev" />
          </div>
        </Modal>

        <ConfirmDialog
          open={confirmOpen}
          onClose={() => setConfirmOpen(false)}
          onConfirm={() => toast("Item deleted.", "success")}
          title="Delete this item?"
          description="This action cannot be undone."
          confirmLabel="Delete"
          destructive
        />

        <Drawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          title="Filters"
          footer={
            <Button variant="primary" onClick={() => setDrawerOpen(false)}>
              Apply
            </Button>
          }
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--cyn-space-3)" }}>
            <TextInput label="Search" placeholder="Type to filter…" />
            <TextInput label="Owner" placeholder="Any owner" />
          </div>
        </Drawer>
      </Section>

      <Section
        title="Popovers, tooltips, menus"
        description="Hover for tooltips, click for popovers and dropdowns. Right-click the box for a context menu."
      >
        <div style={{ display: "flex", gap: "var(--cyn-space-3)", flexWrap: "wrap", alignItems: "center" }}>
          <Tooltip label="This is a tooltip" side="top">
            <Button variant="outline">Hover me</Button>
          </Tooltip>

          <Popover
            trigger={
              <Button variant="outline" leftIcon={<Settings size={14} />}>
                Open popover
              </Button>
            }
            content={
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ fontSize: "var(--cyn-font-size-sm)", fontWeight: 600 }}>Quick settings</div>
                <div style={{ fontSize: "var(--cyn-font-size-xs)", color: "var(--cyn-text-tertiary)" }}>
                  Adjust preferences for this view.
                </div>
              </div>
            }
          />

          <OverlayDropdownMenu
            trigger={<Button variant="outline">Actions ▾</Button>}
            items={[
              { id: "edit", label: "Edit", shortcut: "⌘E" },
              { id: "duplicate", label: "Duplicate", shortcut: "⌘D" },
              { id: "sep", label: "", separator: true },
              { id: "delete", label: "Delete", shortcut: "⌘⌫", danger: true },
            ]}
          />

          <ContextMenu
            items={[
              { id: "open", label: "Open", icon: <FileText size={14} />, onSelect: () => toast("Opened") },
              { id: "upload", label: "Upload", icon: <Upload size={14} />, onSelect: () => toast("Upload started", "info") },
              { id: "delete", label: "Delete", icon: <Trash2 size={14} />, danger: true, onSelect: () => toast("Deleted", "error") },
            ]}
          >
            <div
              style={{
                padding: "var(--cyn-space-4)",
                border: "1px dashed var(--cyn-border-default)",
                borderRadius: "var(--cyn-radius-md)",
                color: "var(--cyn-text-tertiary)",
                fontSize: "var(--cyn-font-size-sm)",
                cursor: "context-menu",
              }}
            >
              Right-click here
            </div>
          </ContextMenu>
        </div>
      </Section>

      <Section
        title="Toasts"
        description="Stacked at bottom-right. Auto-dismiss after 4 seconds."
      >
        <div style={{ display: "flex", gap: "var(--cyn-space-3)", flexWrap: "wrap" }}>
          <Button onClick={() => toast("Changes saved.", "success")}>Success toast</Button>
          <Button variant="destructive" onClick={() => toast("Something went wrong.", "error")}>
            Error toast
          </Button>
          <Button variant="outline" onClick={() => toast("New update available.", "info")}>
            Info toast
          </Button>
        </div>
      </Section>

      <Section
        title="Alert banners"
        description="Inline contextual messages at the top of a section."
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--cyn-space-3)" }}>
          <AlertBanner variant="info" title="Heads up">
            Your workspace will be migrated to the new schema on Friday.
          </AlertBanner>
          <AlertBanner variant="success" title="Success">
            All deployments are running smoothly.
          </AlertBanner>
          <AlertBanner variant="warning" title="Usage warning">
            You're approaching 80% of your monthly quota.
          </AlertBanner>
          <AlertBanner variant="error" title="Connection failed">
            Could not reach the API. Retrying in 30 seconds.
          </AlertBanner>
        </div>
      </Section>

      <Section
        title="Progress & loading"
        description="Determinate progress, indeterminate progress, spinners, and skeleton loaders."
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--cyn-space-4)" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: "var(--cyn-font-size-sm)" }}>
              <span style={{ color: "var(--cyn-text-secondary)" }}>Upload progress</span>
              <span style={{ color: "var(--cyn-text-tertiary)" }}>{progress}%</span>
            </div>
            <Progress value={progress} />
            <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
              <Button size="sm" variant="outline" onClick={() => setProgress(Math.max(0, progress - 10))}>
                −10
              </Button>
              <Button size="sm" variant="outline" onClick={() => setProgress(Math.min(100, progress + 10))}>
                +10
              </Button>
            </div>
          </div>
          <Progress indeterminate />
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <Spinner />
            <Spinner size={28} />
            <span style={{ fontSize: "var(--cyn-font-size-sm)", color: "var(--cyn-text-tertiary)" }}>
              Loading…
            </span>
          </div>
          <Card>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Skeleton height={20} width="40%" />
              <Skeleton lines={3} />
            </div>
          </Card>
        </div>
      </Section>

      <Section
        title="Empty state"
        description="Use when a list, table, or panel has no content."
      >
        <EmptyState
          icon={<FileText size={20} />}
          title="No documents yet"
          description="Upload your first document to get started. You can also import from GitHub."
          action={<Button variant="primary">Upload document</Button>}
        />
      </Section>
    </div>
  );
}

export function OverlaysPage() {
  return (
    <ToastProvider>
      <DemoBody />
    </ToastProvider>
  );
}

export default OverlaysPage;