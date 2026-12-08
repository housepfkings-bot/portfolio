import ArrowIcon from './ArrowIcon.jsx'
import './header.css'

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Mugendi, home">
        <img
          className="brand-logo"
          src="/images1/f8c0058d-d4ca-4784-88c4-0e52e0676f86_removalai_preview.png"
          alt=""
          width="600"
          height="600"
          decoding="async"
        />
      </a>
      <nav className="site-nav" aria-label="Main navigation">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a className="nav-contact" href="#contact">Let&apos;s talk <ArrowIcon /></a>
      </nav>
    </header>
  )
}

export default Header
