'use client'

import { useState } from 'react'
import type { MilestoneItem, MilestoneTier, Milestones } from '@/lib/types'

const STATUS_DOT: Record<MilestoneItem['status'], string> = {
  complete: 'bg-status-positive-accent',
  in_progress: 'bg-status-neutral-accent',
  not_started: 'bg-status-absent-accent',
}

function StatusDot({ status }: { status: MilestoneItem['status'] }) {
  return (
    <span
      className={`mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full ${STATUS_DOT[status]}`}
      aria-label={status.replace('_', ' ')}
    />
  )
}

function ItemRow({ item }: { item: MilestoneItem }) {
  const showBlocked = item.status !== 'complete' && item.blocked_by.length > 0
  return (
    <div className="flex items-start gap-2 px-1 py-1">
      <StatusDot status={item.status} />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <span className="text-[12px] text-content-primary">{item.name}</span>
          {item.target_date && (
            <span className="ml-auto font-mono text-[11px] text-content-tertiary">
              {item.target_date}
            </span>
          )}
        </div>
        {item.notes && (
          <p className="text-[11px] text-content-tertiary">{item.notes}</p>
        )}
        {showBlocked && (
          <p className="text-[11px] text-content-tertiary">
            blocked by: {item.blocked_by.join(', ')}
          </p>
        )}
      </div>
    </div>
  )
}

function TierSection({ tier }: { tier: MilestoneTier }) {
  const [open, setOpen] = useState(!tier.collapsed_default)
  return (
    <section className="mt-2 first:mt-0">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="flex w-full items-center gap-2 px-1 py-1 text-left"
      >
        <span
          className={`text-content-tertiary text-xs transition-transform ${open ? 'rotate-90' : ''}`}
          aria-hidden
        >
          ▸
        </span>
        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-content-secondary">
          {tier.label}
        </span>
        <span className="text-[11px] tabular-nums text-content-tertiary">{tier.items.length}</span>
      </button>
      {open && (
        <div className="mt-1">
          {tier.items.map(item => (
            <ItemRow key={item.id} item={item} />
          ))}
        </div>
      )}
    </section>
  )
}

export function RoadmapPanel({ milestones }: { milestones: Milestones }) {
  return (
    <>
      <div className="mb-2 flex items-baseline gap-2">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-content-secondary">
          Roadmap
        </h2>
      </div>
      {milestones.tiers.length === 0 ? (
        <p className="text-xs italic text-content-tertiary">No roadmap data.</p>
      ) : (
        milestones.tiers.map(tier => <TierSection key={tier.id} tier={tier} />)
      )}
    </>
  )
}
