'use client'

import { useState } from 'react'
import type { CarryNote } from '@/lib/types'
import { DependencyPill } from './DependencyPill'

const PRIORITY_WEIGHT: Record<string, number> = {
  urgent: 0,
  high: 0,
  normal: 1,
  medium: 1,
  low: 2,
}

const VISIBLE_LIMIT = 5

function sortNotes(notes: CarryNote[]): CarryNote[] {
  return [...notes].sort((a, b) => {
    const wa = PRIORITY_WEIGHT[a.priority] ?? 1
    const wb = PRIORITY_WEIGHT[b.priority] ?? 1
    if (wa !== wb) return wa - wb
    return b.age_hours - a.age_hours
  })
}

export function DependencyBanner({ notes }: { notes: CarryNote[] }) {
  const [expanded, setExpanded] = useState(false)
  const sorted = sortNotes(notes)
  const overflow = sorted.length - VISIBLE_LIMIT
  const visible = expanded || overflow <= 0 ? sorted : sorted.slice(0, VISIBLE_LIMIT)

  return (
    <>
      <div className="mb-2 flex items-baseline gap-2">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-content-secondary">
          Cross-project dependencies
        </h2>
        <span className="text-[11px] tabular-nums text-content-tertiary">{notes.length}</span>
      </div>
      {notes.length === 0 ? (
        <p className="text-xs italic text-content-tertiary">No open cross-project dependencies.</p>
      ) : (
        <div className="flex flex-wrap gap-2 overflow-hidden">
          {visible.map(n => (
            <DependencyPill key={n.id} note={n} />
          ))}
          {overflow > 0 && (
            <button
              type="button"
              onClick={() => setExpanded(e => !e)}
              className="shrink-0 rounded-full border border-edge-strong bg-surface-subtle px-3 py-1.5 font-mono text-[11px] text-content-secondary hover:bg-surface-muted"
            >
              {expanded ? 'show less' : `+${overflow} more`}
            </button>
          )}
        </div>
      )}
    </>
  )
}
