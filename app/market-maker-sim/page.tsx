import type { Metadata } from 'next'
import SiteChrome from '../components/SiteChrome'
import ProjectHero, { ProjectPager } from '../components/ProjectHero'
import { projectCatalog } from '../constants/projects'

const project = projectCatalog.marketMaker


export const metadata: Metadata = {
  title: project.title,
  description: project.description,
  alternates: { canonical: project.href },
  openGraph: { images: [project.cover] },
}

export default function MarketMakerSimPage() {
  const liveUrl = 'https://marketmakersim.up.railway.app/'

  return (
    <SiteChrome>
      <ProjectHero project={project} liveUrl={liveUrl} liveLabel="Open full screen" />
      <div className="site-container project-body">
        {/* Interactive Dashboard */}
        <div className="mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-200 dark:border-slate-700 content-card">
            <h2 className="text-2xl font-semibold text-slate-700 dark:text-slate-300 mb-4">Interactive Dashboard</h2>
            <div className="relative w-full" style={{ minHeight: '600px' }}>
              <iframe
                src={liveUrl}
                loading="lazy"
                className="w-full h-full border-0 rounded-lg"
                style={{ minHeight: '600px', height: '100vh', maxHeight: '800px' }}
                title="Market Maker Simulator"
                allow="fullscreen"
              />
            </div>
          </div>
        </div>

        {/* Project Overview */}
        <div className="mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 content-card">
            <h2 className="project-section-h2">Project Overview</h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-400">
              <p className="leading-relaxed">
                This simulator implements the Avellaneda&ndash;Stoikov (2008) optimal market-making framework in
                discrete time, running as a live full-stack application. A FastAPI backend ticks at ~20 Hz,
                advancing a stochastic mid-price, processing Poisson noise-trader arrivals, and streaming
                JSON snapshots over WebSocket to a React dashboard that renders the full picture in real time.
              </p>
              <div className="grid md:grid-cols-4 gap-4 mt-6">
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Limit Order Book</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Price-time priority LOB with matching engine built from scratch in Python.
                  </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">A&ndash;S Agent</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Optimal reservation price and spread computed from γ, σ, k, and remaining horizon T&minus;t.
                  </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Regime Switching</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Two-state Markov volatility process with configurable transition probabilities.
                  </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Live Dashboard</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    WebSocket-streamed Recharts panels: LOB depth, PnL, inventory, Sharpe, drawdown, and fill heatmap.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Model & Mechanics */}
        <div className="mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 content-card">
            <h2 className="project-section-h2">Model &amp; Mechanics</h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-400">
              <p className="leading-relaxed">
                The Avellaneda&ndash;Stoikov model treats market making as a stochastic control problem: the MM
                chooses bid and ask quotes to maximise expected utility of terminal wealth, penalising inventory
                risk. Key quantities:
              </p>
              <ul className="list-disc list-inside space-y-3 leading-relaxed mt-4">
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Reservation price</strong>{', '}shifts the centre of quotes away from the mid when inventory builds,
                  pulling the MM toward flat risk as horizon risk (σ, T&minus;t) grows: <span className="font-mono text-sm bg-slate-100 dark:bg-slate-700 px-1 rounded">r = s &minus; q·γ·σ²·(T&minus;t)</span>
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Optimal spread</strong>{', '}balances inventory risk against fill probability via γ (risk aversion) and k (fill-intensity decay):
                  {" "}<span className="font-mono text-sm bg-slate-100 dark:bg-slate-700 px-1 rounded">δ = γ·σ²·(T&minus;t) + (2/γ)·ln(1 + γ/k)</span>
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Fill intensity</strong>{': '}noise-trader arrivals are Poisson with rate λ = A·e<sup>&minus;kδ</sup>, so spreads wider than 1/k see exponentially fewer fills.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Regime switching</strong>{': '}volatility flips between low (σ_low) and high (σ_high) states via a two-state Markov chain; transition probabilities are hot-swappable from the dashboard.
                </li>
                <li>
                  <strong className="text-slate-800 dark:text-slate-200">Adverse selection</strong>{', '}tracked per fill using mid-price moves over a configurable lookahead window, signed against the MM, displayed in the toxicity monitor.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* About This Project */}
        <div className="mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 content-card">
            <h2 className="project-section-h2">About This Project</h2>
            <div className="space-y-6 text-slate-600 dark:text-slate-400">
              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Overview</h3>
                <p className="leading-relaxed">
                  The simulator stitches together a price-time priority limit order book, an Avellaneda&ndash;Stoikov
                  quoting agent with inventory penalty and hard inventory caps, and a stochastic mid driven by a
                  two-state Markov volatility regime. The stack is built as a learning project and portfolio piece
                  for quant-style roles, demonstrating both the mathematical formulation and full-stack implementation.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Technologies Used</h3>
                <ul className="list-disc list-inside space-y-2 leading-relaxed">
                  <li><strong className="text-slate-800 dark:text-slate-200">Python:</strong> Core simulation engine, covering LOB, matching logic, Poisson flow, A&ndash;S agent, and metrics</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">FastAPI:</strong> Async backend running the simulation loop and exposing REST + WebSocket endpoints</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">WebSockets:</strong> Real-time JSON snapshot streaming to the frontend on every simulation tick</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">React + TypeScript (Vite):</strong> Strongly-typed frontend consuming the WebSocket stream</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Recharts:</strong> Live charting for LOB depth, PnL, inventory, Sharpe, drawdown, spread analytics, and fill heatmap</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Pydantic:</strong> Type-safe parameter validation on the API for hot-swappable γ, k, arrival rates, and regime probabilities</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">pytest:</strong> Test suite covering LOB matching, A&ndash;S formula correctness, and metric calculations</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Docker Compose + Railway:</strong> Local development and cloud deployment</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Key Features</h3>
                <ul className="list-disc list-inside space-y-2 leading-relaxed">
                  <li>Live LOB depth chart with bid/ask/mid/reservation-price overlays updated at ~20 Hz</li>
                  <li>PnL decomposition (mark-to-market vs realised) and inventory trajectory</li>
                  <li>Rolling Sharpe, maximum drawdown, and adverse-selection toxicity monitor</li>
                  <li>Fill heatmap by price offset and side; spread analytics (optimal vs realised)</li>
                  <li>Interactive parameter controls for γ, k, arrival rates, inventory caps, and regime dynamics</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">References</h3>
                <p className="leading-relaxed text-sm">
                  Avellaneda &amp; Stoikov (2008), <em>Quantitative Finance</em>; Gu&eacute;ant, Lehalle &amp; Fernandez-Tapia (2013);
                  Cartea, Jaimungal &amp; Penalva (2015), <em>Algorithmic and High-Frequency Trading</em> (Cambridge). See the repo README for full citations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ProjectPager project={project} />
    </SiteChrome>
  )
}
