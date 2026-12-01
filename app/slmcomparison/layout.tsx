import type { Metadata } from 'next'
import { projectCatalog } from '../constants/projects'

const project = projectCatalog.modelComparison

export const metadata: Metadata = {
  title: 'Transformer vs. LSTM Language Models',
  description: project.description,
  alternates: { canonical: project.href },
  openGraph: { images: [project.cover] },
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
