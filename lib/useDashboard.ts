'use client'

import useSWR from 'swr'
import type { DashboardData } from './types'

const fetcher = async (url: string): Promise<DashboardData> => {
  const res = await fetch(url)
  if (!res.ok) throw new Error(`Dashboard fetch failed: ${res.status}`)
  return res.json() as Promise<DashboardData>
}

export function useDashboard() {
  return useSWR<DashboardData>('/api/dashboard', fetcher, {
    refreshInterval: 30_000,
    revalidateOnFocus: true,
  })
}
