import type { Metadata } from 'next'
import Link from 'next/link'
import { StackTags } from '../components/ProjectCard'
import SiteChrome from '../components/SiteChrome'
import { projectCatalog } from '../constants/projects'

const project = projectCatalog.portfolio

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
  alternates: { canonical: project.href },
}

export default function PortfolioWebsitePage() {
  return (
    <SiteChrome>
      <section className="site-container case-page" aria-labelledby="case-title">
        <Link href="/projects" className="text-link">All projects</Link>
        <p className="eyebrow">{project.category}</p>
        <h1 id="case-title" className="display-title">{project.title}<span>.</span></h1>
        <p className="case-intro">{project.description}</p>
        <StackTags stack={project.stack} />
        <div className="button-row">
          <a className="button button-primary" href="https://github.com/MuradErtas/MuradDev">View source on GitHub</a>
        </div>
        <div className="case-content">
          <section className="case-panel">
            <h2>Portfolio architecture</h2>
            <p>The Next.js App Router renders the homepage and project pages. The project archive filters a shared catalogue, so project descriptions and destinations stay in sync from one page to the next.</p>
            <p>The homepage uses a Canvas 2D wave grid that reacts to pointer movement and taps. It pauses off-screen and displays a still frame when reduced motion is enabled.</p>
          </section>
          <section className="case-panel">
            <h2>Hosting the demos</h2>
            <p>Vercel hosts the portfolio. The language-model and Snake demos use Next.js endpoints to communicate with Python services, and the market simulator runs separately on Railway.</p>
            <p>Keeping each demo in its own route lets visitors browse the portfolio without loading any of the demo applications.</p>
          </section>
        </div>
      </section>
    </SiteChrome>
  )
}
