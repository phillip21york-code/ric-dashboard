import type { CarryNote } from '@/lib/types'
import { cn } from '@/lib/cn'
import { ageBorderClass } from '@/lib/urgency'

export function DependencyPill({ note }: { note: CarryNote }) {
  const ring = ageBorderClass(note.age_hours)
  return (
    <div className={cn('shrink-0 max-w-full min-w-0 rounded-full border bg-surface px-3 py-1.5', ring)}>
      <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] text-content-secondary">
        <span className="shrink-0 text-content-tertiary">{note.from_project}</span>
        <span className="shrink-0 text-content-tertiary">→</span>
        <span className="shrink-0 text-content-tertiary">{note.to_project}</span>
        <span className="min-w-0 truncate text-content-primary">: {note.subject}</span>
      </div>
    </div>
  )
}
