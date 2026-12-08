import './App.css'
import About from './about.jsx'
import Contact from './contact.jsx'
import Footer from './footer.jsx'
import Header from './header.jsx'
import Hero from './hero.jsx'
import Projects from './projects.jsx'
import Skills from './skills.jsx'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <a
        className="whatsapp-chat"
        href="https://wa.me/254724515543"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with MK Mugendi on WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 11.5a8.5 8.5 0 0 1-12.5 7.5L4 20l1-3.5A8.5 8.5 0 1 1 20 11.5Z" />
          <path d="M9 8.5c.3-.6.7-.5 1-.2l1 1.4c.2.3.2.6-.1.9l-.5.6c.6 1.1 1.4 1.9 2.5 2.5l.6-.5c.3-.3.6-.3.9-.1l1.4 1c.3.3.4.7-.2 1-1 .6-2.1.5-3.5-.2-1.6-.8-3.2-2.4-4-4-.7-1.4-.8-2.5-.1-3.4Z" />
        </svg>
        <span>Chat on WhatsApp</span>
      </a>
    </>
  )
}

export default App
