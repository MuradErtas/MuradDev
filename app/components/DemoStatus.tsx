'use client'

import type { DemoBackendState } from '../hooks/useDemoBackend'

const COPY: Record<DemoBackendState, string> = {
  checking: 'Connecting to the model server…',
  waking: 'Waking up the demo…',
  ready: 'Model server online',
  offline: 'The model server didn’t wake up',
}

type DemoStatusProps = {
  state: DemoBackendState
  elapsed: number
  onRetry: () => void
}

/** Live status of a Python demo backend, including cold-start progress. */
export default function DemoStatus({ state, elapsed, onRetry }: DemoStatusProps) {
  // Railway cold starts usually finish within a minute.
  const progress = Math.min(95, Math.round((elapsed / 60) * 100))
  return (
    <div className="demo-status" data-state={state} role="status" aria-live="polite">
      <span className="demo-status-dot" aria-hidden="true" />
      <div className="demo-status-copy">
        <strong>{COPY[state]}</strong>
        {state === 'waking' && (
          <span>The server sleeps when nobody is using it, so the first load can take up to a minute. {elapsed}s</span>
        )}
        {state === 'offline' && <span>It may be redeploying. Try again in a minute.</span>}
        {state === 'waking' && (
          <span className="demo-status-bar" aria-hidden="true"><i style={{ width: `${progress}%` }} /></span>
        )}
      </div>
      {state === 'offline' && (
        <button type="button" className="button button-secondary button-sm" onClick={onRetry}>Try again</button>
      )}
    </div>
  )
}
