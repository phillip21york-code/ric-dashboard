import { NextResponse } from 'next/server'
import { fixtureDashboard } from '@/lib/fixtures'
import type { DashboardData } from '@/lib/types'

export const dynamic = 'force-dynamic'

export async function GET() {
  const data: DashboardData = {
    ...fixtureDashboard,
    generated_at: new Date().toISOString(),
  }
  return NextResponse.json(data)
}
