import ArrowIcon from './ArrowIcon.jsx'
import './skills.css'

const skills = [
  'JavaScript',
  'TypeScript',
  'React',
  'HTML & CSS',
  'Accessibility',
  'Responsive design',
  'Figma',
  'Git',
]

const skillLevels = [
  { name: 'JavaScript', percent: 94 },
  { name: 'React', percent: 92 },
  { name: 'TypeScript', percent: 89 },
  { name: 'HTML & CSS', percent: 96 },
  { name: 'Responsive design', percent: 91 },
]

function Skills() {
  return (
    <section className="skills section-wrap section-block" id="skills">
      <div className="section-label">THINGS I BRING TO THE TABLE</div>
      <div className="skills-layout">
        <div>
          <h2>A good mix of<br /><span>curiosity &amp; craft.</span></h2>
          <p className="section-intro">
            The right tools for the job, and a lot of care in how they&apos;re used.
          </p>
          <a className="button button-primary skills-download" href="/MK%20RESUME%202.21.docx" download>
            Download CV <ArrowIcon />
          </a>
        </div>
        <div className="skills-panel">
          <div className="skill-list" aria-label="Skills">
            {skills.map((skill) => <span className="skill-chip" key={skill}>{skill}<i>↗</i></span>)}
          </div>
          <div className="skill-chart" aria-label="Skill levels">
            {skillLevels.map(({ name, percent }) => (
              <div className="skill-level" key={name}>
                <div className="skill-level-label">
                  <span>{name}</span>
                  <span>{percent}%</span>
                </div>
                <div
                  className="skill-meter"
                  role="meter"
                  aria-label={`${name} proficiency`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percent}
                >
                  <span style={{ width: `${percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills
