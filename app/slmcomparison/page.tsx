'use client'

import { Fragment, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import DemoStatus from '../components/DemoStatus'
import ProjectHero, { ProjectPager } from '../components/ProjectHero'
import SiteChrome from '../components/SiteChrome'
import { projectCatalog } from '../constants/projects'
import { useDemoBackend } from '../hooks/useDemoBackend'

const project = projectCatalog.modelComparison

type Turn = {
  id: number
  prompt: string
  transformer?: string
  rnn?: string
  error?: string
}

const SUGGESTIONS = ['To be, or not to be', 'Now is the winter of our discontent', 'O Romeo, Romeo', 'Friends, Romans, countrymen']
const MAX_PROMPT = 500

function ChatColumn({ label, kind, swatch, turns, pending }: {
  label: string
  kind: 'transformer' | 'rnn'
  swatch: string
  turns: Turn[]
  pending: boolean
}) {
  const scrollRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [turns, pending])

  return (
    <section className="chat-panel" style={{ ['--swatch' as string]: swatch }} aria-label={`${label} output`}>
      <div className="chat-panel-head">
        <h3>{label}</h3>
        <span>{kind === 'transformer' ? 'Attention' : 'Recurrent'}</span>
      </div>
      <div ref={scrollRef} className="chat-scroll" aria-live="polite">
        {turns.length === 0 && !pending && <p className="chat-empty">Send a prompt to see how the {label} continues it.</p>}
        {turns.map(turn => (
          <Fragment key={turn.id}>
            <p className="chat-bubble from-user">{turn.prompt}</p>
            {turn.error ? (
              <p className="chat-bubble from-model is-error">{turn.error}</p>
            ) : turn[kind] !== undefined ? (
              <p className="chat-bubble from-model">{turn[kind] || '(no output)'}</p>
            ) : null}
          </Fragment>
        ))}
        {pending && <span className="chat-bubble from-model typing" aria-label="Generating"><i /><i /><i /></span>}
      </div>
    </section>
  )
}

