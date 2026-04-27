import type { BriefInFlight, BriefQueued } from '@/lib/types'

function formatRelative(iso: string): string {
  const then = new Date(iso).getTime()
  const diff = Date.now() - then
  const mins = Math.floor(diff / 60_000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const h = Math.floor(mins / 60)
  if (h < 24) return `${h}h ago`
  const d = Math.floor(h / 24)
  return `${d}d ago`
}

export function InFlightCard({ brief }: { brief: BriefInFlight }) {
  return (
    <div className="rounded-md border border-edge bg-surface p-2.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-mono text-[12px] font-semibold text-content-primary">{brief.brief_id}</span>
        <span className="text-[11px] tabular-nums text-content-tertiary">started {formatRelative(brief.started_at)}</span>
      </div>
      <p className="mt-1 text-[13px] leading-snug text-content-secondary">{brief.title}</p>
      <p className="mt-1.5 text-[11px] uppercase tracking-[0.06em] text-status-neutral-fg">
        {brief.current_phase}
      </p>
      <p className="mt-0.5 text-[10px] text-content-tertiary">
        STATE.md updated {formatRelative(brief.state_md_modified_at)}
      </p>
    </div>
  )
}

export function QueuedCard({ brief }: { brief: BriefQueued }) {
  return (
    <div className="rounded-md border border-edge bg-surface p-2.5">
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-mono text-[12px] font-semibold text-content-primary">{brief.brief_id}</span>
        {brief.estimated_cost_usd !== null && (
          <span className="text-[11px] tabular-nums text-content-tertiary">
            ${brief.estimated_cost_usd.toFixed(2)}
          </span>
        )}
      </div>
      <p className="mt-1 text-[13px] leading-snug text-content-secondary">{brief.summary}</p>
      {brief.blocked_by.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {brief.blocked_by.map(dep => (
            <span
              key={dep}
              className="rounded-sm bg-badge-warning-bg px-1.5 py-0.5 font-mono text-[10px] text-badge-warning-text"
            >
              blocked by {dep}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
