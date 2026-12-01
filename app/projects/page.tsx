import type { Metadata } from 'next'
import ProjectArchive from '../components/ProjectArchive'
import SiteChrome from '../components/SiteChrome'
import { projects } from '../constants/projects'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Interactive demos and engineering projects by Murad Ertaskin, from language models to a C++ database.',
  alternates: { canonical: '/projects' },
}

export default function ProjectsPage() {
  return (
    <SiteChrome>
      <section className="site-container archive-page" aria-labelledby="archive-title">
        <p className="eyebrow">Index <span className="count">({String(projects.length).padStart(2, '0')})</span></p>
        <h1 id="archive-title" className="display-title">All projects, <em>live where possible.</em></h1>
        <p className="archive-intro">Machine learning demos you can run in the browser, systems work in C++ and Python, and data tools. Source code for everything is on GitHub.</p>
        <ProjectArchive />
      </section>
    </SiteChrome>
  )
}
