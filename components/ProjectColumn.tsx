import type { ProjectData } from '@/lib/types'
import { Section } from './Section'
import { NeedsYouItem } from './NeedsYouItem'
import { InFlightCard, QueuedCard } from './BriefCard'
import { CarryNotePill } from './CarryNotePill'

export function ProjectColumn({ project }: { project: ProjectData }) {
  const carryTotal = project.carry_notes_in.length + project.carry_notes_out.length

  return (
    <div className="rounded-lg border border-edge bg-surface">
      <header className="border-b border-edge px-3 py-2.5">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-mono text-[14px] font-semibold text-content-primary">{project.display_name}</h2>
          <span className="text-[11px] uppercase tracking-[0.06em] text-content-tertiary">{project.role_label}</span>
        </div>
      </header>

      <Section title="Needs you" count={project.needs_you.length} emptyLabel="No decisions pending">
        {project.needs_you.map(item => (
          <NeedsYouItem key={item.id} item={item} />
        ))}
      </Section>

      <Section title="In flight" count={project.in_flight.length} emptyLabel="No briefs running">
        {project.in_flight.map(brief => (
          <InFlightCard key={brief.brief_id} brief={brief} />
        ))}
      </Section>

      <Section title="Queued" count={project.queued.length} emptyLabel="Queue empty">
        {project.queued.map(brief => (
          <QueuedCard key={brief.brief_id} brief={brief} />
        ))}
      </Section>

      <Section title="Carry notes" count={carryTotal} emptyLabel="No open carry notes" defaultOpen={false}>
        {project.carry_notes_in.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <p className="text-[10px] uppercase tracking-[0.06em] text-content-tertiary">In</p>
            {project.carry_notes_in.map(note => (
              <CarryNotePill key={note.id} note={note} direction="in" />
            ))}
          </div>
        )}
        {project.carry_notes_out.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <p className="text-[10px] uppercase tracking-[0.06em] text-content-tertiary">Out</p>
            {project.carry_notes_out.map(note => (
              <CarryNotePill key={note.id} note={note} direction="out" />
            ))}
          </div>
        )}
      </Section>
    </div>
  )
}
