import { useEffect, useState, type ReactNode } from "react";
import { TopBar } from "./TopBar";
import { SidebarNav } from "./SidebarNav";
import { CommandPalette } from "./CommandPalette";
import { SkipLink } from "./SkipLink";
import { MobileSidebarDrawer } from "./MobileSidebarDrawer";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { type PageId } from "./nav";

export interface DashboardLayoutProps {
  activePage: PageId;
  onNavigate: (id: PageId) => void;
  children: ReactNode;
}

export function DashboardLayout({
  activePage,
  onNavigate,
  children,
}: DashboardLayoutProps) {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isDesktop = useMediaQuery("(min-width: 900px)");

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, []);

  return (
    <div
      className="cyn-dashboard-grid"
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: isDesktop ? "240px 1fr" : "1fr",
        gridTemplateRows: "56px 1fr",
      }}
    >
      <SkipLink />

      <div style={{ gridColumn: "1 / -1" }}>
        <TopBar
          onOpenSearch={() => setPaletteOpen(true)}
          onOpenMenu={() => setDrawerOpen(true)}
          showMenuButton={!isDesktop}
        />
      </div>

      {isDesktop && (
        <aside
          aria-label="Sidebar"
          style={{
            borderRight: "1px solid var(--cyn-border-default)",
            background: "var(--cyn-surface-subtle)",
            overflowY: "auto",
            height: "calc(100vh - 56px)",
            position: "sticky",
            top: 56,
          }}
        >
          <SidebarNav activeId={activePage} onSelect={onNavigate} />
        </aside>
      )}

      <main
        id="cyn-main-content"
        style={{ minWidth: 0, overflowX: "hidden" }}
      >
        {children}
      </main>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={onNavigate}
      />

      <MobileSidebarDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        activeId={activePage}
        onSelect={onNavigate}
      />
    </div>
  );
}