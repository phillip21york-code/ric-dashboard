import type { NeedsYouItem as NeedsYouItemType } from '@/lib/types'

function formatAge(minutes: number): string {
  if (minutes < 60) return `${minutes}m`
  const h = Math.floor(minutes / 60)
  if (h < 24) return `${h}h`
  const d = Math.floor(h / 24)
  return `${d}d`
}

export function NeedsYouItem({ item }: { item: NeedsYouItemType }) {
  return (
    <div className="rounded-md border border-attention-border bg-attention-bg p-2.5">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[13px] leading-tight text-attention-text">{item.prompt}</p>
        <span className="shrink-0 text-[11px] tabular-nums text-content-tertiary">{formatAge(item.age_minutes)}</span>
      </div>
      <p className="mt-1.5 text-[11px] uppercase tracking-[0.06em] text-content-tertiary">
        {item.source === 'thread' ? 'thread' : 'brief'} · {item.thread_or_brief_id}
      </p>
    </div>
  )
}
