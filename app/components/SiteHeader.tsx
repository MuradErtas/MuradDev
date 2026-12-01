'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'
import { links, projects } from '../constants/projects'

const NAV = [
  // Same order as the sections on the homepage.
  { href: '/#work', label: 'Work' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#about', label: 'About' },
  { href: '/#contact', label: 'Contact' },
]

export default function SiteHeader() {
  const pathname = usePathname() || '/'
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const inProjects = pathname === '/projects' || projects.some(p => p.href === pathname)

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const close = () => {
      if (window.innerWidth >= 860) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', close)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', close)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="site-container site-header-inner">
        <Link href="/" className="site-brand" aria-label="Murad Ertaskin, home">
          <span className="site-mark" aria-hidden="true">M</span>
          <span className="site-brand-name">Murad Ertaskin</span>
        </Link>

        <nav className="site-nav" aria-label="Main">
          {NAV.map(item => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.href === '/#work' && inProjects ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
          <a href={links.resume} target="_blank" rel="noopener noreferrer">Résumé</a>
        </nav>

        <div className="site-header-actions">
          <ThemeToggle />
          <Link className="button button-primary button-sm site-header-cta" href="/#contact">Let&apos;s talk</Link>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(v => !v)}
          >
            <span /><span />
          </button>
        </div>
      </div>
    </header>

      <div id="mobile-menu" className="mobile-menu" hidden={!open}>
        <nav className="site-container" aria-label="Mobile">
          {NAV.map((item, i) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              <span className="mobile-menu-index">0{i + 1}</span>{item.label}
            </Link>
          ))}
          <a href={links.resume} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            <span className="mobile-menu-index">05</span>Résumé
          </a>
        </nav>
      </div>
    </>
  )
}
