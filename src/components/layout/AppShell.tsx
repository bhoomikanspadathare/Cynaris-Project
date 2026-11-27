import { useEffect, useState, type ReactNode } from 'react'
import { Menu, X, Layers } from 'lucide-react'
import { cn } from '@/lib/cn'

interface AppShellProps {
  sidebar: ReactNode
  children: ReactNode
}

export function AppShell({ sidebar, children }: AppShellProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <div className="flex h-full flex-col bg-white text-slate-900">
      <header className="flex h-14 shrink-0 items-center gap-3 border-b border-slate-200 px-4">
        <button
          type="button"
          className="rounded-md p-2 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 lg:hidden"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="app-sidebar"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <Layers size={20} aria-hidden="true" className="text-indigo-600" />
        <span className="font-semibold tracking-wide">CYNARIS</span>
        <span className="ml-auto text-xs text-slate-500">v0.1.0</span>
      </header>

      <div className="relative flex min-h-0 flex-1">
        <aside
          id="app-sidebar"
          className={cn(
            'absolute inset-y-0 left-0 z-10 w-64 shrink-0 overflow-y-auto border-r border-slate-200 bg-white p-4 transition-transform',
            'lg:static lg:translate-x-0',
            open ? 'translate-x-0' : '-translate-x-full',
          )}
        >
          {sidebar}
        </aside>
        {open && (
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 z-[5] bg-slate-900/40 lg:hidden"
            onClick={() => setOpen(false)}
          />
        )}
        <main className="min-w-0 flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  )
}
