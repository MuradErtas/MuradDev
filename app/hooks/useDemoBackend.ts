'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export type DemoBackendState = 'checking' | 'waking' | 'ready' | 'offline'

/** How long to keep polling a cold backend before giving up. */
const WAKE_BUDGET_MS = 120_000
/** Per-probe cap in the browser (the server side caps at ~20s). */
const PROBE_TIMEOUT_MS = 25_000
const RETRY_DELAY_MS = 3_000

async function probe(healthPath: string): Promise<boolean> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS)
  try {
    const res = await fetch(`${healthPath}?ts=${Date.now()}`, { cache: 'no-store', signal: controller.signal })
    if (!res.ok) return false
    const data = await res.json().catch(() => null)
    return data?.status === 'healthy'
  } catch {
    return false
  } finally {
    clearTimeout(timer)
  }
}

/**
 * Tracks whether a Python demo backend is awake. On mount it probes once and,
 * if the backend is asleep, keeps pinging it (which is what wakes a Railway
 * service) while exposing elapsed time so the page can show progress.
 */
export function useDemoBackend(healthPath: string) {
  const [state, setState] = useState<DemoBackendState>('checking')
  const [elapsed, setElapsed] = useState(0)
  const runRef = useRef(0)

  const wake = useCallback(async () => {
    const run = ++runRef.current
    const started = Date.now()
    const tick = setInterval(() => {
      if (runRef.current === run) setElapsed(Math.floor((Date.now() - started) / 1000))
    }, 1000)
    setElapsed(0)
    setState(prev => (prev === 'offline' ? 'waking' : prev))

    try {
      let first = true
      while (runRef.current === run && Date.now() - started < WAKE_BUDGET_MS) {
        if (await probe(healthPath)) {
          if (runRef.current === run) setState('ready')
          return
        }
        if (runRef.current !== run) return
        if (first) {
          setState('waking')
          first = false
        }
        await new Promise(resolve => setTimeout(resolve, RETRY_DELAY_MS))
      }
      if (runRef.current === run) setState('offline')
    } finally {
      clearInterval(tick)
    }
  }, [healthPath])

  useEffect(() => {
    wake()
    return () => {
      runRef.current++
    }
  }, [wake])

  /** Call when a real request failed with `waking: true`. */
  const markAsleep = useCallback(() => {
    setState('waking')
    wake()
  }, [wake])

  return { state, ready: state === 'ready', elapsed, retry: wake, markAsleep }
}
