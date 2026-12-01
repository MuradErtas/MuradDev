import { NextResponse } from 'next/server'
import { proxyJson, readJson } from '../../../lib/backend'

export const maxDuration = 30

const LEVELS = new Set(['untrained', 'beginner', 'intermediate', 'advanced'])

export async function POST(request: Request) {
  const body = await readJson(request)
  const modelLevel = body?.model_level
  if (typeof modelLevel !== 'string' || !LEVELS.has(modelLevel)) {
    return NextResponse.json({ error: 'model_level must be one of untrained, beginner, intermediate, advanced' }, { status: 400 })
  }
  const sessionId = typeof body?.session_id === 'string' ? body.session_id : undefined
  return proxyJson('rlsnake', '/start', { model_level: modelLevel, session_id: sessionId }, 25_000)
}
