import { NextResponse } from 'next/server'

const MRW_URL = process.env.MRW_URL ?? 'http://localhost:8765'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const res = await fetch(`${MRW_URL}/api/v1/dashboard`, { cache: 'no-store' })
    if (!res.ok) {
      return NextResponse.json(
        { error: `MRW returned ${res.status}` },
        { status: 502 },
      )
    }
    const data = await res.json()
    return NextResponse.json(data)
  } catch (err) {
    return NextResponse.json(
      { error: `MRW unreachable: ${(err as Error).message}` },
      { status: 503 },
    )
  }
}
