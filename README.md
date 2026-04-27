# ric-dashboard

Live status dashboard for the RIC ecosystem — three project columns
(`ric-core` / CTO, `ric-app` / CPO, CRO / CMO) plus a cross-project
dependency banner. Read-only, polls every 30 seconds. Localhost only in
v1; Vercel deploy is a separate later brief.

The intent is one place where Phillip can see, at a glance, what each
role's CC tab is doing, what's blocked on him, and what's blocked
across projects — so he only enters a chat thread when a decision is
required.

---

## Run locally

```
npm install
npm run dev
```

Open <http://localhost:3000>. (If port 3000 is in use — e.g. ric-app's
own dev server — Next falls back to 3001 and prints the URL on boot.)

Other scripts:

| Script | What it does |
| --- | --- |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run lint` | ESLint (Next.js flat config) |
| `npm run typecheck` | `tsc --noEmit` |

---

## Sections per column

Each project column renders four sections, top to bottom:

- **Needs you** — open decisions Phillip owns. Sourced from chat threads
  (manual entry for now; auto-detection later) and from briefs sitting
  in the side panel awaiting dispatch. Amber attention treatment.
- **In flight** — briefs CC is currently executing. Shows brief id,
  one-line title, current phase (best-effort from the brief's `STATE.md`
  `Current Phase` line), and a `STATE.md updated …` timestamp so a
  stalled brief is visible.
- **Queued** — briefs in the side panel waiting to be dispatched.
  Identifier + summary + estimated cost + dependency chips listing
  what's blocking dispatch.
- **Carry notes** — open carry-notes for this project, split into
  inbound (from other projects) and outbound (to other projects).
  Collapsed by default.

Above the columns: **Cross-project dependencies** banner. Each pill is
one carry-note rendered as `<source-project> <item> → blocks →
<target-project> <item>`. Pills are colour-edged by priority.

---

## Stack

- **Next.js 16.1.6** App Router, Turbopack
- **React 19.2.3**
- **TypeScript 5** (strict, with `noUncheckedIndexedAccess`)
- **Tailwind CSS v4** — design tokens live in `app/globals.css` under
  `@theme { … }` (no `tailwind.config.ts`). Tokens copied from
  `ric-app/app/globals.css` so the visual language matches.
- **Geist Sans** font via the `geist` package
- **SWR** for the 30-second polling cycle
- **clsx** + **tailwind-merge** via `lib/cn.ts`

Auth (Clerk) and Supabase are intentionally absent — out of scope for
v1.

---

## Data source — current state

The dashboard polls `GET /api/dashboard` every 30 seconds. **In v1 that
endpoint is a Next.js route returning hardcoded fixture data** from
`lib/fixtures.ts`. The fixture's shape is the contract that the real
data source must match.

The real data source will be a REST endpoint on the MRW server
(`mrw.ric-ai.com/api/v1/dashboard`) added in a follow-up brief
(`BRIEF-MRW-DASHBOARD-ENDPOINT-001`) in the `ric-connect-mrw` repo.
Once that endpoint exists, `lib/useDashboard.ts` is the only place that
needs to change — point it at the production URL via an env var. The
dashboard becomes Vercel-deployable from that moment.

The mock route exists so the UI is shippable now, before the MRW
endpoint lands.

---

## JSON contract

The complete shape lives in `lib/types.ts`. Top-level:

```ts
interface DashboardData {
  generated_at: string                           // ISO 8601
  projects: Record<ProjectId, ProjectData>       // 'ric-core' | 'ric-app' | 'cro'
  cross_project_dependencies: CrossProjectDependency[]
}
```

Field names are anchored to the MRW Pydantic models in
`ric-connect-mrw` so the follow-up REST brief can wrap the existing
pure tool functions (`mrw_list_roles()`, `read_handoffs_in()`,
`list_carry_notes()`, `list_workstreams()`) directly.

---

## Layout

```
┌──────────────────────────────────────────────────────────┐
│  RIC Dashboard                       updated 12s ago     │
├──────────────────────────────────────────────────────────┤
│  Cross-project dependencies (3)                          │
│  [ric-core ADR-111 → blocks → ric-app BRIEF-…]           │
│  [cro BMAP-001-INBOUND → blocks → ric-app BMAP-001-…]    │
├────────────────┬────────────────┬────────────────────────┤
│ ric-core CTO   │ ric-app CPO    │ CRO CMO                │
├────────────────┼────────────────┼────────────────────────┤
│ Needs you (2)  │ Needs you (1)  │ Needs you (2)          │
│ In flight (1)  │ In flight (1)  │ In flight (0)          │
│ Queued (2)     │ Queued (1)     │ Queued (1)             │
│ Carry notes (2)│ Carry notes (2)│ Carry notes (1)        │
└────────────────┴────────────────┴────────────────────────┘
```

---

## Out of scope for v1

- Auth (localhost only)
- Vercel deploy
- Sub-agent surface ("Claude is working on X")
- Editing actions from the dashboard (read-only)
- Notifications / alerting
- Mobile responsive (desktop-only)
- Dark mode

Each will land in its own follow-up brief.
