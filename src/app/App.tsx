import { AppShell } from '@/components/layout/AppShell'

export function App() {
  return (
    <AppShell
      sidebar={
        <nav aria-label="Primary">
          <a
            href="#overview"
            aria-current="page"
            className="block rounded-md bg-indigo-50 px-3 py-2 text-sm font-medium text-indigo-700"
          >
            Overview
          </a>
        </nav>
      }
    >
      <h1 id="overview" className="text-2xl font-semibold">
        CYNARIS Design System
      </h1>
      <p className="mt-2 max-w-prose text-slate-600">
        Week 1 foundation: project scaffold, tooling, and responsive application shell.
      </p>
    </AppShell>
  )
}
