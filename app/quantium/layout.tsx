import type { Metadata } from 'next'
import { projectCatalog } from '../constants/projects'

const project = projectCatalog.quantium

export const metadata: Metadata = {
  title: project.title,
  description: project.description,
  alternates: { canonical: project.href },
  openGraph: { images: [project.cover] },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
