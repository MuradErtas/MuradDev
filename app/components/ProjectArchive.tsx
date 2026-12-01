'use client'

import { useState } from 'react'
import { categories, projects, type Category } from '../constants/projects'
import ProjectCard from './ProjectCard'

export default function ProjectArchive() {
  const [category, setCategory] = useState<Category | 'All projects'>('All projects')
  const visible = category === 'All projects' ? projects : projects.filter(project => project.category === category)

  return (
    <>
      <div className="archive-toolbar">
        <div className="archive-filters" role="group" aria-label="Filter projects">
          {(['All projects', ...categories] as const).map(option => (
            <button key={option} type="button" aria-pressed={option === category} onClick={() => setCategory(option)}>
              {option}
            </button>
          ))}
        </div>
        <p role="status">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</p>
      </div>
      <h2 className="sr-only">Project results</h2>
      <div className="project-grid archive-grid">
        {visible.map(project => <ProjectCard key={project.href} project={project} />)}
      </div>
    </>
  )
}
