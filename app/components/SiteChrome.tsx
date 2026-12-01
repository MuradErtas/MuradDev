import Link from 'next/link'
import type { ReactNode } from 'react'
import ThemeToggle from './ThemeToggle'
import { links } from '../constants/projects'

type SiteChromeProps = {
  children: ReactNode
  activePage?: 'projects'
  footerExtra?: ReactNode
}

export default function SiteChrome({ children, activePage, footerExtra }: SiteChromeProps) {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="site-container site-header-inner">
          <Link href="/" className="site-brand" aria-label="Murad Ertaskin, homepage">
            <span className="site-mark" aria-hidden="true">M<span>.</span></span>
            <span className="site-brand-name">MuradDev</span>
          </Link>
          <div className="site-header-actions">
            <nav className="site-nav" aria-label="Main navigation">
              <Link href="/projects" aria-current={activePage === 'projects' ? 'page' : undefined}>Projects</Link>
              <Link href="/#about">About</Link>
              <Link href="/#skills" className="site-nav-wide">Skills</Link>
              <Link href="/#contact">Contact</Link>
            </nav>
            <ThemeToggle />
            <a className="site-header-resume" href={links.resume}>Résumé</a>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>{children}</main>

      <footer className="site-footer">
        <div className="site-container site-footer-inner">
          <p>© {new Date().getFullYear()} Murad Ertaskin</p>
          <nav aria-label="External profiles">
            <a href={links.github}>GitHub</a>
            <a href={links.linkedin}>LinkedIn</a>
            <a href={links.resume}>Résumé</a>
          </nav>
        </div>
        {footerExtra && <div className="site-container site-footer-extra">{footerExtra}</div>}
      </footer>
    </div>
  )
}
