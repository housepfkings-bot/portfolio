import './footer.css'

function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <span>
        © {new Date().getFullYear()} <a href="tel:+254724515543">MK Mugendi · 0724515543</a>
      </span>
      <a href="mailto:mkevinmwenda@gmail.com">mkevinmwenda@gmail.com</a>
    </footer>
  )
}

export default Footer
