import type { CarryNote } from '@/lib/types'
import { cn } from '@/lib/cn'

const priorityDot: Record<string, string> = {
  urgent: 'bg-status-negative-accent',
  high: 'bg-status-negative-accent',
  normal: 'bg-status-warning-accent',
  medium: 'bg-status-warning-accent',
  low: 'bg-status-neutral-accent',
}

export function CarryNotePill({
  note,
  arrow,
  counterparty,
}: {
  note: CarryNote
  arrow: '←' | '→'
  counterparty: string
}) {
  const dot = priorityDot[note.priority] ?? 'bg-status-neutral-accent'
  return (
    <div className="rounded-md border border-edge bg-surface px-2.5 py-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span
            className={cn('h-2 w-2 rounded-full shrink-0', dot)}
            aria-label={`${note.priority} priority`}
          />
          <span className="font-mono text-[11px] text-content-tertiary truncate">
            {arrow} {counterparty}
          </span>
        </div>
        <span className="text-[10px] tabular-nums text-content-tertiary shrink-0">
          {note.age_hours}h
        </span>
      </div>
      <p className="mt-1 text-[12px] leading-snug text-content-secondary">{note.subject}</p>
    </div>
  )
}
