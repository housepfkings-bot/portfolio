import ArrowIcon from './ArrowIcon.jsx'
import './hero.css'

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <h1>Thoughtful design.<br /><span>Meaningful</span> code.</h1>
        <p className="hero-description">
          Hi, I’m <strong>MK Mugendi</strong>, a creative developer and web
          designer building fast, accessible digital experiences for ambitious brands.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#contact">Start a project <ArrowIcon /></a>
          <a className="text-link" href="#projects">Explore my work <span>↓</span></a>
        </div>
        <div className="hero-note">
          <span className="note-line" />
          <span>Currently creating <strong>bizika.co — stay tuned</strong></span>
        </div>
      </div>
      <div className="hero-art" aria-label="Abstract illustration of a creative workspace">
        <div className="art-glow" />
        <div className="art-sun" />
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <img
          className="hero-person"
          src="/images1/WhatsApp%20Image%202026-12-07%20at%205.52.43%20AM.jpeg"
          alt="Portrait of MK Mugendi"
          width="960"
          height="1280"
          fetchPriority="high"
          decoding="async"
        />
        <div className="art-card">
          <div className="art-card-top"><span></span><span>✳</span></div>
          <div className="art-shape">
            <div className="shape-back" />
            <div className="shape-front" />
            <div className="shape-center">Y</div>
          </div>
          <div className="art-card-bottom"><span></span><span>✦</span></div>
        </div>
        <span className="art-caption caption-top">MK MUGENDI</span>
        <span className="art-caption caption-bottom">CEO BIZIKA.co</span>
      </div>
      <a href="#about" className="scroll-cue" aria-label="Scroll to about section"><span /> SCROLL TO EXPLORE</a>
    </section>
  )
}

export default Hero
