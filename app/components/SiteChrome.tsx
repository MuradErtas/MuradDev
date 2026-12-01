import Link from 'next/link'
import type { ReactNode } from 'react'
import SiteHeader from './SiteHeader'
import { ArrowUpRight } from './Icons'
import { links } from '../constants/projects'

type SiteChromeProps = {
  children: ReactNode
  footerExtra?: ReactNode
}

export default function SiteChrome({ children, footerExtra }: SiteChromeProps) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>{children}</main>
      <footer className="site-footer">
        <div className="site-container">
          <div className="footer-cta">
            <p className="eyebrow">Say hello</p>
            <a href={`mailto:${links.email}`} className="footer-mail">
              <span>{links.email}</span>
              <ArrowUpRight className="icon footer-mail-icon" />
            </a>
          </div>
          <div className="site-footer-inner">
            <p>© {new Date().getFullYear()} Murad Ertaskin · Adelaide, Australia</p>
            <nav aria-label="Footer">
              <Link href="/projects">Projects</Link>
              <a href={links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={links.resume} target="_blank" rel="noopener noreferrer">Résumé</a>
            </nav>
          </div>
          {footerExtra && <div className="site-footer-extra">{footerExtra}</div>}
        </div>
      </footer>
    </div>
  )
}
