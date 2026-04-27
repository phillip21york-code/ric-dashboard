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

const PHASE_MAX = 50
const PHASE_MIN_BREAK = 40

function truncatePhase(phase: string): string {
  if (phase.length <= PHASE_MAX) return phase
  const slice = phase.slice(0, PHASE_MAX)
  const lastSpace = slice.lastIndexOf(' ')
  if (lastSpace >= PHASE_MIN_BREAK) return `${slice.slice(0, lastSpace)}…`
  return `${slice}…`
}

const DATE_RE = /\b(\d{4}-\d{2}-\d{2})\b/

function extractUpdatedDate(project: ProjectBlock): string | null {
  for (const field of [project.current_phase, project.last_completed_brief]) {
    if (!field) continue
    const m = field.match(DATE_RE)
    if (m && m[1]) return m[1]
  }
  return null
}

export function ProjectColumn({ projectId, project, carryNotesIn, carryNotesOut, compact = false }: Props) {
  const carryTotal = carryNotesIn.length + carryNotesOut.length
  const phase = project.current_phase ?? '—'
  const phaseTruncated = truncatePhase(phase)
  const updatedDate = extractUpdatedDate(project)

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
          <div className="flex items-baseline justify-between gap-2">
            {project.last_completed_brief && (
              <span className="font-mono text-[10px] text-content-tertiary truncate">
                {project.last_completed_brief}
              </span>
            )}
            {updatedDate && (
              <span className="font-mono text-[10px] text-content-tertiary shrink-0">
                Updated: {updatedDate}
              </span>
            )}
          </div>
          {project.error && (
            <p className="text-[10px] text-status-negative-fg">
              state read failed: {project.error}
            </p>
          )}
        </header>

        {carryTotal > 0 && (
          <Section title="Carry notes" count={carryTotal} emptyLabel="No open carry notes">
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
          <p className="font-mono text-[10px] text-content-tertiary truncate">
            {project.last_completed_brief}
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

      <Section title="Carry notes" count={carryTotal} emptyLabel="No open carry notes">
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
