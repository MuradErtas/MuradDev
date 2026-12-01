import { NextResponse } from 'next/server'

/**
 * One client for the Python demo backends hosted on Railway.
 *
 * - Normalises the base URL once (adds https://, strips trailing slashes).
 * - Every request has a hard timeout, so a sleeping backend can never hang a
 *   serverless function until the platform kills it.
 * - Errors come back as small JSON bodies the demo pages understand
 *   (`waking: true` means "the backend is probably cold-starting, retry").
 * - Never exposes the backend URL to the browser.
 */

export type BackendName = 'rlsnake' | 'slm'

const ENV_KEYS: Record<BackendName, string> = {
  rlsnake: 'RL_SNAKE_API',
  slm: 'SLM_COMP_API',
}

export function backendBaseUrl(name: BackendName): string | null {
  let raw = process.env[ENV_KEYS[name]]?.trim()
  if (!raw) {
    // Local development only: assume the FastAPI server is running on :8000.
    if (process.env.NODE_ENV !== 'production') raw = 'http://localhost:8000'
    else return null
  }
  if (!/^https?:\/\//i.test(raw)) raw = `https://${raw}`
  return raw.replace(/\/+$/, '')
}

export class BackendError extends Error {
  constructor(
    public readonly kind: 'not_configured' | 'timeout' | 'unreachable',
    message: string,
  ) {
    super(message)
  }
}

export async function backendFetch(
  name: BackendName,
  path: string,
  init: RequestInit & { timeoutMs: number },
): Promise<Response> {
  const base = backendBaseUrl(name)
  if (!base) throw new BackendError('not_configured', `${ENV_KEYS[name]} is not set`)

  const { timeoutMs, ...rest } = init
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    return await fetch(`${base}${path}`, { ...rest, cache: 'no-store', signal: controller.signal })
  } catch (error) {
    if (controller.signal.aborted) {
      throw new BackendError('timeout', `No response within ${Math.round(timeoutMs / 1000)}s`)
    }
    throw new BackendError('unreachable', error instanceof Error ? error.message : 'Connection failed')
  } finally {
    clearTimeout(timer)
  }
}

export function backendErrorResponse(error: unknown) {
  if (error instanceof BackendError) {
    if (error.kind === 'not_configured') {
      console.error(`[backend] ${error.message}`)
      return NextResponse.json(
        { error: 'Demo backend is not configured', waking: false },
        { status: 503 },
      )
    }
    return NextResponse.json(
      {
        error: error.kind === 'timeout' ? 'The demo backend took too long to respond' : 'The demo backend is unreachable',
        details: 'It may be waking up from sleep. Try again in a few seconds.',
        waking: true,
      },
      { status: error.kind === 'timeout' ? 504 : 503 },
    )
  }
  console.error('[backend] unexpected error', error)
  return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
}

/** POST JSON to the backend and relay its JSON answer (or a friendly error). */
export async function proxyJson(name: BackendName, path: string, body: unknown, timeoutMs: number) {
  try {
    const response = await backendFetch(name, path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      timeoutMs,
    })
    const data = await response.json().catch(() => null)
    if (!response.ok) {
      // Railway answers 502/503 while a service is starting.
      const waking = response.status === 502 || response.status === 503
      return NextResponse.json(
        {
          error: 'The demo backend returned an error',
          details: data?.detail ?? data?.error ?? `HTTP ${response.status}`,
          waking,
        },
        { status: response.status },
      )
    }
    return NextResponse.json(data)
  } catch (error) {
    return backendErrorResponse(error)
  }
}

/**
 * Lightweight health probe. Short timeout on purpose: the browser keeps
 * polling while the backend wakes, which gives visitors live feedback
 * instead of one long silent request.
 */
export async function healthResponse(name: BackendName, timeoutMs = 20_000) {
  const started = Date.now()
  try {
    let response = await backendFetch(name, '/health', { method: 'GET', timeoutMs })
    if (response.status === 404) response = await backendFetch(name, '/', { method: 'GET', timeoutMs })
    const latencyMs = Date.now() - started
    if (!response.ok) {
      return NextResponse.json(
        { status: 'unhealthy', pythonApi: 'starting', latencyMs, waking: true },
        { status: 503, headers: { 'Cache-Control': 'no-store' } },
      )
    }
    return NextResponse.json(
      { status: 'healthy', pythonApi: 'reachable', latencyMs },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch (error) {
    const kind = error instanceof BackendError ? error.kind : 'unreachable'
    return NextResponse.json(
      { status: 'unhealthy', pythonApi: kind, waking: kind !== 'not_configured' },
      { status: 503, headers: { 'Cache-Control': 'no-store' } },
    )
  }
}

export async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  try {
    const data = await request.json()
    return data && typeof data === 'object' ? data : null
  } catch {
    return null
  }
}
