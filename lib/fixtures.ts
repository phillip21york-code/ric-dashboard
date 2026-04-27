import type { DashboardData } from './types'

export const fixtureDashboard: DashboardData = {
  generated_at: '2026-04-27T10:30:00+10:00',
  projects: {
    'ric-core': {
      project_id: 'ric-core',
      display_name: 'ric-core',
      role_label: 'CTO',
      needs_you: [
        {
          id: 'ny-c-1',
          source: 'thread',
          thread_or_brief_id: 'CTO-thread-5',
          prompt: 'Confirm Option B (REST endpoint) for ric-dashboard data source',
          age_minutes: 12,
        },
        {
          id: 'ny-c-2',
          source: 'brief-side-panel',
          thread_or_brief_id: 'BRIEF-MULTI-TENANT-ISOLATION-IMPL-001',
          prompt: 'Approve cost estimate ($4.20) before dispatch',
          age_minutes: 47,
        },
      ],
      in_flight: [
        {
          brief_id: 'BRIEF-AUDIT-HARDENING-002',
          title: 'D44 deal-scope precondition refactor',
          current_phase: 'Phase 3 — wiring helpers into orchestrator',
          state_md_modified_at: '2026-04-27T10:18:00+10:00',
          started_at: '2026-04-27T09:05:00+10:00',
        },
      ],
      queued: [
        {
          brief_id: 'BRIEF-DEAL-PLAN-MARK-DONE-002',
          summary: 'Mark cross-repo done after ric-app lands ADR-111 follow-up',
          estimated_cost_usd: 0,
          blocked_by: ['ric-app/ADR-111'],
        },
        {
          brief_id: 'BRIEF-RERUN-006',
          summary: 'Full pipeline rerun for clta after contract drift verified',
          estimated_cost_usd: 38.4,
          blocked_by: ['BRIEF-CONTRACT-DRIFT-RECONCILIATION-002'],
        },
      ],
      carry_notes_in: [
        {
          id: 'cn-in-c-1',
          from_project: 'ric-app',
          to_project: 'ric-core',
          content: 'Dashboard JSON contract — needs MRW REST endpoint shape',
          priority: 'medium',
          status: 'open',
          created_at: '2026-04-26T14:00:00+10:00',
        },
      ],
      carry_notes_out: [
        {
          id: 'cn-out-c-1',
          from_project: 'ric-core',
          to_project: 'ric-app',
          content: 'ADR-111 cross-repo migration authority — adopt C2 ritual',
          priority: 'high',
          status: 'open',
          created_at: '2026-04-26T11:30:00+10:00',
        },
      ],
    },
    'ric-app': {
      project_id: 'ric-app',
      display_name: 'ric-app',
      role_label: 'CPO',
      needs_you: [
        {
          id: 'ny-a-1',
          source: 'thread',
          thread_or_brief_id: 'CPO-thread-3',
          prompt: 'Decide on operator-panel dark mode default',
          age_minutes: 90,
        },
      ],
      in_flight: [
        {
          brief_id: 'BRIEF-DEAL-PLAN-MARK-DONE-001',
          title: 'Mark deal-plan section done in tenant report renderer',
          current_phase: 'Phase 2 — UI wiring',
          state_md_modified_at: '2026-04-27T10:24:00+10:00',
          started_at: '2026-04-27T08:40:00+10:00',
        },
      ],
      queued: [
        {
          brief_id: 'BMAP-001-OUT-A1',
          summary: 'Outbound BMAP draft — A1 segment ICP refresh',
          estimated_cost_usd: 2.1,
          blocked_by: ['CRO/BMAP-001-INBOUND'],
        },
      ],
      carry_notes_in: [
        {
          id: 'cn-in-a-1',
          from_project: 'ric-core',
          to_project: 'ric-app',
          content: 'ADR-111 cross-repo migration authority — adopt C2 ritual',
          priority: 'high',
          status: 'open',
          created_at: '2026-04-26T11:30:00+10:00',
        },
      ],
      carry_notes_out: [
        {
          id: 'cn-out-a-1',
          from_project: 'ric-app',
          to_project: 'ric-core',
          content: 'Dashboard JSON contract — needs MRW REST endpoint shape',
          priority: 'medium',
          status: 'open',
          created_at: '2026-04-26T14:00:00+10:00',
        },
      ],
    },
    cro: {
      project_id: 'cro',
      display_name: 'CRO',
      role_label: 'CMO',
      needs_you: [
        {
          id: 'ny-r-1',
          source: 'thread',
          thread_or_brief_id: 'CRO-thread-1',
          prompt: 'Sign off on ICP narrative before BMAP-001 dispatch',
          age_minutes: 240,
        },
        {
          id: 'ny-r-2',
          source: 'brief-side-panel',
          thread_or_brief_id: 'BRIEF-CRO-WEEKLY-PIPELINE-007',
          prompt: 'Confirm weekly pipeline cadence — Tuesday 09:00 AEST',
          age_minutes: 18,
        },
      ],
      in_flight: [],
      queued: [
        {
          brief_id: 'BMAP-001-INBOUND',
          summary: 'Inbound BMAP for segment A1 — content brief + landing draft',
          estimated_cost_usd: 1.8,
          blocked_by: [],
        },
      ],
      carry_notes_in: [],
      carry_notes_out: [
        {
          id: 'cn-out-r-1',
          from_project: 'cro',
          to_project: 'ric-app',
          content: 'BMAP-001 inbound spec needed before A1 outbound can ship',
          priority: 'medium',
          status: 'open',
          created_at: '2026-04-25T16:00:00+10:00',
        },
      ],
    },
  },
  cross_project_dependencies: [
    {
      carry_note_id: 'cn-out-c-1',
      source_project: 'ric-core',
      source_item: 'ADR-111',
      target_project: 'ric-app',
      target_item: 'BRIEF-DEAL-PLAN-MARK-DONE-002',
      priority: 'high',
    },
    {
      carry_note_id: 'cn-out-r-1',
      source_project: 'cro',
      source_item: 'BMAP-001-INBOUND',
      target_project: 'ric-app',
      target_item: 'BMAP-001-OUT-A1',
      priority: 'medium',
    },
    {
      carry_note_id: 'cn-out-a-1',
      source_project: 'ric-app',
      source_item: 'BRIEF-DASHBOARD-CONTRACT',
      target_project: 'ric-core',
      target_item: 'BRIEF-MRW-DASHBOARD-ENDPOINT-001',
      priority: 'medium',
    },
  ],
}
