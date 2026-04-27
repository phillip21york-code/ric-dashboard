import type { CrossProjectDependency } from '@/lib/types'
import { DependencyPill } from './DependencyPill'

export function DependencyBanner({ deps }: { deps: CrossProjectDependency[] }) {
  return (
    <section className="rounded-lg border border-edge bg-surface p-3">
      <div className="mb-2 flex items-baseline gap-2">
        <h2 className="text-[11px] font-semibold uppercase tracking-[0.06em] text-content-secondary">
          Cross-project dependencies
        </h2>
        <span className="text-[11px] tabular-nums text-content-tertiary">{deps.length}</span>
      </div>
      {deps.length === 0 ? (
        <p className="text-xs italic text-content-tertiary">No open cross-project dependencies.</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {deps.map(dep => (
            <DependencyPill key={dep.carry_note_id} dep={dep} />
          ))}
        </div>
      )}
    </section>
  )
}
