import { NextRequest } from 'next/server'
import { CompactedMonitorStateWrapper, getFromStore } from '@/worker/src/store'

export const runtime = 'edge'

// Tiny public endpoint for the status widget in the Megatrix, SlotLink and GlassHouse footers.
// Returns only the overall state, never monitor names or details.
//   operational: nothing is down
//   degraded:    something is down (less than half)
//   outage:      half or more is down
//   unknown:     no data, or the monitor has not reported for 5 minutes
const headers = {
  'Content-Type': 'application/json',
  'Cache-Control': 'public, max-age=30, s-maxage=30',
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export default async function handler(req: NextRequest): Promise<Response> {
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers })

  const state = new CompactedMonitorStateWrapper(await getFromStore(process.env as any, 'state'))
  const { overallUp: up, overallDown: down, lastUpdate } = state.data
  const total = up + down
  const stale = Date.now() / 1000 - lastUpdate > 300

  let status: 'operational' | 'degraded' | 'outage' | 'unknown'
  if (lastUpdate === 0 || total === 0 || stale) status = 'unknown'
  else if (down === 0) status = 'operational'
  else if (down * 2 >= total) status = 'outage'
  else status = 'degraded'

  return new Response(JSON.stringify({ status, up, down, total, updatedAt: lastUpdate }), {
    headers,
  })
}
