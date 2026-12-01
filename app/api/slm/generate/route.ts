import { NextResponse } from 'next/server'
import { proxyJson, readJson } from '../../../lib/backend'

export const maxDuration = 60

const MAX_PROMPT_CHARS = 500

export async function POST(request: Request) {
  const body = await readJson(request)
  const prompt = typeof body?.prompt === 'string' ? body.prompt.trim() : ''
  if (!prompt) return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
  if (prompt.length > MAX_PROMPT_CHARS) {
    return NextResponse.json({ error: `Prompt must be ${MAX_PROMPT_CHARS} characters or fewer` }, { status: 400 })
  }
  // 55s leaves headroom under the 60s function limit.
  return proxyJson('slm', '/generate', { prompt, max_tokens: 50 }, 55_000)
}
