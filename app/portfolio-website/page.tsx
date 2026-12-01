import type { Metadata } from 'next'
import ProjectHero, { ProjectPager } from '../components/ProjectHero'
import SiteChrome from '../components/SiteChrome'
import { projectCatalog } from '../constants/projects'

const project = projectCatalog.portfolio

export const metadata: Metadata = {
  title: 'Portfolio Website',
  description: project.description,
  alternates: { canonical: project.href },
  openGraph: { images: [project.cover] },
}

export default function PortfolioWebsitePage() {
  return (
    <SiteChrome>
      <ProjectHero project={project} />
      <div className="site-container project-body">
        <div className="case-content">
          <section className="case-panel">
            <h2>Architecture</h2>
            <p>The Next.js App Router renders the homepage and every project page. A single typed project catalogue feeds the homepage, the filterable archive and each page header, so titles, descriptions and cover images never drift apart.</p>
            <p>The hero is a Canvas 2D wave grid that reacts to pointer movement and taps. It pauses off-screen and renders a still frame when reduced motion is enabled.</p>
          </section>
          <section className="case-panel">
            <h2>Talking to Python</h2>
            <p>The language-model and Snake demos call Next.js route handlers, which proxy to FastAPI services on Railway through one shared backend client. Every request has a hard timeout, and the backend URL never reaches the browser.</p>
            <p>Railway services sleep when idle, so each demo page pings its backend on load and shows a &ldquo;waking up&rdquo; state with progress until the model server answers.</p>
          </section>
          <section className="case-panel">
            <h2>Design system</h2>
            <ul className="case-list">
              <li>Graphite and paper neutrals with a blue-to-violet-to-pink accent, in dark and light themes</li>
              <li>Inter Tight for UI, Instrument Serif for emphasis, JetBrains Mono for metadata</li>
              <li>Project covers generated as SVG by a script in the repository, so they stay sharp at any size</li>
            </ul>
          </section>
          <section className="case-panel">
            <h2>Hosting</h2>
            <p>Vercel serves the site and its API routes. The Python inference services and the market simulator run separately on Railway, so visitors can browse the portfolio without loading any of the demo applications.</p>
          </section>
        </div>
      </div>
      <ProjectPager project={project} />
    </SiteChrome>
  )
}
