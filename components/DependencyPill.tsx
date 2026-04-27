import type { CrossProjectDependency, Priority } from '@/lib/types'
import { cn } from '@/lib/cn'

const priorityRing: Record<Priority, string> = {
  high: 'border-status-negative-accent',
  medium: 'border-status-warning-accent',
  low: 'border-edge-strong',
}

export function DependencyPill({ dep }: { dep: CrossProjectDependency }) {
  return (
    <div className={cn('shrink-0 rounded-full border bg-surface px-3 py-1.5', priorityRing[dep.priority])}>
      <div className="flex items-center gap-2 font-mono text-[11px] text-content-secondary">
        <span className="text-content-tertiary">{dep.source_project}</span>
        <span className="font-semibold text-content-primary">{dep.source_item}</span>
        <span className="text-content-tertiary">→ blocks →</span>
        <span className="text-content-tertiary">{dep.target_project}</span>
        <span className="font-semibold text-content-primary">{dep.target_item}</span>
      </div>
    </div>
  )
}
