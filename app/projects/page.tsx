import type { Metadata } from 'next'
import ProjectArchive from '../components/ProjectArchive'
import SiteChrome from '../components/SiteChrome'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Interactive demos and engineering projects by Murad Ertaskin, from language models to a C++ database.',
  alternates: { canonical: '/projects' },
}

export default function ProjectsPage() {
  return (
    <SiteChrome activePage="projects">
      <section className="site-container archive-page" aria-labelledby="archive-title">
        <h1 id="archive-title" className="display-title">Projects<span>.</span></h1>
        <p className="archive-intro">Explore my work in software engineering, machine learning and data, with demos and source code where available.</p>
        <ProjectArchive />
      </section>
    </SiteChrome>
  )
}
