import type { Metadata } from 'next'
import Link from 'next/link'
import { StackTags } from '../components/ProjectCard'
import SiteChrome from '../components/SiteChrome'
import { projectCatalog } from '../constants/projects'

const project = projectCatalog.keyValueStore
const repository = 'https://github.com/MuradErtas/Key-Value-database'

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
  alternates: { canonical: project.href },
}

export default function KeyValueStorePage() {
  return (
    <SiteChrome>
      <section className="site-container case-page" aria-labelledby="case-title">
        <Link href="/projects" className="text-link">All projects</Link>
        <p className="eyebrow">{project.category}</p>
        <h1 id="case-title" className="display-title">{project.title}<span>.</span></h1>
        <p className="case-intro">{project.description}</p>
        <StackTags stack={project.stack} />
        <div className="button-row">
          <a className="button button-primary" href={repository}>View source on GitHub</a>
        </div>
        <div className="case-content">
          <section className="case-panel">
            <h2>Inside the server</h2>
            <p>A TCP accept loop hands connections to a worker pool. The store uses a shared mutex so reads can run in parallel, and an expiry sweeper removes stale keys in the background.</p>
            <p>The server logs mutations before acknowledging them. On restart it replays complete, CRC-checked records and truncates a partial tail so new writes can continue.</p>
            <p>The test suite covers command parsing, expiration, TCP sessions and recovery after the server is killed. A benchmark client reports throughput and latency under a mixed read/write workload.</p>
          </section>
          <section className="case-panel">
            <h2>Try the protocol</h2>
            <p>After starting the server, connect with <code>kvcli</code> and run commands from the interactive prompt.</p>
            <pre className="case-terminal">{'kv> SET project systems\nOK\nkv> EXPIRE project 300\n1\nkv> GET project\n"systems"'}</pre>
          </section>
        </div>
      </section>
    </SiteChrome>
  )
}
