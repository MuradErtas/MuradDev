import type { Metadata } from 'next'
import SiteChrome from '../components/SiteChrome'
import ProjectHero, { ProjectPager } from '../components/ProjectHero'
import { projectCatalog } from '../constants/projects'

const project = projectCatalog.automation


export const metadata: Metadata = {
  title: project.title,
  description: project.description,
  alternates: { canonical: project.href },
  openGraph: { images: [project.cover] },
}

export default function WebAutomationKitPage() {

  return (
    <SiteChrome>
      <ProjectHero project={project} />
      <div className="site-container project-body">
        {/* Project Overview */}
        <div className="mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 content-card">
            <h2 className="project-section-h2">Project Overview</h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-400">
              <p className="leading-relaxed">
                This project is a comprehensive web automation framework that demonstrates various automation patterns 
                commonly needed in web testing and data extraction. The framework is config-driven, making it easy to 
                adapt to different websites and use cases. It includes five distinct automation modules, each showcasing 
                different techniques for interacting with web pages.
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4 mt-6">
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Login</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Automated login with credential validation and success verification
                  </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Download</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    File download automation with verification and file size checks
                  </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Form Fill</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Automated form filling with field validation and submission
                  </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Table Scrape</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Paginated table scraping with de-duplication and CSV export
                  </p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Dynamic Content</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Handling dynamically loaded content with explicit waits and retries
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Automation Modules */}
        <div className="mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 content-card">
            <h2 className="project-section-h2">Automation Modules</h2>
            <div className="space-y-6">
              <div className="border-l-4 border-blue-500 pl-4">
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">Login Automation</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
                  Automates login to secure areas with username and password input, form submission, and success validation. 
                  Includes error handling and verification of successful authentication.
                </p>
                <code className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">python main.py --task login</code>
              </div>
              <div className="border-l-4 border-green-500 pl-4">
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">File Download Automation</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
                  Automates file downloads from web pages, verifies file existence, and checks file size to ensure successful downloads.
                </p>
                <code className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">python main.py --task download</code>
              </div>
              <div className="border-l-4 border-purple-500 pl-4">
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">Form Fill Automation</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
                  Automates filling out web forms with multiple fields, handles form submission, and validates success messages.
                </p>
                <code className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">python main.py --task form</code>
              </div>
              <div className="border-l-4 border-orange-500 pl-4">
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">Paginated Table Scraping</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
                  Scrapes data from paginated tables, navigates through multiple pages, handles de-duplication, and exports to CSV format.
                </p>
                <code className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">python main.py --task scrape</code>
              </div>
              <div className="border-l-4 border-pink-500 pl-4">
                <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">Dynamic Content Loading</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-2">
                  Handles dynamically loaded content using explicit waits, retry mechanisms, and proper timing strategies for JavaScript-rendered elements.
                </p>
                <code className="text-xs bg-slate-100 dark:bg-slate-700 px-2 py-1 rounded">python main.py --task dynamic</code>
              </div>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="mb-8">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 dark:border-slate-700 content-card">
            <h2 className="project-section-h2">About This Project</h2>
            
            <div className="space-y-6 text-slate-600 dark:text-slate-400">
              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Overview</h3>
                <p className="leading-relaxed">
                  This project demonstrates comprehensive web automation capabilities using Selenium WebDriver. The framework 
                  is designed with a config-driven architecture, making it easy to adapt to different websites and automation 
                  scenarios. It includes five distinct automation modules, each showcasing different patterns and techniques 
                  for web interaction, from simple form filling to complex paginated data extraction. The framework includes 
                  robust error handling, screenshot capture, HTML artifact saving, and structured JSON output for integration 
                  with other systems.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Technologies Used</h3>
                <ul className="list-disc list-inside space-y-2 leading-relaxed">
                  <li><strong className="text-slate-800 dark:text-slate-200">Selenium WebDriver:</strong> Browser automation framework for controlling web browsers programmatically</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">Python:</strong> Core programming language for automation logic and framework implementation</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">ChromeDriver:</strong> WebDriver implementation for Chrome browser automation</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">BeautifulSoup (implicit):</strong> HTML parsing capabilities for data extraction</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">CLI Framework:</strong> Command-line interface using argparse for task selection</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">JSON:</strong> Structured output format for automation results</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Skills Developed</h3>
                <ul className="list-disc list-inside space-y-2 leading-relaxed">
                  <li>Web automation using Selenium WebDriver and browser automation</li>
                  <li>Config-driven architecture design for maintainable automation frameworks</li>
                  <li>Handling various web interaction patterns (login, forms, downloads, tables)</li>
                  <li>Working with dynamic content and JavaScript-rendered elements</li>
                  <li>Implementing explicit waits and retry mechanisms for robust automation</li>
                  <li>Data extraction and processing from web pages</li>
                  <li>Error handling and debugging with screenshots and HTML artifacts</li>
                  <li>CLI application design and argument parsing</li>
                  <li>Structured output formats (JSON, CSV) for automation results</li>
                  <li>File system management for artifacts and outputs</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Key Features</h3>
                <ul className="list-disc list-inside space-y-2 leading-relaxed">
                  <li>Five distinct automation modules covering common web automation patterns</li>
                  <li>Config-driven architecture with centralized configuration management</li>
                  <li>CLI interface for easy task selection and execution</li>
                  <li>Automatic screenshot capture for debugging and verification</li>
                  <li>HTML artifact saving on failures for troubleshooting</li>
                  <li>Structured JSON output with timestamps and task-specific data</li>
                  <li>Robust error handling and validation for each automation type</li>
                  <li>Support for paginated data extraction with de-duplication</li>
                  <li>Dynamic content handling with explicit waits and retry logic</li>
                  <li>File download verification with size checks</li>
                  <li>Organized artifact storage (screenshots, HTML, downloads, data)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Project Structure</h3>
                <ul className="list-disc list-inside space-y-2 leading-relaxed">
                  <li><strong className="text-slate-800 dark:text-slate-200">config.py:</strong> Centralized configuration for all automation tasks (URLs, selectors, credentials)</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">main.py:</strong> CLI entry point with task selection and execution</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">automations/:</strong> Modular automation scripts for each task type</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">automations/utils.py:</strong> Shared utility functions (screenshots, HTML saving, timestamps)</li>
                  <li><strong className="text-slate-800 dark:text-slate-200">artifacts/:</strong> Organized output directories for screenshots, HTML, downloads, and data</li>
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-3 text-slate-800 dark:text-slate-200">Use Cases</h3>
                <ul className="list-disc list-inside space-y-2 leading-relaxed">
                  <li>Automated testing of web applications and user workflows</li>
                  <li>Data extraction from websites with complex navigation</li>
                  <li>Automated form submissions and data entry</li>
                  <li>File download automation and verification</li>
                  <li>Web scraping from paginated tables and dynamic content</li>
                  <li>Regression testing and workflow validation</li>
                  <li>Integration testing for web-based systems</li>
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
