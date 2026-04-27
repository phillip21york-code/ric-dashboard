export interface ProjectBlock {
  head_commit: string | null
  current_phase: string | null
  last_completed_brief: string | null
  carry_notes_inbound_open: number
  carry_notes_outbound_open: number
  error?: string
}

export interface CarryNote {
  id: string
  from_project: string
  to_project: string
  subject: string
  priority: string
  status: string
  created_at: string
  age_hours: number
}

export interface Handoff {
  id: string
  from_role: string
  to_role: string
  subject: string
  status: string
  created_at: string
}

export interface Workstream {
  name: string
  latest_phase: string
  latest_verdict: string
  updated_at: string
}

export interface MilestoneItem {
  id: string
  name: string
  status: 'complete' | 'in_progress' | 'not_started'
  blocked_by: string[]
  target_date: string | null
  notes: string | null
}

export interface MilestoneTier {
  id: string
  label: string
  collapsed_default: boolean
  items: MilestoneItem[]
}

export interface Milestones {
  tiers: MilestoneTier[]
}

export interface DashboardData {
  generated_at: string
  projects: Record<string, ProjectBlock>
  carry_notes: CarryNote[]
  handoffs: Handoff[]
  workstreams: Workstream[]
  milestones: Milestones
}
