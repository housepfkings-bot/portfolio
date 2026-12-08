import ArrowIcon from './ArrowIcon.jsx'
import './hero.css'

function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <h1>Thoughtful design.<br /><span>Meaningful</span> code.</h1>
        <p className="hero-description">
          Hi, I’m <strong>MK Mugendi</strong>. I design and build seamless digital
          experiences that help ambitious brands stand out and grow.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">Explore my work <ArrowIcon /></a>
          <a className="text-link" href="#about">A little about me <span>↓</span></a>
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
          alt="MK Mugendi"
        />
        <div className="art-card">
          <div className="art-card-top"><span>GOOD THINGS TAKE SHAPE</span><span>✳</span></div>
          <div className="art-shape">
            <div className="shape-back" />
            <div className="shape-front" />
            <div className="shape-center">Y</div>
          </div>
          <div className="art-card-bottom"><span>DESIGN WITH INTENTION</span><span>✦</span></div>
        </div>
        <span className="art-caption caption-top">MK MUGENDI</span>
        <span className="art-caption caption-bottom">CEO BIZIKA.co</span>
      </div>
      <a href="#about" className="scroll-cue" aria-label="Scroll to about section"><span /> SCROLL TO EXPLORE</a>
    </section>
  )
}

export default Hero
