import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import ContactForm from './components/ContactForm'
import { ArrowRight, ArrowUpRight, GitHubIcon, LinkedInIcon } from './components/Icons'
import ProjectCard, { StackTags } from './components/ProjectCard'
import SiteChrome from './components/SiteChrome'
import WaveGrid from './components/heroes/WaveGrid'
import { links, projectCatalog, projectIndex, projects } from './constants/projects'

export const metadata: Metadata = { alternates: { canonical: '/' } }

const featured = [projectCatalog.marketMaker, projectCatalog.modelComparison]
const highlights = [projectCatalog.snake, projectCatalog.keyValueStore, projectCatalog.quantium]
const more = [projectCatalog.automation, projectCatalog.scraper, projectCatalog.streamlit, projectCatalog.portfolio]

const ticker = ['Python', 'PyTorch', 'C++20', 'TypeScript', 'React', 'Next.js', 'FastAPI', 'Docker', 'SQL', 'Pandas', 'Selenium', 'WebSockets', 'Reinforcement learning', 'NLP']

const capabilities = [
  {
    title: 'Machine learning',
    description: 'Training loops, architecture comparisons and inference APIs, turned into demos people can actually try.',
    stack: ['Python', 'PyTorch', 'NLP', 'Reinforcement learning'],
  },
  {
    title: 'Systems & web',
    description: 'From multithreaded C++ network services to real-time dashboards and responsive front ends.',
    stack: ['C++', 'Java', 'TypeScript', 'React', 'FastAPI', 'Docker'],
  },
  {
    title: 'Data & automation',
    description: 'Browser automation and analytical tooling that collects, cleans and presents data.',
    stack: ['SQL', 'Pandas', 'Selenium', 'Dash', 'Streamlit'],
  },
]

const timeline = [
  { title: 'Adelaide University', detail: 'Bachelor of Computer Science, majoring in AI & Machine Learning' },
  { title: 'Freelance software development', detail: 'Custom machine learning, full-stack web apps and automation for clients' },
  { title: 'Forage virtual experience', detail: 'Software engineering with Commonwealth Bank; retail analytics with Quantium' },
]

export default function Home() {
  return (
    <SiteChrome>
      <section id="home" className="home-hero" aria-labelledby="home-title">
        <WaveGrid />
        <div className="hero-vignette" aria-hidden="true" />
        <div className="site-container hero-content">
          <p className="hero-kicker">
            <span className="pulse-dot" aria-hidden="true" />
            Software developer · AI &amp; ML · Adelaide, Australia
          </p>
          <h1 id="home-title" className="hero-title">
            <span className="hero-title-name">Murad Ertaskin</span>
            <span className="hero-title-line">I train models <em>and ship them.</em></span>
          </h1>
          <div className="hero-footer">
            <p className="hero-intro">
              I build machine learning models, the systems that serve them, and the interfaces that let
              people play with them. Have a look around, most of it runs live.
            </p>
            <div className="button-row">
              <a href="#work" className="button button-accent">See the work<ArrowRight /></a>
              <a href={links.resume} className="button button-ghost" target="_blank" rel="noopener noreferrer">Résumé</a>
              <a href={links.github} className="button button-ghost button-icon" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile"><GitHubIcon /></a>
              <a href={links.linkedin} className="button button-ghost button-icon" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><LinkedInIcon /></a>
            </div>
          </div>
        </div>
        <dl className="site-container hero-stats">
          <div><dt>Projects</dt><dd>{String(projects.length).padStart(2, '0')}</dd></div>
          <div><dt>Live model demos</dt><dd>02</dd></div>
          <div><dt>Stack</dt><dd className="hero-stats-text">C++ → PyTorch → React</dd></div>
        </dl>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...ticker, ...ticker].map((item, i) => <span key={i}>{item}</span>)}
        </div>
      </div>

      <section id="work" className="site-container home-section" aria-labelledby="work-title">
        <div className="section-heading section-heading-split">
          <div>
            <p className="eyebrow">Selected work <span className="count">({String(projects.length).padStart(2, '0')})</span></p>
            <h2 id="work-title" className="section-title">Things I&apos;ve built, <em>trained and shipped.</em></h2>
          </div>
          <Link href="/projects" className="button button-secondary">View all projects<ArrowRight /></Link>
        </div>

        <div className="work-grid work-grid-featured">
          {featured.map((project, i) => <ProjectCard key={project.href} project={project} size="large" priority={i === 0} />)}
        </div>
        <div className="work-grid">
          {highlights.map(project => <ProjectCard key={project.href} project={project} />)}
        </div>

        <ul className="work-list" aria-label="More projects">
          {more.map(project => (
            <li key={project.href}>
              <Link href={project.href} className="work-list-row">
                <span className="work-list-thumb">
                  <Image src={project.cover} alt="" width={320} height={200} unoptimized />
                </span>
                <span className="work-index">{projectIndex(project)}</span>
                <span className="work-list-title">{project.title}</span>
                <span className="work-list-category">{project.category}</span>
                <ArrowUpRight className="icon work-list-arrow" />
              </Link>
            </li>
          ))}
        </ul>

        <div className="section-end">
          <Link href="/projects" className="button button-secondary">Browse all projects<ArrowRight /></Link>
        </div>
      </section>

      <section id="skills" className="home-band" aria-labelledby="skills-title">
        <div className="site-container home-section">
          <div className="section-heading">
            <p className="eyebrow">Capabilities</p>
            <h2 id="skills-title" className="section-title">What I <em>work with.</em></h2>
          </div>
          <ol className="capabilities">
            {capabilities.map((area, i) => (
              <li key={area.title}>
                <span className="capability-index">0{i + 1}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <StackTags stack={area.stack} />
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="about" className="site-container home-section home-about" aria-labelledby="about-title">
        <div className="about-intro">
          <p className="eyebrow">About</p>
          <h2 id="about-title" className="section-title">Curious about how things learn, <em>and how they break.</em></h2>
          <div className="about-person">
            <Image src="/avatar.jpg" alt="Murad Ertaskin" width={88} height={88} className="about-photo" />
            <p>
              I&apos;m a Computer Science student in Adelaide majoring in AI and Machine Learning. My projects
              span model training, backend systems and interfaces for complex data. I like work where the
              maths, the engineering and the user experience all have to be right at once.
            </p>
          </div>
          <a id="cv" href={links.resume} className="text-link" target="_blank" rel="noopener noreferrer">Download résumé (PDF)<ArrowUpRight /></a>
        </div>
        <ol id="timeline" className="timeline">
          {timeline.map(item => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="contact" className="home-contact" aria-labelledby="contact-title">
        <div className="site-container contact-layout">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title" className="section-title contact-title">Have something <em>in mind?</em></h2>
            <p className="contact-copy">A role, a project or a question about one of the demos. I&apos;d like to hear about it.</p>
            <ul className="contact-links">
              <li><a href={`mailto:${links.email}`}>{links.email}</a></li>
              <li><a href={links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn<ArrowUpRight /></a></li>
              <li><a href={links.github} target="_blank" rel="noopener noreferrer">GitHub<ArrowUpRight /></a></li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </section>
    </SiteChrome>
  )
}
