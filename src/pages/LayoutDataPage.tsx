import { useState, type ReactNode } from "react";
import { Users, Activity, DollarSign, Package } from "lucide-react";
import {
  Container,
  Grid,
  Flex,
  Card,
  Panel,
  Divider,
  ResponsiveColumns,
} from "../components/Layout";
import {
  Table,
  Badge,
  Avatar,
  StatCard,
  StatusIndicator,
  List,
  Accordion,
  CodeBlock,
  type Column,
} from "../components/DataDisplay";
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

interface TeamRow {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "online" | "away" | "offline";
}

const teamData: TeamRow[] = [
  { id: "1", name: "Ada Lovelace", email: "ada@cynaris.dev", role: "Admin", status: "online" },
  { id: "2", name: "Alan Turing", email: "alan@cynaris.dev", role: "Engineer", status: "online" },
  { id: "3", name: "Grace Hopper", email: "grace@cynaris.dev", role: "Engineer", status: "away" },
  { id: "4", name: "Katherine Johnson", email: "kj@cynaris.dev", role: "Analyst", status: "offline" },
];

const columns: Column<TeamRow>[] = [
  {
    key: "name",
    header: "Member",
    render: (row) => (
      <Flex gap="var(--cyn-space-2)">
        <Avatar name={row.name} size="sm" />
        <div>
          <div style={{ fontWeight: 500 }}>{row.name}</div>
          <div style={{ fontSize: "var(--cyn-font-size-xs)", color: "var(--cyn-text-tertiary)" }}>
            {row.email}
          </div>
        </div>
      </Flex>
    ),
  },
  {
    key: "role",
    header: "Role",
    render: (row) => <Badge variant="primary">{row.role}</Badge>,
  },
  {
    key: "status",
    header: "Status",
    render: (row) => <StatusIndicator tone={row.status} />,
  },
];

export function LayoutDataPage() {
  const [selectedRow, setSelectedRow] = useState<string | null>(null);

  return (
    <Container size="xl">
      <div style={{ paddingBlock: "var(--cyn-space-12)" }}>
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
            Week 6 · Layout & Data Display
          </div>
          <h1
            style={{
              fontSize: "var(--cyn-font-size-display)",
              fontWeight: 700,
              color: "var(--cyn-text-primary)",
              margin: 0,
            }}
          >
            Layout, Containers & Data Display
          </h1>
          <p
            style={{
              marginTop: 16,
              maxWidth: 640,
              fontSize: "var(--cyn-font-size-body-lg)",
              color: "var(--cyn-text-tertiary)",
            }}
          >
            Structural primitives and data-display components for building
            real dashboards and admin interfaces.
          </p>
        </header>

        <Section
          title="Statistics"
          description="StatCards in a responsive grid. Each shows a KPI, trend, and optional icon."
        >
          <ResponsiveColumns minWidth={220}>
            <StatCard
              label="Active users"
              value="12,482"
              delta="8.4% vs last week"
              trend="up"
              icon={<Users size={16} />}
            />
            <StatCard
              label="Sessions"
              value="48,209"
              delta="2.1% vs last week"
              trend="up"
              icon={<Activity size={16} />}
            />
            <StatCard
              label="Revenue"
              value="$84.2k"
              delta="3.2% vs last week"
              trend="down"
              icon={<DollarSign size={16} />}
            />
            <StatCard
              label="Deployments"
              value="316"
              delta="Flat vs last week"
              trend="neutral"
              icon={<Package size={16} />}
            />
          </ResponsiveColumns>
        </Section>

        <Section
          title="Team table"
          description="Typed table with custom cell renderers. Click a row to select it."
        >
          <Table
            columns={columns}
            data={teamData}
            rowKey={(row) => row.id}
            onRowClick={(row) => setSelectedRow(row.id)}
          />
          {selectedRow && (
            <div
              style={{
                marginTop: "var(--cyn-space-2)",
                fontSize: "var(--cyn-font-size-sm)",
                color: "var(--cyn-text-tertiary)",
              }}
            >
              Selected: <strong>{teamData.find((r) => r.id === selectedRow)?.name}</strong>
            </div>
          )}
        </Section>

        <Section
          title="Cards & panels"
          description="Card is the primary surface. Panel is a recessive inset surface for grouping."
        >
          <Grid columns={3} gap="var(--cyn-space-4)">
            <Card
              title="Project settings"
              description="Manage workspace configuration."
              actions={<Button size="sm" variant="ghost">Edit</Button>}
              footer={<span style={{ fontSize: "var(--cyn-font-size-xs)", color: "var(--cyn-text-tertiary)" }}>Last updated 2 hours ago</span>}
            >
              <div style={{ fontSize: "var(--cyn-font-size-sm)", color: "var(--cyn-text-secondary)" }}>
                Configure access, integrations, and billing for the whole team.
              </div>
            </Card>
            <Card title="Empty card" description="Header only, no body content." />
            <Card>
              <Panel>
                <div style={{ fontSize: "var(--cyn-font-size-sm)", color: "var(--cyn-text-secondary)" }}>
                  A card with no header — just a body containing a panel.
                </div>
              </Panel>
            </Card>
          </Grid>
        </Section>

        <Section
          title="Badges & status"
          description="Color-coded semantic badges and presence indicators."
        >
          <Flex gap="var(--cyn-space-2)" wrap>
            <Badge variant="default">Default</Badge>
            <Badge variant="primary">Primary</Badge>
            <Badge variant="success" dot>Success</Badge>
            <Badge variant="warning" dot>Warning</Badge>
            <Badge variant="danger" dot>Danger</Badge>
            <Badge variant="info">Info</Badge>
          </Flex>
          <Divider label="Presence" />
          <Flex gap="var(--cyn-space-4)" wrap>
            <StatusIndicator tone="online" />
            <StatusIndicator tone="away" />
            <StatusIndicator tone="busy" />
            <StatusIndicator tone="offline" />
          </Flex>
        </Section>

        <Section
          title="List"
          description="Stacked rows with leading and trailing slots."
        >
          <List
            items={[
              { id: "1", title: "Ada Lovelace", description: "ada@cynaris.dev", leading: <Avatar name="Ada Lovelace" />, trailing: <StatusIndicator tone="online" /> },
              { id: "2", title: "Alan Turing", description: "alan@cynaris.dev", leading: <Avatar name="Alan Turing" />, trailing: <StatusIndicator tone="online" /> },
              { id: "3", title: "Grace Hopper", description: "grace@cynaris.dev", leading: <Avatar name="Grace Hopper" />, trailing: <StatusIndicator tone="away" /> },
            ]}
          />
        </Section>

        <Section
          title="Accordion"
          description="Click to expand. Keyboard accessible."
        >
          <Accordion
            items={[
              { id: "1", title: "What is CYNARIS?", content: "A design system and component library built on React, TypeScript, and a centralized token layer." },
              { id: "2", title: "How do I use a token?", content: "Consume semantic tokens (e.g. var(--cyn-surface-default)) from the Week 3 foundations layer. Never hardcode colors." },
              { id: "3", title: "Can I extend a component?", content: "Yes. Every component is a typed React component with forwardRef, so you can wrap or compose them freely." },
            ]}
          />
        </Section>

        <Section
          title="Code block"
          description="Dark surface with copy-to-clipboard."
        >
          <CodeBlock
            language="tsx"
            code={`import { Button } from "@cynaris/components";

export function SaveForm() {
  return (
    <Button variant="primary" size="md">
      Save changes
    </Button>
  );
}`}
          />
        </Section>
      </div>
    </Container>
  );
}

export default LayoutDataPage;