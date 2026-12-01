import Image from 'next/image'
import Link from 'next/link'
import type { ReactNode } from 'react'
import { projectIndex, projects, type Project } from '../constants/projects'
import { ArrowLeft, ArrowUpRight, GitHubIcon } from './Icons'
import { StackTags } from './ProjectCard'

type ProjectHeroProps = {
  project: Project
  /** Override the live URL (e.g. from an env var). */
  liveUrl?: string
  liveLabel?: string
  /** Extra content under the buttons (e.g. live demo status). */
  children?: ReactNode
  showCover?: boolean
}

export default function ProjectHero({ project, liveUrl, liveLabel = 'Open live app', children, showCover = true }: ProjectHeroProps) {
  const live = liveUrl ?? project.live
  return (
    <header className="project-hero">
      <div className="site-container">
        <Link href="/projects" className="back-link"><ArrowLeft />All projects</Link>
        <div className={`project-hero-grid${showCover ? '' : ' no-cover'}`}>
          <div className="project-hero-copy">
            <p className="eyebrow">
              <span className="work-index">{projectIndex(project)}</span>
              <span aria-hidden="true">/</span>
              {project.category}
            </p>
            <h1 className="display-title project-title">{project.title}</h1>
            <p className="project-intro">{project.description}</p>
            <StackTags stack={project.stack} />
            <div className="button-row">
              {live && (
                <a className="button button-primary" href={live} target="_blank" rel="noopener noreferrer">
                  {liveLabel}<ArrowUpRight />
                </a>
              )}
              {project.github && (
                <a className={`button ${live ? 'button-secondary' : 'button-primary'}`} href={project.github} target="_blank" rel="noopener noreferrer">
                  <GitHubIcon />Source on GitHub
                </a>
              )}
            </div>
            {children}
          </div>
          {showCover && (
            <div className="project-hero-cover">
              <Image src={project.cover} alt={project.coverAlt} width={1600} height={1000} priority unoptimized sizes="(min-width: 1024px) 45vw, 100vw" />
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

/** "Next project" link shown at the end of every project page. */
export function ProjectPager({ project }: { project: Project }) {
  const i = projects.indexOf(project)
  const next = projects[(i + 1) % projects.length]
  return (
    <nav className="site-container project-pager" aria-label="More projects">
      <p className="eyebrow">Next project</p>
      <Link href={next.href} className="project-pager-link">
        <span>{next.title}</span>
        <ArrowUpRight />
      </Link>
    </nav>
  )
}
