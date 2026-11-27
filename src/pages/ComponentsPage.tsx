import { useState, type ReactNode } from "react";
import { ArrowRight, Plus, Download, Trash2, Mail } from "lucide-react";
import { Button } from "../components/Button";
import {
  TextInput,
  PasswordInput,
  SearchInput,
  NumberInput,
  Textarea,
} from "../components/Input";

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
            fontSize: "var(--cyn-text-body-size)",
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

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <div
        style={{
          fontSize: "var(--cyn-text-xs-size)",
          fontWeight: 500,
          letterSpacing: "var(--cyn-tracking-wide)",
          textTransform: "uppercase",
          color: "var(--cyn-text-tertiary)",
          marginBottom: 10,
        }}
      >
        {label}
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "var(--cyn-space-3)",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export function ComponentsPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [search, setSearch] = useState("");
  const [qty, setQty] = useState(1);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const fakeSubmit = () => {
    setSubmitting(true);
    setTimeout(() => setSubmitting(false), 1500);
  };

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
            fontSize: "var(--cyn-text-xs-size)",
            fontWeight: "var(--cyn-text-xs-weight)",
            letterSpacing: "var(--cyn-text-xs-ls)",
            textTransform: "uppercase",
            color: "var(--cyn-text-link)",
            marginBottom: 12,
          }}
        >
          Week 4 · Components
        </div>
        <h1
          style={{
            fontSize: "var(--cyn-text-display-size)",
            fontWeight: "var(--cyn-text-display-weight)",
            letterSpacing: "var(--cyn-text-display-ls)",
            color: "var(--cyn-text-primary)",
            margin: 0,
          }}
        >
          Buttons & Inputs
        </h1>
        <p
          style={{
            marginTop: 16,
            maxWidth: 640,
            fontSize: "var(--cyn-text-body-lg-size)",
            color: "var(--cyn-text-tertiary)",
          }}
        >
          Reusable, accessible, typed components built on the Week 3 token
          system. Every variant, size, and state renders from semantic tokens.
        </p>
      </header>

      {/* BUTTONS */}
      <Section
        title="Buttons"
        description="7 variants across 3 sizes. All support loading, icons, and disabled states."
      >
        <Row label="Variants · md">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="icon" aria-label="Add item">
            <Plus size={20} />
          </Button>
        </Row>

        <Row label="Sizes · primary">
          <Button variant="primary" size="sm">
            Small
          </Button>
          <Button variant="primary" size="md">
            Medium
          </Button>
          <Button variant="primary" size="lg">
            Large
          </Button>
        </Row>

        <Row label="With icons">
          <Button variant="primary" rightIcon={<ArrowRight size={16} />}>
            Continue
          </Button>
          <Button variant="outline" leftIcon={<Download size={16} />}>
            Download
          </Button>
          <Button variant="destructive" leftIcon={<Trash2 size={16} />}>
            Delete
          </Button>
        </Row>

        <Row label="States">
          <Button variant="primary" disabled>
            Disabled
          </Button>
          <Button variant="primary" loading={submitting} onClick={fakeSubmit}>
            {submitting ? "Saving…" : "Save changes"}
          </Button>
          <Button variant="primary" fullWidth style={{ maxWidth: 240 }}>
            Full width
          </Button>
        </Row>
      </Section>

      {/* INPUTS */}
      <Section
        title="Text Inputs"
        description="Text, password, search, number, and textarea. All support labels, hints, errors, and icons."
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "var(--cyn-space-4)",
            marginBottom: "var(--cyn-space-4)",
          }}
        >
          <TextInput
            label="Email"
            type="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setEmail(e.target.value)
            }
            leftIcon={<Mail size={16} />}
            hint="We'll never share your email."
            required
          />
          <TextInput label="Full name" placeholder="Ada Lovelace" />
          <TextInput
            label="Username"
            placeholder="ada"
            error="This username is already taken."
            defaultValue="ada"
          />
          <TextInput
            label="Disabled field"
            placeholder="Not editable"
            disabled
            defaultValue="Locked value"
          />
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "var(--cyn-space-4)",
            marginBottom: "var(--cyn-space-4)",
          }}
        >
          <PasswordInput
            label="Password"
            placeholder="••••••••"
            value={password}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setPassword(e.target.value)
            }
            hint="At least 8 characters."
            required
          />
          <SearchInput
            label="Search"
            placeholder="Search components…"
            value={search}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setSearch(e.target.value)
            }
          />
          <NumberInput
            label="Quantity"
            value={qty}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setQty(Number(e.target.value))
            }
            min={1}
            max={99}
            hint="1–99"
          />
        </div>

        <Textarea
          label="Notes"
          placeholder="Add a description…"
          value={notes}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
            setNotes(e.target.value)
          }
          hint={`${notes.length}/500 characters`}
          maxLength={500}
        />
      </Section>

      {/* Sizes showcase */}
      <Section
        title="Input Sizes"
        description="Small (32px), medium (40px), large (48px)."
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "var(--cyn-space-4)",
          }}
        >
          <TextInput size="sm" label="Small" placeholder="32px height" />
          <TextInput size="md" label="Medium" placeholder="40px height" />
          <TextInput size="lg" label="Large" placeholder="48px height" />
        </div>
      </Section>
    </div>
  );
}

export default ComponentsPage;