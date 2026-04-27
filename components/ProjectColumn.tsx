import type { ProjectBlock, CarryNote } from '@/lib/types'
import { Section } from './Section'
import { CarryNotePill } from './CarryNotePill'

interface Props {
  projectId: string
  project: ProjectBlock
  carryNotesIn: CarryNote[]
  carryNotesOut: CarryNote[]
  compact?: boolean
}

export function ProjectColumn({ projectId, project, carryNotesIn, carryNotesOut, compact = false }: Props) {
  const carryTotal = carryNotesIn.length + carryNotesOut.length
  const phase = project.current_phase ?? '—'
  const phaseTruncated = phase.length > 100 ? `${phase.slice(0, 100)}…` : phase

  if (compact) {
    return (
      <div className="rounded-lg border border-edge bg-surface">
        <header className="space-y-1 border-b border-edge px-2.5 py-2">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-mono text-[13px] font-semibold text-content-primary truncate">
              {projectId}
            </h2>
            {project.head_commit && (
              <span className="font-mono text-[10px] text-content-tertiary">
                {project.head_commit}
              </span>
            )}
          </div>
          {project.last_completed_brief && (
            <p className="text-[10px] uppercase tracking-[0.06em] text-content-tertiary">
              last brief:{' '}
              <span className="font-mono normal-case">{project.last_completed_brief}</span>
            </p>
          )}
          {project.error && (
            <p className="text-[10px] text-status-negative-fg">
              state read failed: {project.error}
            </p>
          )}
        </header>

        {carryTotal > 0 && (
          <Section
            title="Carry notes"
            count={carryTotal}
            emptyLabel="No open carry notes"
            defaultOpen={false}
          >
            {carryNotesIn.length > 0 && (
              <div className="flex flex-col gap-1.5">
                <p className="text-[10px] uppercase tracking-[0.06em] text-content-tertiary">In</p>
                {carryNotesIn.map(n => (
                  <CarryNotePill key={n.id} note={n} arrow="←" counterparty={n.from_project} />
                ))}
              </div>
            )}
            {carryNotesOut.length > 0 && (
              <div className="flex flex-col gap-1.5">
                <p className="text-[10px] uppercase tracking-[0.06em] text-content-tertiary">Out</p>
                {carryNotesOut.map(n => (
                  <CarryNotePill key={n.id} note={n} arrow="→" counterparty={n.to_project} />
                ))}
              </div>
            )}
          </Section>
        )}
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-edge bg-surface">
      <header className="space-y-1 border-b border-edge px-3 py-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-mono text-[14px] font-semibold text-content-primary truncate">
            {projectId}
          </h2>
          {project.head_commit && (
            <span className="font-mono text-[11px] text-content-tertiary">
              {project.head_commit}
            </span>
          )}
        </div>
        <p className="text-[11px] text-content-secondary truncate" title={phase}>
          {phaseTruncated}
        </p>
        {project.last_completed_brief && (
          <p className="text-[10px] uppercase tracking-[0.06em] text-content-tertiary">
            last brief:{' '}
            <span className="font-mono normal-case">{project.last_completed_brief}</span>
          </p>
        )}
        {project.error && (
          <p className="text-[11px] text-status-negative-fg">
            state read failed: {project.error}
          </p>
        )}
      </header>

      <Section title="Needs you" count={0} emptyLabel="no items tracked yet">
        {null}
      </Section>
      <Section title="In flight" count={0} emptyLabel="no items tracked yet">
        {null}
      </Section>
      <Section title="Queued" count={0} emptyLabel="no items tracked yet">
        {null}
      </Section>

      <Section
        title="Carry notes"
        count={carryTotal}
        emptyLabel="No open carry notes"
        defaultOpen={false}
      >
        {carryNotesIn.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <p className="text-[10px] uppercase tracking-[0.06em] text-content-tertiary">In</p>
            {carryNotesIn.map(n => (
              <CarryNotePill key={n.id} note={n} arrow="←" counterparty={n.from_project} />
            ))}
          </div>
        )}
        {carryNotesOut.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <p className="text-[10px] uppercase tracking-[0.06em] text-content-tertiary">Out</p>
            {carryNotesOut.map(n => (
              <CarryNotePill key={n.id} note={n} arrow="→" counterparty={n.to_project} />
            ))}
          </div>
        )}
      </Section>
    </div>
  )
}
