import { NavLink } from 'react-router-dom'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div className="site-footer-brand">
          <NavLink to="/" className="site-footer-logo">
            Culture<span>Map</span>
          </NavLink>
          <p>
            Explore the languages, traditions, and stories that make our world
            unique.
          </p>
        </div>

        <div className="site-footer-navigation">
          <p className="site-footer-label">Explore CultureMap</p>
          <nav className="site-footer-links" aria-label="Footer navigation">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/explore">Explore</NavLink>
            <NavLink to="/about">About</NavLink>
          </nav>
        </div>
      </div>

      <div className="site-footer-bottom">
        <p>© {new Date().getFullYear()} CultureMap. All rights reserved.</p>
        <p>Discover the world, beyond words.</p>
      </div>
    </footer>
  )
}

export default Footer
