import { useState, type ReactNode } from "react";
import {
  LayoutDashboard,
  Settings,
  Users,
  Menu as MenuIcon,
  MoreHorizontal,
} from "lucide-react";
import {
  Checkbox,
  RadioGroup,
  Toggle,
  Select,
  MultiSelect,
  DatePicker,
  FormMessage,
} from "../components/Form";
import {
  Sidebar,
  TopBar,
  Breadcrumbs,
  Tabs,
  Pagination,
  DropdownMenu,
  MobileNav,
} from "../components/Navigation";
import { Button } from "../components/Button";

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
    <section style={{ marginBottom: 56 }}>
      <h2
        style={{
          fontSize: "var(--cyn-text-h2-size)",
          fontWeight: "var(--cyn-text-h2-weight)",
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
            marginBottom: 24,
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

const colorOptions = [
  { value: "indigo", label: "Indigo" },
  { value: "teal", label: "Teal" },
  { value: "slate", label: "Slate" },
];

const fruitOptions = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "cherry", label: "Cherry" },
  { value: "date", label: "Date" },
  { value: "elderberry", label: "Elderberry" },
];

export function FormsNavPage() {
  const [agree, setAgree] = useState(false);
  const [notify, setNotify] = useState(true);
  const [plan, setPlan] = useState("pro");
  const [color, setColor] = useState("indigo");
  const [fruits, setFruits] = useState<string[]>(["apple"]);
  const [date, setDate] = useState("");
  const [page, setPage] = useState(3);
  const [activeTab, setActiveTab] = useState("overview");
  const [activeNav, setActiveNav] = useState("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarItems = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={16} /> },
    { id: "users", label: "Users", icon: <Users size={16} />, badge: 12 },
    { id: "settings", label: "Settings", icon: <Settings size={16} /> },
  ];

  return (
    <div
      style={{
        maxWidth: 1080,
        margin: "0 auto",
        padding: "var(--cyn-space-12) var(--cyn-space-6) var(--cyn-space-24)",
      }}
    >
      <header style={{ marginBottom: 56 }}>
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
          Week 5 · Forms & Navigation
        </div>
        <h1
          style={{
            fontSize: "var(--cyn-text-display-size)",
            fontWeight: "var(--cyn-text-display-weight)",
            color: "var(--cyn-text-primary)",
            margin: 0,
          }}
        >
          Form Controls & Navigation
        </h1>
        <p
          style={{
            marginTop: 16,
            maxWidth: 640,
            fontSize: "var(--cyn-font-size-body-lg)",
            color: "var(--cyn-text-tertiary)",
          }}
        >
          Form controls with proper ARIA and keyboard support, plus seven
          navigation primitives for composing real application layouts.
        </p>
      </header>

      <Section
        title="Form Controls"
        description="Checkboxes, radios, toggles, selects, multi-selects, date pickers, and validation messages."
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "var(--cyn-space-6)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <Checkbox
              label="I accept the terms"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            <Checkbox
              label="Send me product updates"
              description="Roughly once a month. No spam."
            />
            <Checkbox label="Indeterminate" indeterminate />
            <Checkbox label="Disabled" disabled />
            <Checkbox
              label="With error"
              error="You must accept before continuing."
            />
            <Toggle
              label="Enable notifications"
              checked={notify}
              onChange={(e) => setNotify(e.target.checked)}
            />
            <Toggle
              label="Beta features"
              description="Opt into pre-release features."
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <RadioGroup
              name="plan"
              value={plan}
              onChange={setPlan}
              options={[
                { value: "free", label: "Free", description: "$0 / mo" },
                { value: "pro", label: "Pro", description: "$12 / mo" },
                { value: "team", label: "Team", description: "$40 / mo" },
              ]}
            />
            <Select
              label="Accent color"
              value={color}
              onChange={setColor}
              options={colorOptions}
            />
            <DatePicker
              label="Start date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <MultiSelect
              label="Favorite fruits"
              options={fruitOptions}
              value={fruits}
              onChange={setFruits}
              hint="Select as many as you like."
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <FormMessage variant="success">
                Your changes were saved.
              </FormMessage>
              <FormMessage variant="error">
                That username is already taken.
              </FormMessage>
              <FormMessage variant="info">
                Passwords must be 8+ characters.
              </FormMessage>
            </div>
          </div>
        </div>
      </Section>

      <Section
        title="Navigation"
        description="Tabs, breadcrumbs, pagination, dropdown menus, sidebar, top bar, and mobile drawer."
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <div>
            <h3
              style={{
                fontSize: "var(--cyn-font-size-sm)",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "var(--cyn-tracking-wide)",
                color: "var(--cyn-text-tertiary)",
                marginBottom: 12,
              }}
            >
              Tabs
            </h3>
            <Tabs
              tabs={[
                { id: "overview", label: "Overview" },
                { id: "activity", label: "Activity", badge: 3 },
                { id: "settings", label: "Settings" },
              ]}
              activeId={activeTab}
              onChange={setActiveTab}
            />
            <p
              style={{
                marginTop: 12,
                fontSize: "var(--cyn-font-size-sm)",
                color: "var(--cyn-text-tertiary)",
              }}
            >
              Active tab: <strong>{activeTab}</strong>
            </p>
          </div>

          <div>
            <h3
              style={{
                fontSize: "var(--cyn-font-size-sm)",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "var(--cyn-tracking-wide)",
                color: "var(--cyn-text-tertiary)",
                marginBottom: 12,
              }}
            >
              Breadcrumbs
            </h3>
            <Breadcrumbs
              items={[
                { label: "Home", onClick: () => {} },
                { label: "Components", onClick: () => {} },
                { label: "Navigation" },
              ]}
            />
          </div>

          <div>
            <h3
              style={{
                fontSize: "var(--cyn-font-size-sm)",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "var(--cyn-tracking-wide)",
                color: "var(--cyn-text-tertiary)",
                marginBottom: 12,
              }}
            >
              Pagination
            </h3>
            <Pagination page={page} totalPages={20} onChange={setPage} />
            <p
              style={{
                marginTop: 8,
                fontSize: "var(--cyn-font-size-sm)",
                color: "var(--cyn-text-tertiary)",
              }}
            >
              Page <strong>{page}</strong> of 20
            </p>
          </div>

          <div>
            <h3
              style={{
                fontSize: "var(--cyn-font-size-sm)",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "var(--cyn-tracking-wide)",
                color: "var(--cyn-text-tertiary)",
                marginBottom: 12,
              }}
            >
              Dropdown Menu
            </h3>
            <DropdownMenu
              trigger={
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "6px 12px",
                    border: "1px solid var(--cyn-border-default)",
                    borderRadius: "var(--cyn-radius-control)",
                    fontSize: "var(--cyn-font-size-sm)",
                    background: "var(--cyn-surface-default)",
                  }}
                >
                  Actions <MoreHorizontal size={14} />
                </span>
              }
              items={[
                { id: "edit", label: "Edit", onSelect: () => {} },
                { id: "duplicate", label: "Duplicate", onSelect: () => {} },
                { id: "delete", label: "Delete", danger: true, onSelect: () => {} },
              ]}
            />
          </div>

          <div>
            <h3
              style={{
                fontSize: "var(--cyn-font-size-sm)",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "var(--cyn-tracking-wide)",
                color: "var(--cyn-text-tertiary)",
                marginBottom: 12,
              }}
            >
              Sidebar & Top Bar (preview)
            </h3>
            <div
              style={{
                display: "flex",
                height: 280,
                border: "1px solid var(--cyn-border-default)",
                borderRadius: "var(--cyn-radius-lg)",
                overflow: "hidden",
                background: "var(--cyn-surface-subtle)",
              }}
            >
              <Sidebar
                items={sidebarItems}
                activeId={activeNav}
                onSelect={setActiveNav}
                header={
                  <div
                    style={{
                      fontSize: "var(--cyn-font-size-sm)",
                      fontWeight: 600,
                    }}
                  >
                    CYNARIS
                  </div>
                }
              />
              <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
                <TopBar
                  logo={<span style={{ fontWeight: 600 }}>Preview</span>}
                  center={
                    <span
                      style={{
                        fontSize: "var(--cyn-font-size-sm)",
                        color: "var(--cyn-text-tertiary)",
                      }}
                    >
                      Active: {activeNav}
                    </span>
                  }
                  right={
                    <Button size="sm" variant="outline">
                      Action
                    </Button>
                  }
                />
                <div
                  style={{
                    flex: 1,
                    padding: 24,
                    fontSize: "var(--cyn-font-size-sm)",
                    color: "var(--cyn-text-tertiary)",
                  }}
                >
                  Content area
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3
              style={{
                fontSize: "var(--cyn-font-size-sm)",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "var(--cyn-tracking-wide)",
                color: "var(--cyn-text-tertiary)",
                marginBottom: 12,
              }}
            >
              Mobile Navigation (drawer)
            </h3>
            <Button
              variant="outline"
              leftIcon={<MenuIcon size={16} />}
              onClick={() => setMobileOpen(true)}
            >
              Open mobile menu
            </Button>
            <MobileNav
              open={mobileOpen}
              onClose={() => setMobileOpen(false)}
              title="CYNARIS"
            >
              {sidebarItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveNav(item.id);
                    setMobileOpen(false);
                  }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    width: "100%",
                    padding: "10px 12px",
                    border: "none",
                    background:
                      activeNav === item.id
                        ? "var(--cyn-color-primary-50)"
                        : "transparent",
                    color:
                      activeNav === item.id
                        ? "var(--cyn-color-primary-700)"
                        : "var(--cyn-text-secondary)",
                    fontSize: "var(--cyn-font-size-sm)",
                    cursor: "pointer",
                    borderRadius: "var(--cyn-radius-md)",
                    fontFamily: "inherit",
                    textAlign: "left",
                  }}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </MobileNav>
          </div>
        </div>
      </Section>
    </div>
  );
}

export default FormsNavPage;