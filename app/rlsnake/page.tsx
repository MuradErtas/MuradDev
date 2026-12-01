'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import DemoStatus from '../components/DemoStatus'
import ProjectHero, { ProjectPager } from '../components/ProjectHero'
import SiteChrome from '../components/SiteChrome'
import { projectCatalog } from '../constants/projects'
import { useDemoBackend } from '../hooks/useDemoBackend'

const project = projectCatalog.snake

type ModelLevel = 'untrained' | 'beginner' | 'intermediate' | 'advanced'

interface GameState {
  score: number
  gameOver: boolean
  moves: number
  snake: [number, number][]
  food: [number, number] | null
}

const EMPTY_GAME: GameState = { score: 0, gameOver: false, moves: 0, snake: [], food: null }

const MODELS: { id: ModelLevel; name: string; description: string; episodes: number }[] = [
  { id: 'untrained', name: 'Untrained', description: 'Random actions, no training', episodes: 0 },
  { id: 'beginner', name: 'Beginner', description: 'Learns to avoid walls', episodes: 50 },
  { id: 'intermediate', name: 'Intermediate', description: 'Heads for food, dodges its tail', episodes: 250 },
  { id: 'advanced', name: 'Advanced', description: 'Efficient, deliberate play', episodes: 1000 },
]

const GRID_SIZE = 20
const SPEEDS = { '1×': 150, '2×': 75 } as const
type Speed = keyof typeof SPEEDS

const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

function toGame(data: Record<string, unknown>): GameState {
  return {
    score: Number(data.score) || 0,
    gameOver: Boolean(data.game_over),
    moves: Number(data.moves) || 0,
    snake: Array.isArray(data.snake) ? (data.snake as [number, number][]) : [],
    food: Array.isArray(data.food) && data.food.length === 2 ? (data.food as [number, number]) : null,
  }
}

function drawBoard(canvas: HTMLCanvasElement, game: GameState) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const dpr = window.devicePixelRatio || 1
  const size = canvas.clientWidth
  if (canvas.width !== Math.round(size * dpr)) {
    canvas.width = Math.round(size * dpr)
    canvas.height = Math.round(size * dpr)
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  const cell = size / GRID_SIZE

  ctx.fillStyle = '#0c0c0e'
  ctx.fillRect(0, 0, size, size)
  ctx.fillStyle = '#1d1d21'
  for (let x = 0; x < GRID_SIZE; x++) {
    for (let y = 0; y < GRID_SIZE; y++) {
      ctx.beginPath()
      ctx.arc(x * cell + cell / 2, y * cell + cell / 2, Math.max(1, cell * 0.06), 0, Math.PI * 2)
      ctx.fill()
    }
  }

  const rounded = (x: number, y: number, w: number, r: number) => {
    ctx.beginPath()
    ctx.roundRect(x, y, w, w, r)
    ctx.fill()
  }

  if (game.food) {
    ctx.fillStyle = '#ff6a45'
    rounded(game.food[0] * cell + cell * 0.18, game.food[1] * cell + cell * 0.18, cell * 0.64, cell * 0.32)
  }

  const n = game.snake.length
  game.snake.forEach(([x, y], i) => {
    const t = n > 1 ? i / (n - 1) : 0
    ctx.fillStyle = i === 0 ? '#d4ff3a' : `rgba(212, 255, 58, ${0.85 - t * 0.55})`
    const pad = i === 0 ? cell * 0.06 : cell * 0.12
    rounded(x * cell + pad, y * cell + pad, cell - pad * 2, i === 0 ? cell * 0.3 : cell * 0.2)
  })
}

