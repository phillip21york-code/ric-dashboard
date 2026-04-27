'use client'

import { useState, type ReactNode } from 'react'

interface InfraSectionProps {
  title: string
  count: number
  children: ReactNode
}

export function InfraSection({ title, count, children }: InfraSectionProps) {
  const [open, setOpen] = useState(false)

  return (
    <section className="mt-4">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="flex w-full items-center gap-2 px-1 py-1.5 text-left"
      >
        <span
          className={`text-content-tertiary text-xs transition-transform ${open ? 'rotate-90' : ''}`}
          aria-hidden
        >
          ▸
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-content-secondary">
          {title}
        </span>
        <span className="text-[11px] tabular-nums text-content-tertiary">{count}</span>
      </button>
      {open && (
        <div className="mt-2 grid gap-3 grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
          {children}
        </div>
      )}
    </section>
  )
}
