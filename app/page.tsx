'use client'

import { useDashboard } from '@/lib/useDashboard'
import { DependencyBanner } from '@/components/DependencyBanner'
import { ProjectColumn } from '@/components/ProjectColumn'

function formatLastUpdated(iso: string | undefined): string {
  if (!iso) return ''
  const seconds = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000))
  if (seconds < 60) return `${seconds}s ago`
  const mins = Math.floor(seconds / 60)
  return `${mins}m ago`
}

export default function Home() {
  const { data, error, isLoading } = useDashboard()
  const projectEntries = data ? Object.entries(data.projects) : []

  return (
    <main className="min-h-screen p-6">
      <header className="mb-4 flex items-baseline justify-between">
        <h1 className="text-[22px] font-semibold tracking-tight text-content-primary">
          RIC Dashboard
        </h1>
        <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.06em] text-content-tertiary">
          {error && <span className="text-status-negative-fg">fetch error</span>}
          {isLoading && !data && <span>loading…</span>}
          {data && <span>updated {formatLastUpdated(data.generated_at)}</span>}
        </div>
      </header>

      <DependencyBanner notes={data?.carry_notes ?? []} />

      <div className="mt-4 grid gap-4 grid-cols-[repeat(auto-fit,minmax(280px,1fr))]">
        {data ? (
          projectEntries.map(([id, project]) => (
            <ProjectColumn
              key={id}
              projectId={id}
              project={project}
              carryNotesIn={data.carry_notes.filter(n => n.to_project === id)}
              carryNotesOut={data.carry_notes.filter(n => n.from_project === id)}
            />
          ))
        ) : (
          <>
            <SkeletonColumn label="…" />
            <SkeletonColumn label="…" />
            <SkeletonColumn label="…" />
          </>
        )}
      </div>
    </main>
  )
}

function SkeletonColumn({ label }: { label: string }) {
  return (
    <div className="rounded-lg border border-edge bg-surface">
      <div className="border-b border-edge px-3 py-2.5">
        <p className="font-mono text-[14px] font-semibold text-content-tertiary">{label}</p>
      </div>
      <div className="space-y-2 p-3">
        <div className="h-4 w-3/4 rounded bg-surface-muted" />
        <div className="h-4 w-1/2 rounded bg-surface-muted" />
        <div className="h-4 w-2/3 rounded bg-surface-muted" />
      </div>
    </div>
  )
}
