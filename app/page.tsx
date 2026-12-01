import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import ContactForm from './components/ContactForm'
import ProjectCard, { StackTags } from './components/ProjectCard'
import SiteChrome from './components/SiteChrome'
import WaveGrid from './components/heroes/WaveGrid'
import { links, projectCatalog } from './constants/projects'

export const metadata: Metadata = { alternates: { canonical: '/' } }

const featuredProjects = [projectCatalog.marketMaker, projectCatalog.modelComparison]
const additionalProjects = [projectCatalog.keyValueStore, projectCatalog.snake, projectCatalog.quantium, projectCatalog.automation]

const skillAreas = [
  {
    title: 'Machine learning',
    description: 'I build training loops, compare model architectures and turn experiments into demos people can try.',
    stack: ['Python', 'PyTorch', 'NLP', 'Reinforcement learning'],
  },
  {
    title: 'Systems & web',
    description: 'I build everything from low-level network services to responsive interfaces and real-time dashboards.',
    stack: ['C++', 'Java', 'TypeScript', 'React', 'FastAPI', 'Docker'],
  },
  {
    title: 'Data & automation',
    description: 'I use browser automation and analytical tools to collect, process and present data.',
    stack: ['SQL', 'Pandas', 'Selenium', 'Dash', 'Streamlit'],
  },
]

export default function Home() {
  return (
    <SiteChrome>
      <section id="home" className="home-hero" aria-labelledby="home-title">
        <WaveGrid />
        <div className="hero-light" aria-hidden="true" />
        <div className="site-container hero-content">
          <div className="hero-portrait" aria-hidden="true">
            <Image src="/avatar.jpg" alt="" width={120} height={120} priority />
          </div>
          <div className="hero-glass">
            <p className="eyebrow hero-eyebrow"><span />Software developer · Adelaide, Australia</p>
            <h1 id="home-title" className="display-title home-title">Murad Ertaskin<span>.</span></h1>
            <p className="home-hero-intro">I train machine learning models, build the systems that run them, and turn them into demos you can try.</p>
            <div className="button-row hero-buttons">
              <a href="#projects" className="button button-primary">Explore my work</a>
              <a href={links.resume} className="button button-secondary">View résumé</a>
            </div>
            <div className="hero-profiles">
              <a href={links.github}>GitHub</a>
              <a href={links.linkedin}>LinkedIn</a>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="site-container home-work" aria-labelledby="work-title">
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <Link href="/projects" className="text-link">All projects</Link>
        </div>
        <div className="project-grid">
          {featuredProjects.map(project => <ProjectCard key={project.href} project={project} />)}
        </div>
        <div className="project-list">
          {additionalProjects.map(project => (
            <article key={project.href} className="project-list-row">
              <p className="eyebrow">{project.category}</p>
              <h3><Link href={project.href}>{project.title}</Link></h3>
              <p>{project.description}</p>
              <span aria-hidden="true">{project.action}</span>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="home-skills" aria-labelledby="skills-title">
        <div className="site-container">
          <div className="section-heading"><h2 id="skills-title">What I work with</h2></div>
          <div className="skills-grid">
            {skillAreas.map(area => (
              <article key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
                <StackTags stack={area.stack} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="site-container home-about" aria-labelledby="about-title">
        <div>
          <Image src="/avatar.jpg" alt="Murad Ertaskin" width={76} height={76} className="about-photo" />
          <h2 id="about-title">About me</h2>
          <p>I’m a Computer Science student in Adelaide, majoring in AI and Machine Learning. My projects span model training, backend systems and building interfaces for complex data.</p>
          <a id="cv" href={links.resume} className="text-link">Download résumé (PDF)</a>
        </div>
        <dl id="timeline" className="about-history">
          <div>
            <dt>Adelaide University</dt>
            <dd>Bachelor of Computer Science · AI & Machine Learning</dd>
          </div>
          <div>
            <dt>Freelance software development</dt>
            <dd>Custom machine learning, full-stack web apps and automation.</dd>
          </div>
          <div>
            <dt>Forage virtual projects</dt>
            <dd>Software engineering with Commonwealth Bank and retail analytics with Quantium.</dd>
          </div>
        </dl>
      </section>

      <section id="contact" className="home-contact" aria-labelledby="contact-title">
        <div className="site-container contact-layout">
          <div>
            <h2 id="contact-title">Get in touch</h2>
            <p>Have a project or opportunity in mind? I’d like to hear about it.</p>
            <a className="text-link" href={`mailto:${links.email}`}>{links.email}</a>
          </div>
          <ContactForm />
        </div>
      </section>
    </SiteChrome>
  )
}
