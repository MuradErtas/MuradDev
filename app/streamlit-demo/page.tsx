import type { Metadata } from 'next'
import SiteChrome from '../components/SiteChrome'
import ProjectHero, { ProjectPager } from '../components/ProjectHero'
import { projectCatalog } from '../constants/projects'

const STREAMLIT_DEMO_DEFAULT = 'https://muradertas-demo.streamlit.app'

function normalizeStreamlitBase(url: string): string {
  return url.trim().replace(/\/+$/, '') || STREAMLIT_DEMO_DEFAULT
}

function streamlitEmbedSrc(base: string): string {
  return `${normalizeStreamlitBase(base)}/?embed=true`
}

const project = projectCatalog.streamlit


export const metadata: Metadata = {
  title: project.title,
  description: project.description,
  alternates: { canonical: project.href },
  openGraph: { images: [project.cover] },
}

export default function StreamlitDemoPage() {
  const streamlitBase = normalizeStreamlitBase(
    process.env.NEXT_PUBLIC_STREAMLIT_DEMO_URL || STREAMLIT_DEMO_DEFAULT
  )
  const streamlitOpenUrl = `${streamlitBase}/`
  const streamlitIframeSrc = streamlitEmbedSrc(streamlitBase)

  return (
    <SiteChrome>
      <ProjectHero project={project} liveUrl={streamlitOpenUrl} liveLabel="Open app" />
      <div className="site-container project-body">
        {/* Embedded app */}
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
                title="Streamlit demo app"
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
                This project demonstrates how quickly a fully interactive data application can be built and deployed
                using Streamlit, Python&apos;s rapid-prototyping framework for data science. The entire interface is
                defined in Python: widgets, charts, layouts, and reactive callbacks are declared in a single script
                that Streamlit re-runs on every user interaction, with no HTML, CSS, or JavaScript required.
              </p>
              <div className="grid md:grid-cols-3 gap-4 mt-6">
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Interactive Widgets</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Sliders, dropdowns, and buttons that reactively update all charts and outputs with zero frontend code.
                  </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Data Visualisation</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Plotly charts with zoom, pan, and hover tooltips embedded directly in the Python app.
                  </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Cloud Deployed</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Hosted on Streamlit Community Cloud; zero infrastructure, instant public URL.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* App Features */}
        <div className="mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 content-card">
            <h2 className="project-section-h2">App Features</h2>
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border-l-4 border-blue-500 pl-4">
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">Reactive UI</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Every widget interaction triggers a full script re-run, instantly refreshing all charts and
                    computed outputs. Streamlit manages state and diffing automatically.
                  </p>
                </div>
                <div className="border-l-4 border-purple-500 pl-4">
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">Plotly Integration</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Interactive Plotly charts with zoom, pan, selection, and hover tooltips, rendered in the
                    browser with no additional frontend dependencies.
                  </p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">Data Controls</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Sidebar widgets (sliders, multiselects, radio buttons) that filter and transform the
                    underlying dataset in real time, demonstrating Streamlit&apos;s rapid prototyping strengths.
                  </p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">Cloud Deployment</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    Deployed to Streamlit Community Cloud directly from GitHub; changes pushed to main
                    are live within seconds, with no server management required.
                  </p>
                </div>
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
                  This project demonstrates how quickly a fully interactive data application can be built and
                  deployed using Streamlit. Rather than writing HTML, CSS, or JavaScript, the entire interface is
                  defined in Python: widgets, charts, layouts, and reactive callbacks are all declared in a single
                  script that Streamlit re-runs on every user interaction. The app is deployed to Streamlit
                  Community Cloud and embedded here so you can interact with it live.
                </p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Technologies Used</h3>
                <ul className="list-disc list-inside space-y-2 leading-relaxed">
                  <li><strong className="text-slate-800 dark:text-slate-200">Streamlit:</strong> Python framework that turns a plain script into a shareable web app; it handles routing, state, widgets, and layout automatically</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Python:</strong> Core language for all application logic, data processing, and visualisation</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Plotly:</strong> Interactive charting library for dynamic, zoom/pan-enabled visualisations</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Pandas:</strong> Data manipulation and analysis for transforming and aggregating datasets</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Streamlit Community Cloud:</strong> Free hosting platform; zero infrastructure, instant deployment from GitHub</li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Key Features</h3>
                <ul className="list-disc list-inside space-y-2 leading-relaxed">
                  <li>Fully interactive dashboard built entirely in Python with no frontend code</li>
                  <li>Live embedded view; interact with the app directly on this page</li>
                  <li>Reactive UI: every widget interaction re-runs the script and instantly updates all outputs</li>
                  <li>Interactive Plotly charts supporting zoom, pan, hover tooltips, and selection</li>
                  <li>Deployed to Streamlit Cloud for zero-config public access</li>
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
