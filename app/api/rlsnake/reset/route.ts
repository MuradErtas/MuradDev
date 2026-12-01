import { NextResponse } from 'next/server'
import { proxyJson, readJson } from '../../../lib/backend'

export const maxDuration = 30

export async function POST(request: Request) {
  const body = await readJson(request)
  const sessionId = body?.session_id
  if (typeof sessionId !== 'string' || !sessionId) {
    return NextResponse.json({ error: 'session_id is required' }, { status: 400 })
  }
  return proxyJson('rlsnake', '/reset', { session_id: sessionId }, 15_000)
}
