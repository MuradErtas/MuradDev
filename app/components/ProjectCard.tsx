import Image from 'next/image'
import Link from 'next/link'
import { projectIndex, type Project } from '../constants/projects'
import { ArrowUpRight } from './Icons'

export function StackTags({ stack }: { stack: readonly string[] }) {
  return <ul className="stack-tags" aria-label="Technologies">{stack.map(item => <li key={item}>{item}</li>)}</ul>
}

type ProjectCardProps = {
  project: Project
  size?: 'large' | 'default'
  priority?: boolean
}

export default function ProjectCard({ project, size = 'default', priority = false }: ProjectCardProps) {
  return (
    <article className={`work-card work-card-${size}`}>
      <div className="work-cover">
        <Image
          src={project.cover}
          alt={project.coverAlt}
          width={1600}
          height={1000}
          sizes={size === 'large' ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw'}
          priority={priority}
          unoptimized
        />
        {project.badge && <span className="work-badge" data-kind={project.badge}>{project.badge}</span>}
      </div>
      <div className="work-card-body">
        <div className="work-meta">
          <span className="work-index">{projectIndex(project)}</span>
          <span>{project.category}</span>
        </div>
        <h3>
          <Link href={project.href} className="work-link">{project.title}</Link>
          <ArrowUpRight className="icon work-arrow" />
        </h3>
        <p className="work-description">{project.description}</p>
        <StackTags stack={project.stack} />
      </div>
    </article>
  )
}
