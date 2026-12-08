import ArrowIcon from './ArrowIcon.jsx'
import './about.css'

function About() {
  return (
    <section className="about section-wrap section-block" id="about">
      <div className="section-label">A LITTLE ABOUT ME</div>
      <div className="about-content">
        <h2>I like making things<br />that <span>feel as good</span><br />as they work.</h2>
        <div className="about-copy">
          <p>
            I&apos;m a creative developer who loves the space where thoughtful
            design meets practical technology. I turn big ideas into friendly,
            intuitive digital experiences.
          </p>
          <p>
            From the first sketch to the final detail, I care about building
            things that are useful, inclusive, and a joy to spend time with.
          </p>
          <a className="text-link" href="#contact">More about working together <ArrowIcon /></a>
        </div>
      </div>
      <div className="about-stats">
        <div><strong>Good questions</strong><span>My favorite place to start</span></div>
        <div><strong>Thoughtful design</strong><span>Made with people in mind</span></div>
        <div><strong>Little details</strong><span>Where the magic lives</span></div>
        <div><strong>Creative code</strong><span>Ideas brought to life</span></div>
        <div><strong>Open mind</strong><span>Always learning, always making</span></div>
      </div>
    </section>
  )
}

export default About
