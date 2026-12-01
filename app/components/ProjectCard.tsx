import Link from 'next/link'
import type { Project } from '../constants/projects'

const orderDepth = [80, 54, 96, 66, 77, 39, 28, 39, 50, 72, 52, 84, 67, 93, 72, 100]
const marketTrace = [
  67, 66, 71, 65, 68, 62, 49, 52, 44, 48, 53, 36, 38, 28, 30, 39, 35, 19, 24, 16, 24, 13, 16, 9,
]

function ProjectArtwork({ artwork }: { artwork: Project['artwork'] }) {
  if (artwork === 'market') {
    return (
      <div className="project-art art-market" aria-hidden="true">
        <div className="art-window market-window">
          <div className="art-window-header"><span>Market simulation</span><i /> <span>SIMULATED</span></div>
          <div className="market-panels">
            <div className="market-chart">
              <span>Mid-price</span>
              <div className="market-trace">
                {marketTrace.slice(1).map((value, i) => (
                  <i key={i} style={{
                    left: `${i / (marketTrace.length - 1) * 100}%`,
                    top: `${Math.min(marketTrace[i], value)}%`,
                    height: `${Math.max(1, Math.abs(marketTrace[i] - value))}%`,
                    background: marketTrace[i] > value
                      ? 'linear-gradient(to bottom right, transparent 46%, #aadea5 48%, #aadea5 54%, transparent 56%)'
                      : 'linear-gradient(to top right, transparent 46%, #aadea5 48%, #aadea5 54%, transparent 56%)',
                  }} />
                ))}
              </div>
            </div>
            <div className="market-depth">
              <span>Order depth</span>
              <div>{orderDepth.map((depth, i) => <i key={i} style={{ height: `${depth}%` }} />)}</div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (artwork === 'models') {
    return (
      <div className="project-art art-models" aria-hidden="true">
        <div className="art-window model-window">
          <div className="art-window-header"><span>Text generation</span><i /> <span>2 MODELS</span></div>
          <div className="model-prompt">The quality of mercy is</div>
          <div className="model-columns">
            <div><span>Transformer</span><i /><i /><i /><i /></div>
            <div><span>LSTM</span><i /><i /><i /><i /></div>
          </div>
        </div>
      </div>
    )
  }

  if (artwork === 'terminal') {
    return (
      <div className="project-art art-terminal" aria-hidden="true">
        <div className="art-window terminal-window">
          <div className="art-window-header"><span>kvcli</span><i /> <span>TCP</span></div>
          <pre><span>kv&gt;</span> SET project systems{'\n'}OK{'\n'}<span>kv&gt;</span> EXPIRE project 300{'\n'}1{'\n'}<span>kv&gt;</span> GET project{'\n'}&quot;systems&quot;</pre>
        </div>
      </div>
    )
  }

  if (artwork === 'snake') {
    return (
      <div className="project-art art-snake" aria-hidden="true">
        <div className="art-window snake-window">
          <div className="art-window-header"><span>Snake agent</span><i /> <span>DQN</span></div>
          <div className="snake-preview">
            <span className="snake-segment snake-segment-h" />
            <span className="snake-segment snake-segment-v" />
            <span className="snake-food" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`project-art art-${artwork}`} aria-hidden="true">
      <div className="art-window generic-window">
        <div className="art-window-header">
          <span>{artwork === 'analytics' ? 'Data dashboard' : artwork === 'workflow' ? 'Workflow' : 'muradertas.dev'}</span>
        </div>
        <div className="generic-window-content">
          <i /><i /><i /><i /><i /><i />
        </div>
      </div>
    </div>
  )
}

export function StackTags({ stack }: { stack: readonly string[] }) {
  return <ul className="stack-tags" aria-label="Technologies">{stack.map(item => <li key={item}>{item}</li>)}</ul>
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="work-card">
      <ProjectArtwork artwork={project.artwork} />
      <div className="work-card-body">
        <p className="eyebrow">{project.category}</p>
        <h3><Link href={project.href}>{project.title}</Link></h3>
        <p className="work-description">{project.description}</p>
        <StackTags stack={project.stack} />
        <span className="work-action" aria-hidden="true">{project.action}</span>
      </div>
    </article>
  )
}
