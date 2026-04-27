import type { CarryNote } from '@/lib/types'
import { cn } from '@/lib/cn'

const priorityRing: Record<string, string> = {
  urgent: 'border-status-negative-accent',
  high: 'border-status-negative-accent',
  normal: 'border-status-warning-accent',
  medium: 'border-status-warning-accent',
  low: 'border-edge-strong',
}

export function DependencyPill({ note }: { note: CarryNote }) {
  const ring = priorityRing[note.priority] ?? 'border-edge-strong'
  return (
    <div className={cn('shrink-0 rounded-full border bg-surface px-3 py-1.5', ring)}>
      <div className="flex items-center gap-2 font-mono text-[11px] text-content-secondary">
        <span className="text-content-tertiary">{note.from_project}</span>
        <span className="text-content-tertiary">→</span>
        <span className="text-content-tertiary">{note.to_project}</span>
        <span className="text-content-primary">: {note.subject}</span>
      </div>
    </div>
  )
}
