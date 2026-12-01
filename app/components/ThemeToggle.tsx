'use client'

import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null)

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))
  }, [])

  const toggle = () => {
    const isDark = document.documentElement.classList.toggle('dark')
    setDark(isDark)
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light') } catch { /* storage unavailable */ }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark === false ? 'Switch to dark theme' : 'Switch to light theme'}
      className="theme-toggle"
    >
      <svg viewBox="0 0 24 24" className="icon" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 4a8 8 0 0 1 0 16Z" fill="currentColor" stroke="none" />
      </svg>
    </button>
  )
}
