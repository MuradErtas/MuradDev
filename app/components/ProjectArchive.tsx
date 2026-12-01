'use client'

import { useState } from 'react'
import { categories, projects, type Category } from '../constants/projects'
import ProjectCard from './ProjectCard'

const ALL = 'All' as const

export default function ProjectArchive() {
  const [category, setCategory] = useState<Category | typeof ALL>(ALL)
  const visible = category === ALL ? projects : projects.filter(project => project.category === category)

  return (
    <>
      <div className="archive-toolbar">
        <div className="archive-filters" role="group" aria-label="Filter projects by category">
          {([ALL, ...categories] as const).map(option => (
            <button key={option} type="button" aria-pressed={option === category} onClick={() => setCategory(option)}>
              {option}
            </button>
          ))}
        </div>
        <p role="status">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</p>
      </div>
      <h2 className="sr-only">Project results</h2>
      <div className="work-grid">
        {visible.map((project, i) => <ProjectCard key={project.href} project={project} priority={i < 3} />)}
      </div>
    </>
  )
}
