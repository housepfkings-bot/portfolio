import ArrowIcon from './ArrowIcon.jsx'
import './projects.css'

const projects = [
  {
    number: '01',
    title: 'BIZIKA LMS',
    type: 'LMS system · Dashboard',
    description:
      'Bizika LMS is a focused learning platform for professionals. Short lessons, real projects, and progress you can see.',
    theme: 'bizika',
    url: 'https://bizika.pages.dev/',
    visual: (
      <div className="project-preview bizika-preview" aria-hidden="true">
        <img src="/images1/bizika%20lMs%20-%20Copy.png" alt="" width="1893" height="940" loading="lazy" decoding="async" />
      </div>
    ),
  },
  {
    number: '02',
    title: 'CTK CHURCH',
    type: 'Website · Church',
    description:
      'A Christ centered parish where faith grows, worship inspires and service transforms lives.',
    theme: 'ctk',
    url: 'https://christthekingembakasi.top/',
    visual: (
      <div className="project-preview ctk-preview" aria-hidden="true">
        <img src="/images1/ctk%20screenshot.png" alt="" width="1893" height="949" loading="lazy" decoding="async" />
      </div>
    ),
  },
  {
    number: '03',
    title: 'BIZIKA.co',
    type: 'Website · Business',
    description:
      'Bizika.co is a modern, high-performance ecosystem dedicated to solving regional capital boundaries. By combining fractional equity pools with milestone escrow marketplaces, we empower local startups and protect freelancer liquidity seamlessly.',
    theme: 'bizika-co',
    url: 'https://bizika-co-478683281554.europe-west2.run.app/',
    visual: (
      <div className="project-preview bizika-co-preview" aria-hidden="true">
        <img src="/images1/bizika.cosc.png" alt="" width="1897" height="933" loading="lazy" decoding="async" />
      </div>
    ),
  },
]

function Projects() {
  return (
    <section className="projects section-wrap section-block" id="projects">
      <div className="section-label">A FEW THINGS I&apos;VE MADE</div>
      <div className="projects-heading">
        <h2>Selected <span>work.</span></h2>
        <p>Websites and digital products built with thoughtful design and modern web technology.</p>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className={`project-card ${project.theme}`} key={project.number}>
            {project.visual}
            <div className="project-meta">
              <div>
                <span className="project-type">{project.type}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
              <a
                href={project.url ?? '#contact'}
                className="project-link"
                aria-label={project.url ? `Visit ${project.title}` : `Ask me about ${project.title}`}
                target={project.url ? '_blank' : undefined}
                rel={project.url ? 'noopener noreferrer' : undefined}
              >
                <ArrowIcon />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
