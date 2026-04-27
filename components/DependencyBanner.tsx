import type { CarryNote } from '@/lib/types'
import { DependencyPill } from './DependencyPill'

export function DependencyBanner({ notes }: { notes: CarryNote[] }) {
  return (
    <section className="rounded-lg border border-edge bg-surface p-3">
      <div className="mb-2 flex items-baseline gap-2">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-content-secondary">
          Cross-project dependencies
        </h2>
        <span className="text-[11px] tabular-nums text-content-tertiary">{notes.length}</span>
      </div>
      {notes.length === 0 ? (
        <p className="text-xs italic text-content-tertiary">No open cross-project dependencies.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {notes.map(n => (
            <DependencyPill key={n.id} note={n} />
          ))}
        </div>
      )}
    </section>
  )
}