export default function RLSnakePage() {
  const backend = useDemoBackend('/api/rlsnake/health')
  const [model, setModel] = useState<ModelLevel>('advanced')
  const [game, setGame] = useState<GameState>(EMPTY_GAME)
  const [playing, setPlaying] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [speed, setSpeed] = useState<Speed>('1×')

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sessionRef = useRef<string | null>(null)
  const sessionModelRef = useRef<ModelLevel | null>(null)
  const playingRef = useRef(false)
  const speedRef = useRef<number>(SPEEDS['1×'])

  useEffect(() => {
    speedRef.current = SPEEDS[speed]
  }, [speed])

  // Redraw on every state change and when the canvas is resized.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    drawBoard(canvas, game)
    const observer = new ResizeObserver(() => drawBoard(canvas, game))
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [game])

  // A stale "backend asleep" error is no longer useful once it's back.
  useEffect(() => {
    if (backend.ready) setError(null)
  }, [backend.ready])

  // Stop the loop when leaving the page.
  useEffect(() => () => { playingRef.current = false }, [])

  const call = useCallback(async (path: string, body: Record<string, unknown>) => {
    const res = await fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      if (data?.waking) backend.markAsleep()
      throw new Error(data?.details || data?.error || 'Request failed')
    }
    return data as Record<string, unknown>
  }, [backend])

  const stop = useCallback(() => {
    playingRef.current = false
    setPlaying(false)
  }, [])

  const loop = useCallback(async () => {
    playingRef.current = true
    setPlaying(true)
    // One request at a time: wait for each step before scheduling the next,
    // so slow responses never pile up.
    while (playingRef.current && sessionRef.current) {
      const started = performance.now()
      try {
        const next = toGame(await call('/api/rlsnake/step', { session_id: sessionRef.current }))
        if (!playingRef.current) break
        setGame(next)
        if (next.gameOver) break
      } catch (e) {
        setError(e instanceof Error ? e.message : 'The game stopped unexpectedly')
        break
      }
      await sleep(Math.max(0, speedRef.current - (performance.now() - started)))
    }
    stop()
  }, [call, stop])

  const newGame = useCallback(async (autoplay: boolean) => {
    stop()
    setError(null)
    setBusy(true)
    try {
      const data = await call('/api/rlsnake/start', {
        model_level: model,
        // Reuse the same server-side slot instead of creating a new session each time.
        ...(sessionRef.current ? { session_id: sessionRef.current } : {}),
      })
      sessionRef.current = typeof data.session_id === 'string' ? data.session_id : sessionRef.current
      sessionModelRef.current = model
      setGame(toGame(data))
      if (autoplay) void loop()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not start a game')
    } finally {
      setBusy(false)
    }
  }, [call, loop, model, stop])

  const play = () => {
    const canResume = sessionRef.current && sessionModelRef.current === model && !game.gameOver && game.snake.length > 0
    if (canResume) void loop()
    else void newGame(true)
  }

  const chooseModel = (id: ModelLevel) => {
    if (id === model) return
    stop()
    setModel(id)
    setGame(EMPTY_GAME)
    setError(null)
  }

  const selected = MODELS.find(m => m.id === model)!
  const status = game.gameOver ? 'Game over' : playing ? 'Playing' : game.snake.length ? 'Paused' : 'Ready'

  let overlay: { title: string; body: string } | null = null
  if (!backend.ready) overlay = { title: 'Warming up', body: 'The agents are loading on the model server. This page will unlock as soon as it responds.' }
  else if (game.gameOver) overlay = { title: `Score ${game.score}`, body: `The ${selected.name.toLowerCase()} agent survived ${game.moves} moves. Press Play to run it again.` }
  else if (!game.snake.length) overlay = { title: 'Ready', body: `Press Play to watch the ${selected.name.toLowerCase()} agent.` }

  return (
    <SiteChrome>
      <ProjectHero project={project} showCover={false}>
        <DemoStatus state={backend.state} elapsed={backend.elapsed} onRetry={backend.retry} />
      </ProjectHero>

      <div className="site-container project-body">
        <section className="demo-panel" aria-labelledby="snake-demo-title">
          <div className="demo-panel-head">
            <h2 id="snake-demo-title">Pick an agent</h2>
            <p>Same network, four points in training.</p>
          </div>

          <div className="model-picker" role="group" aria-label="Agent checkpoint">
            {MODELS.map(m => (
              <button
                key={m.id}
                type="button"
                className="model-option"
                aria-pressed={model === m.id}
                onClick={() => chooseModel(m.id)}
                disabled={busy}
              >
                <small>{m.episodes.toLocaleString()} episodes</small>
                <strong>{m.name}</strong>
                <span>{m.description}</span>
                <span className="model-option-bar" aria-hidden="true"><i style={{ width: `${Math.max(4, (m.episodes / 1000) * 100)}%` }} /></span>
              </button>
            ))}
          </div>

          <div className="snake-stage">
            <div className="snake-canvas-wrap">
              <canvas ref={canvasRef} aria-label={`Snake board. ${status}. Score ${game.score}.`} role="img" />
              {overlay && (
                <div className="snake-overlay">
                  <p><strong>{overlay.title}</strong>{overlay.body}</p>
                </div>
              )}
            </div>

            <div className="snake-side">
              <dl className="snake-stats">
                <div><dt>Score</dt><dd>{game.score}</dd></div>
                <div><dt>Moves</dt><dd>{game.moves}</dd></div>
                <div><dt>Status</dt><dd>{status}</dd></div>
              </dl>
              <div className="snake-controls">
                {playing ? (
                  <button type="button" className="button button-secondary" onClick={stop}>Pause</button>
                ) : (
                  <button type="button" className="button button-primary" onClick={play} disabled={!backend.ready || busy}>
                    {busy ? 'Starting…' : 'Play'}
                  </button>
                )}
                <button type="button" className="button button-secondary" onClick={() => newGame(false)} disabled={!backend.ready || busy}>
                  Reset
                </button>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => setSpeed(s => (s === '1×' ? '2×' : '1×'))}
                  aria-label={`Playback speed ${speed}. Click to change.`}
                >
                  {speed}
                </button>
              </div>
              {error && <p className="demo-error" role="alert">{error}</p>}
            </div>
          </div>
        </section>

        {/* Project Overview */}
        <div className="mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 content-card">
            <h2 className="project-section-h2">Project Overview</h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-400">
              <p className="leading-relaxed">
                This project trains Deep Q-Network (DQN) reinforcement learning agents to play Snake,
                using the same class of algorithm that underpinned DeepMind&apos;s Atari breakthroughs, and hosts
                four training-stage checkpoints so you can watch intelligence emerge in real time. Pick
                an agent above and press Play to watch it.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/40 rounded-lg p-4">
                  <h3 className="font-semibold text-red-700 dark:text-red-400 mb-1">Untrained</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">0 episodes: pure random actions, dies almost immediately.</p>
                </div>
                <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800/40 rounded-lg p-4">
                  <h3 className="font-semibold text-orange-700 dark:text-orange-400 mb-1">Beginner</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">~50 episodes: learns to avoid immediate walls and survive briefly.</p>
                </div>
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800/40 rounded-lg p-4">
                  <h3 className="font-semibold text-yellow-700 dark:text-yellow-400 mb-1">Intermediate</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">~250 episodes: navigates toward food and avoids its own tail.</p>
                </div>
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/40 rounded-lg p-4">
                  <h3 className="font-semibold text-green-700 dark:text-green-400 mb-1">Advanced</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">~1,000 episodes: efficient navigation, high scores, deliberate strategy.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Deep Q-Learning */}
        <div className="mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 content-card">
            <h2 className="project-section-h2">Deep Q-Learning</h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-400">
              <p className="leading-relaxed">
                DQN is a model-free reinforcement learning algorithm that approximates the optimal action-value
                function Q(s, a) with a neural network. The agent receives a reward signal (+10 for food,
                −10 for dying, 0 otherwise) and adjusts its network weights to maximise cumulative reward over
                time; no hand-coded rules, just trial, error, and gradient descent.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mt-4">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">State Space</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    An 11-dimensional boolean vector: danger ahead / left / right, current heading (4 booleans),
                    and food direction relative to the head (4 booleans). Compact enough for a small fully-connected
                    network to process in microseconds.
                  </p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">Neural Network</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Three fully connected layers (11 → 256 → 256 → 4 outputs). The four output Q-values correspond
                    to the four actions; the agent selects the highest-valued action at each step.
                  </p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">Experience Replay</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Transitions (s, a, r, s&prime;) are stored in a fixed-size replay buffer and sampled randomly
                    during training, breaking temporal correlations and stabilising gradient updates.
                  </p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">Target Network</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    A periodically frozen copy of the main network provides stable Q-value targets, preventing
                    the moving-target feedback loops that cause naïve Q-learning to diverge.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 content-card">
            <h2 className="project-section-h2">About This Project</h2>
            
            <div className="space-y-6 text-slate-600 dark:text-slate-400">
              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Technologies Used</h3>
                <ul className="list-disc list-inside space-y-2 leading-relaxed">
                  <li><strong className="text-slate-800 dark:text-slate-200">PyTorch:</strong> Deep learning framework used to define, train, and serialise the DQN neural network</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Python:</strong> Core training loop, game environment, replay buffer, and epsilon-greedy scheduler</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">FastAPI:</strong> Lightweight Python backend exposing session-based REST endpoints (start / step / reset / health) for the frontend to drive the agent one move at a time</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Next.js &amp; React:</strong> Frontend application with real-time game state polling and canvas rendering</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Canvas 2D API:</strong> Browser-side game board rendering, drawing grid lines, snake segments, and food each frame from the API response</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Railway:</strong> Cloud hosting for the Python inference API, with a wake-up endpoint to handle cold-start latency</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Key Features</h3>
                <ul className="list-disc list-inside space-y-2 leading-relaxed">
                  <li>Four training-level checkpoints for direct side-by-side behavioural comparison</li>
                  <li>Session-based API design: each game run is isolated, enabling multiple concurrent viewers</li>
                  <li>Live canvas rendering of the full 20×20 grid at 150 ms per tick</li>
                  <li>Live score and move count, updated with every API step</li>
                  <li>Automatic wake-up with live progress while the Railway host cold-starts</li>
                  <li>One step request in flight at a time, with play, pause, reset and 2× speed</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ProjectPager project={project} />
    </SiteChrome>
  )
}
