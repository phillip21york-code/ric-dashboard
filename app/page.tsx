import { fixtureDashboard } from '@/lib/fixtures'
import { DependencyBanner } from '@/components/DependencyBanner'
import { ProjectColumn } from '@/components/ProjectColumn'

export default function Home() {
  const data = fixtureDashboard

  return (
    <main className="min-h-screen p-6">
      <header className="mb-4 flex items-baseline justify-between">
        <h1 className="text-[22px] font-semibold tracking-tight text-content-primary">RIC Dashboard</h1>
        <span className="text-[11px] uppercase tracking-[0.06em] text-content-tertiary">
          fixture data · phase 1
        </span>
      </header>

      <DependencyBanner deps={data.cross_project_dependencies} />

      <div className="mt-4 grid grid-cols-3 gap-4">
        <ProjectColumn project={data.projects['ric-core']} />
        <ProjectColumn project={data.projects['ric-app']} />
        <ProjectColumn project={data.projects['cro']} />
      </div>
    </main>
  )
}
