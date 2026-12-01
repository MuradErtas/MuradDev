import type { Metadata } from 'next'
import ProjectHero, { ProjectPager } from '../components/ProjectHero'
import SiteChrome from '../components/SiteChrome'
import { projectCatalog } from '../constants/projects'

const project = projectCatalog.keyValueStore

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
  alternates: { canonical: project.href },
  openGraph: { images: [project.cover] },
}

export default function KeyValueStorePage() {
  return (
    <SiteChrome>
      <ProjectHero project={project} />
      <div className="site-container project-body">
        <div className="case-content">
          <section className="case-panel">
            <h2>Inside the server</h2>
            <p>A TCP accept loop hands connections to a worker pool. The store uses a shared mutex so reads can run in parallel, and an expiry sweeper removes stale keys in the background.</p>
            <p>The server logs mutations before acknowledging them. On restart it replays complete, CRC-checked records and truncates a partial tail so new writes can continue.</p>
          </section>
          <section className="case-panel">
            <h2>Try the protocol</h2>
            <p>After starting the server, connect with <code>kvcli</code> and run commands from the interactive prompt.</p>
            <pre className="case-terminal">{'kv> SET project systems\nOK\nkv> EXPIRE project 300\n1\nkv> GET project\n"systems"'}</pre>
          </section>
          <section className="case-panel">
            <h2>Durability</h2>
            <ul className="case-list">
              <li>Append-only write-ahead log, flushed before each acknowledgement</li>
              <li>CRC per record, so torn writes are detected on replay</li>
              <li>Partial tail truncated on boot instead of refusing to start</li>
            </ul>
          </section>
          <section className="case-panel">
            <h2>Testing &amp; benchmarks</h2>
            <p>The test suite covers command parsing, expiration, TCP sessions and recovery after the server is killed. A benchmark client reports throughput and latency under a mixed read/write workload.</p>
          </section>
        </div>
      </div>
      <ProjectPager project={project} />
    </SiteChrome>
  )
}