export default function SLMComparisonPage() {
  const backend = useDemoBackend('/api/slm/health')
  const [turns, setTurns] = useState<Turn[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const nextId = useRef(1)

  // Auto-grow the prompt box up to its max height.
  useEffect(() => {
    const el = inputRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight + 2, 128)}px`
  }, [input])

  const send = async (text = input) => {
    const prompt = text.trim()
    if (!prompt || loading || !backend.ready) return
    const id = nextId.current++
    setTurns(prev => [...prev, { id, prompt }])
    setInput('')
    setLoading(true)
    try {
      const res = await fetch('/api/slm/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        if (data?.waking) backend.markAsleep()
        throw new Error(data?.details || data?.error || 'Generation failed')
      }
      setTurns(prev => prev.map(t => (t.id === id ? { ...t, transformer: String(data.transformer ?? ''), rnn: String(data.rnn ?? '') } : t)))
    } catch (e) {
      const message = e instanceof Error ? e.message : 'Generation failed'
      setTurns(prev => prev.map(t => (t.id === id ? { ...t, error: message } : t)))
    } finally {
      setLoading(false)
    }
  }

  const onKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault()
      void send()
    }
  }

  return (
    <SiteChrome>
      <ProjectHero project={project} showCover={false}>
        <DemoStatus state={backend.state} elapsed={backend.elapsed} onRetry={backend.retry} />
      </ProjectHero>

      <div className="site-container project-body">
        <section className="demo-panel" aria-labelledby="slm-demo-title">
          <div className="demo-panel-head">
            <h2 id="slm-demo-title">One prompt, two architectures</h2>
            <p>Both models trained on Shakespeare with identical settings.</p>
          </div>

          <div className="chat-columns">
            <ChatColumn label="Transformer" kind="transformer" swatch="#8b5cf6" turns={turns} pending={loading} />
            <ChatColumn label="LSTM" kind="rnn" swatch="#3b82f6" turns={turns} pending={loading} />
          </div>

          <form className="chat-composer" onSubmit={e => { e.preventDefault(); void send() }}>
            <label htmlFor="slm-prompt" className="sr-only">Prompt</label>
            <textarea
              id="slm-prompt"
              ref={inputRef}
              rows={1}
              value={input}
              maxLength={MAX_PROMPT}
              onChange={e => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              placeholder={backend.ready ? 'Start a line of Shakespeare… (Enter to send)' : 'Waiting for the model server…'}
            />
            <button type="submit" className="button button-primary" disabled={!input.trim() || loading || !backend.ready}>
              {loading ? 'Generating…' : 'Send'}
            </button>
            <button type="button" className="button button-secondary" onClick={() => setTurns([])} disabled={turns.length === 0 || loading}>
              Clear
            </button>
          </form>
          <div className="chat-suggestions" aria-label="Example prompts">
            {SUGGESTIONS.map(s => (
              <button key={s} type="button" onClick={() => send(s)} disabled={loading || !backend.ready}>{s}</button>
            ))}
          </div>
        </section>

        {/* Project Overview */}
        <div className="mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 content-card">
            <h2 className="project-section-h2">Project Overview</h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-400">
              <p className="leading-relaxed">
                This project builds a Transformer and an LSTM language model completely from scratch in PyTorch,
                trains both on Shakespeare&apos;s complete works with identical hyperparameters, and puts them
                side-by-side so you can send a prompt and watch the two architectures diverge. Type a prompt
                in the box above and press Send.
              </p>
              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/40 rounded-lg p-4">
                  <h3 className="font-semibold text-green-700 dark:text-green-400 mb-2">Transformer</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Causal (GPT-style) decoder with multi-head self-attention; it attends to all prior tokens in one parallel pass.
                  </p>
                </div>
                <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800/40 rounded-lg p-4">
                  <h3 className="font-semibold text-orange-700 dark:text-orange-400 mb-2">RNN / LSTM</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Stacked LSTM cells that compress sequence history into a hidden state, updated token-by-token.
                  </p>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800/40 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">Custom BPE Tokeniser</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Built from scratch on the Shakespeare corpus, with no external tokenisation library, vocabulary tuned to Early Modern English.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Architecture Comparison */}
        <div className="mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 content-card">
            <h2 className="project-section-h2">Architecture Comparison</h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-400">
              <p className="leading-relaxed">
                Both models are trained with identical hyperparameters (same learning rate, batch size, context length,
                embedding dimension, and number of layers) on the same data split. The only variable is the architecture,
                making the comparison as controlled as a laboratory experiment.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mt-4">
                <div className="bg-green-50/60 dark:bg-green-900/15 border border-green-200 dark:border-green-800/30 rounded-xl p-5">
                  <h3 className="text-lg font-semibold text-green-700 dark:text-green-400 mb-3">Transformer Decoder</h3>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    <li className="flex gap-2"><span className="text-green-500 mt-0.5">▸</span><span><strong className="text-slate-800 dark:text-slate-200">Multi-head self-attention</strong>: each token attends to every prior token simultaneously: long-range dependencies are free.</span></li>
                    <li className="flex gap-2"><span className="text-green-500 mt-0.5">▸</span><span><strong className="text-slate-800 dark:text-slate-200">Causal masking</strong>: future positions are masked so the model can only condition on the past during training.</span></li>
                    <li className="flex gap-2"><span className="text-green-500 mt-0.5">▸</span><span><strong className="text-slate-800 dark:text-slate-200">Parallelisable</strong>: the entire sequence is processed in one forward pass, making training fast on GPU.</span></li>
                    <li className="flex gap-2"><span className="text-green-500 mt-0.5">▸</span><span><strong className="text-slate-800 dark:text-slate-200">Tends to be more coherent</strong> at longer range, can reproduce Shakespearean structure more faithfully.</span></li>
                  </ul>
                </div>
                <div className="bg-orange-50/60 dark:bg-orange-900/15 border border-orange-200 dark:border-orange-800/30 rounded-xl p-5">
                  <h3 className="text-lg font-semibold text-orange-700 dark:text-orange-400 mb-3">RNN / LSTM</h3>
                  <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    <li className="flex gap-2"><span className="text-orange-500 mt-0.5">▸</span><span><strong className="text-slate-800 dark:text-slate-200">Recurrent hidden state</strong>: history is compressed into a fixed-size vector updated one token at a time.</span></li>
                    <li className="flex gap-2"><span className="text-orange-500 mt-0.5">▸</span><span><strong className="text-slate-800 dark:text-slate-200">LSTM gating</strong>: input, forget, and output gates mitigate the vanishing gradient problem of plain RNNs.</span></li>
                    <li className="flex gap-2"><span className="text-orange-500 mt-0.5">▸</span><span><strong className="text-slate-800 dark:text-slate-200">Sequential</strong>: tokens must be processed in order; training is slower and GPU utilisation is lower.</span></li>
                    <li className="flex gap-2"><span className="text-orange-500 mt-0.5">▸</span><span><strong className="text-slate-800 dark:text-slate-200">Often more repetitive</strong> at longer range, style differences become apparent after a few tokens.</span></li>
                  </ul>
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
                  <li><strong className="text-slate-800 dark:text-slate-200">PyTorch:</strong> Deep learning framework for implementing, training, and checkpointing both architectures from scratch</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Transformer architecture:</strong> Attention-based decoder with multi-head self-attention and feed-forward sublayers</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">RNN / LSTM:</strong> Recurrent network with Long Short-Term Memory cells for sequential language modelling</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Custom BPE tokeniser:</strong> Byte-pair encoding built from scratch on the training corpus, with no external tokenisation library</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">FastAPI:</strong> Python backend serving both models via a single inference endpoint, with a lightweight health check for cold-start detection</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Next.js &amp; React:</strong> Frontend framework powering the dual-panel chat interface and side-by-side comparison interface</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Docker &amp; Railway:</strong> Containerised deployment with Docker Compose locally and Railway for production hosting</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Key Features</h3>
                <ul className="list-disc list-inside space-y-2 leading-relaxed">
                  <li>Side-by-side panels (violet for Transformer, blue for LSTM); every prompt gets both responses at once</li>
                  <li>Both models trained on identical data with identical hyperparameters for a genuinely controlled comparison</li>
                  <li>Custom tokeniser built from the corpus, with no pre-trained vocabulary</li>
                  <li>Automatic wake-up with live progress while the Railway host cold-starts</li>
                  <li>Auto-resizing textarea with Shift+Enter multi-line support</li>
                  <li>Independent scroll tracking per model panel so outputs can be read at different paces</li>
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
