import type { CarryNoteSummary, Priority } from '@/lib/types'
import { cn } from '@/lib/cn'

const priorityDot: Record<Priority, string> = {
  high: 'bg-status-negative-accent',
  medium: 'bg-status-warning-accent',
  low: 'bg-status-neutral-accent',
}

export function CarryNotePill({ note, direction }: { note: CarryNoteSummary; direction: 'in' | 'out' }) {
  const counterparty = direction === 'in' ? note.from_project : note.to_project
  const arrow = direction === 'in' ? '←' : '→'

  return (
    <div className="rounded-md border border-edge bg-surface px-2.5 py-2">
      <div className="flex items-center gap-2">
        <span className={cn('h-2 w-2 rounded-full shrink-0', priorityDot[note.priority])} aria-label={`${note.priority} priority`} />
        <span className="font-mono text-[11px] text-content-tertiary">
          {arrow} {counterparty}
        </span>
      </div>
      <p className="mt-1 text-[12px] leading-snug text-content-secondary">{note.content}</p>
    </div>
  )
}
