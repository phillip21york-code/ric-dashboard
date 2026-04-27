'use client'

import { useState, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface SectionProps {
  title: string
  count: number
  defaultOpen?: boolean
  emptyLabel?: string
  children: ReactNode
}

export function Section({ title, count, defaultOpen, emptyLabel = 'Nothing here', children }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen ?? count > 0)

  return (
    <section className="border-t border-edge first:border-t-0">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="flex w-full items-center justify-between px-3 py-2 text-left hover:bg-surface-subtle"
      >
        <div className="flex items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-content-secondary">
            {title}
          </span>
          <span
            className={cn(
              'inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold tabular-nums',
              count > 0 ? 'bg-badge-info-bg text-badge-info-text' : 'bg-badge-neutral-bg text-badge-neutral-text',
            )}
          >
            {count}
          </span>
        </div>
        <span className="text-content-tertiary text-xs">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className="px-3 pb-3">
          {count === 0 ? (
            <p className="py-2 text-xs italic text-content-tertiary">{emptyLabel}</p>
          ) : (
            <div className="flex flex-col gap-2">{children}</div>
          )}
        </div>
      )}
    </section>
  )
}
