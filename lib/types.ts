export type ProjectId = 'ric-core' | 'ric-app' | 'cro'
export type Priority = 'high' | 'medium' | 'low'

export interface NeedsYouItem {
  id: string
  source: 'thread' | 'brief-side-panel'
  thread_or_brief_id: string
  prompt: string
  age_minutes: number
}

export interface BriefInFlight {
  brief_id: string
  title: string
  current_phase: string
  state_md_modified_at: string
  started_at: string
}

export interface BriefQueued {
  brief_id: string
  summary: string
  estimated_cost_usd: number | null
  blocked_by: string[]
}

export interface CarryNoteSummary {
  id: string
  from_project: ProjectId | string
  to_project: ProjectId | string
  content: string
  priority: Priority
  status: 'open' | 'closed'
  created_at: string
}

export interface ProjectData {
  project_id: ProjectId
  display_name: string
  role_label: string
  needs_you: NeedsYouItem[]
  in_flight: BriefInFlight[]
  queued: BriefQueued[]
  carry_notes_in: CarryNoteSummary[]
  carry_notes_out: CarryNoteSummary[]
}

export interface CrossProjectDependency {
  carry_note_id: string
  source_project: string
  source_item: string
  target_project: string
  target_item: string
  priority: Priority
}

export interface DashboardData {
  generated_at: string
  projects: Record<ProjectId, ProjectData>
  cross_project_dependencies: CrossProjectDependency[]
}
