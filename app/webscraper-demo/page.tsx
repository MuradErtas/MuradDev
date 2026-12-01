import type { Metadata } from 'next'
import SiteChrome from '../components/SiteChrome'
import ProjectHero, { ProjectPager } from '../components/ProjectHero'
import { projectCatalog } from '../constants/projects'

const WEBSCRAPER_DEMO_DEFAULT = 'https://webscraper-demo.streamlit.app'

function normalizeStreamlitBase(url: string): string {
  return url.trim().replace(/\/+$/, '') || WEBSCRAPER_DEMO_DEFAULT
}

function streamlitEmbedSrc(base: string): string {
  return `${normalizeStreamlitBase(base)}/?embed=true`
}

const project = projectCatalog.scraper


export const metadata: Metadata = {
  title: project.title,
  description: project.description,
  alternates: { canonical: project.href },
  openGraph: { images: [project.cover] },
}

export default function WebScraperDemoPage() {
  const appBase = normalizeStreamlitBase(
    process.env.NEXT_PUBLIC_WEBSCRAPER_DEMO_URL || WEBSCRAPER_DEMO_DEFAULT
  )
  const streamlitOpenUrl = `${appBase}/`
  const streamlitIframeSrc = streamlitEmbedSrc(appBase)

  return (
    <SiteChrome>
      <ProjectHero project={project} liveUrl={streamlitOpenUrl} liveLabel="Open app" />
      <div className="site-container project-body">
        {/* Embedded Streamlit app */}
        <div className="mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-lg border border-slate-200 dark:border-slate-700 content-card">
            <h2 className="text-2xl font-semibold text-slate-700 dark:text-slate-300 mb-4">
              Interactive Dashboard
            </h2>
            <div className="relative w-full" style={{ minHeight: '600px' }}>
              <iframe
                loading="lazy"
                src={streamlitIframeSrc}
                className="w-full h-full border-0 rounded-lg"
                style={{ minHeight: '600px', height: '100vh', maxHeight: '800px' }}
                title="Web scraper Streamlit demo"
                allow="fullscreen"
              />
            </div>
          </div>
        </div>

        {/* Project Overview */}
        <div className="mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 content-card">
            <h2 className="project-section-h2">Project Overview</h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-400">
              <p className="leading-relaxed">
                This project demonstrates end-to-end web scraping, from bypassing Cloudflare protection through to
                a deployed interactive dashboard. The scraper targets the University of Melbourne&apos;s CIS people
                page, extracting names, titles, categories, and profile URLs for all faculty and staff. The results
                are cleaned, structured, and served through a Streamlit app that lets you filter, search, and
                download the data.
              </p>
              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Web Scraping</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Selenium + BeautifulSoup extract names, titles, categories, and profile URLs from a Cloudflare-protected page.
                  </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Data Processing</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Pandas cleans and structures the scraped data, separating honorifics, detecting categories, and exporting to JSON and CSV.
                  </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Interactive Dashboard</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    A Streamlit app with category/honorific filters, search, statistics, clickable profile links, and CSV download.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scraping Pipeline */}
        <div className="mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 content-card">
            <h2 className="project-section-h2">Scraping Pipeline</h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-400">
              <p className="leading-relaxed">
                The pipeline handles the full journey from a Cloudflare-protected page to a downloadable CSV,
                with each stage feeding cleanly into the next.
              </p>
              <div className="space-y-3 mt-4">
                {([
                  ['1','bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400','Navigate & Bypass Cloudflare','Selenium launches headless Chrome and waits for Cloudflare\'s JS challenge to resolve before any DOM interaction.'],
                  ['2','bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400','Parse HTML','BeautifulSoup walks the rendered DOM, extracting person cards (name, title, category tag, and profile link) for every entry on the page.'],
                  ['3','bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400','Clean & Structure','Honorifics (Prof, Dr, A/Prof) are separated from names, categories are inferred from section headers, and all entries are normalised into a flat list of records.'],
                  ['4','bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400','Export','The cleaned dataset is written to both JSON (for full fidelity) and CSV (for downstream analysis), ready for the Streamlit app.'],
                  ['5','bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400','Visualise','The Streamlit dashboard loads the CSV and exposes filters, search, statistics, sortable tables with clickable profile links, and a one-click CSV download.'],
                ] as [string,string,string,string][]).map(([step, cls, title, desc]) => (
                  <div key={step} className="flex items-start gap-3">
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full ${cls} flex items-center justify-center font-semibold text-sm`}>
                      {step}
                    </div>
                    <div className="flex-1">
                      <p className="text-slate-700 dark:text-slate-300 font-medium">{title}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* About This Project */}
        <div className="mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 content-card">
            <h2 className="project-section-h2">About This Project</h2>
            <div className="space-y-6 text-slate-600 dark:text-slate-400">
              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Overview</h3>
                <p className="leading-relaxed">
                  This project showcases end-to-end web scraping capabilities, from data extraction to visualization.
                  The scraper targets the University of Melbourne&apos;s CIS people page, extracting structured information
                  about faculty and staff members. The project handles modern web protection (Cloudflare), processes
                  and cleans the data, and provides multiple output formats. An interactive Streamlit application allows
                  users to explore, filter, and visualize the scraped data with search functionality and downloadable results.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Technologies Used</h3>
                <ul className="list-disc list-inside space-y-2 leading-relaxed">
                  <li><strong className="text-slate-800 dark:text-slate-200">Selenium:</strong> Browser automation for handling JavaScript-rendered content and bypassing Cloudflare protection</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">BeautifulSoup:</strong> HTML parsing library for extracting structured data from the rendered page</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Python:</strong> Core language for scraping logic, data processing, and application code</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Streamlit:</strong> Framework for the interactive data visualization and exploration interface</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Pandas:</strong> Data manipulation library for processing, cleaning, and exporting the scraped data</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">ChromeDriver:</strong> Automated headless Chrome for navigating protected websites</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Key Features</h3>
                <ul className="list-disc list-inside space-y-2 leading-relaxed">
                  <li>Automated Cloudflare bypass using Selenium with headless Chrome</li>
                  <li>Intelligent parsing; separates honorifics (Prof, Dr, A/Prof) from names automatically</li>
                  <li>Category detection from page structure and section headers</li>
                  <li>Dual export: JSON for full fidelity, CSV for downstream analysis</li>
                  <li>Interactive Streamlit dashboard with category/honorific filters and full-text search</li>
                  <li>Clickable profile links and one-click filtered CSV download</li>
                  <li>Statistics panel showing counts by category and honorific distribution</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ProjectPager project={project} />
    </SiteChrome>
  )
}
