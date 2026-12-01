import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

const title = 'Murad Ertaskin | Software Developer'
const description = 'Murad Ertaskin, a software developer in Adelaide. Explore projects in machine learning, systems programming, simulation and data automation.'
const siteUrl = 'https://muradertas.dev'

export const metadata: Metadata = {
  title: { default: title, template: '%s | Murad Ertaskin' },
  description,
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: 'website',
    siteName: 'Murad Ertaskin',
    title,
    description,
    images: [{ url: '/portfolio-share.jpg', width: 1200, height: 630, alt: title }],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/portfolio-share.jpg'] },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var theme=localStorage.getItem('theme');if(theme==='dark'||(!theme&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}})();`,
          }}
        />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
