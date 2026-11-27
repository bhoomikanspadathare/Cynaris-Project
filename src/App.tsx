import { useState } from "react";
import { ThemeProvider } from "./theme";
import { DashboardLayout, type PageId } from "./dashboard";
import { BrandPage } from "./pages/BrandPage";
import { FoundationsPage } from "./pages/FoundationsPage";
import { ComponentsPage } from "./pages/ComponentsPage";
import { FormsNavPage } from "./pages/FormsNavPage";
import { LayoutDataPage } from "./pages/LayoutDataPage";
import { OverlaysPage } from "./pages/OverlaysPage";
import { ThemesPage } from "./pages/ThemesPage";
import { AccessibilityPage } from "./pages/AccessibilityPage";
import { ResponsivenessPage } from "./pages/ResponsivenessPage";

function OverviewPage() {
  return (
    <div
      style={{
        maxWidth: 880,
        margin: "0 auto",
        padding: "var(--cyn-space-12) var(--cyn-space-8)",
      }}
    >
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
        CYNARIS Design System
      </div>
      <h1
        style={{
          fontSize: "var(--cyn-font-size-display)",
          fontWeight: 700,
          letterSpacing: "var(--cyn-tracking-tight)",
          color: "var(--cyn-text-primary)",
          margin: 0,
        }}
      >
        Build consistent, accessible interfaces faster.
      </h1>
      <p
        style={{
          marginTop: "var(--cyn-space-4)",
          fontSize: "var(--cyn-font-size-body-lg)",
          color: "var(--cyn-text-tertiary)",
          lineHeight: 1.6,
          maxWidth: 640,
        }}
      >
        CYNARIS is a complete design system built on React, TypeScript, and a
        centralized token layer. It ships with 50+ accessible components, a
        light and dark theme, and a documentation site that doubles as your
        design reference.
      </p>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState<PageId>("overview");

  const renderPage = () => {
    switch (page) {
      case "overview":
        return <OverviewPage />;
      case "brand":
        return <BrandPage />;
      case "foundations":
      case "colors":
      case "typography":
      case "spacing":
        return <FoundationsPage />;
      case "components":
      case "buttons":
      case "inputs":
        return <ComponentsPage />;
      case "forms-nav":
        return <FormsNavPage />;
      case "layout-data":
        return <LayoutDataPage />;
      case "overlays":
        return <OverlaysPage />;
      case "themes":
        return <ThemesPage />;
      case "accessibility":
        return <AccessibilityPage />;
      case "responsiveness":
        return <ResponsivenessPage />;
      case "guidelines":
      case "documentation":
        return <OverviewPage />;
    }
  };

  return (
    <ThemeProvider>
      <DashboardLayout activePage={page} onNavigate={setPage}>
        {renderPage()}
      </DashboardLayout>
    </ThemeProvider>
  );
}