
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { FiHome, FiCompass, FiRepeat, FiInfo, FiArrowRight } from 'react-icons/fi'
import '../styles/App.css'
import '../styles/Home.css'
import GlobeView from '../components/Globe'
import Explore from './Explore'
import Japan from './japan/Japan'

function Home() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2 className="logo">Culture<span>Map</span></h2>

        <div className="nav-links">
          <NavLink to="/" end><FiHome aria-hidden="true" />Home</NavLink>
          <NavLink to="/explore"><FiCompass aria-hidden="true" />Explore</NavLink>
          <NavLink to="/translator"><FiRepeat aria-hidden="true" />Translator</NavLink>
          <NavLink to="/about"><FiInfo aria-hidden="true" />About</NavLink>
        </div>
      </nav>

      <main className="hero">
        <div className="hero-content">
          <p className="eyebrow">EXPLORE THE WORLD</p>

          <h1>
            Discover the World
            <br />
            Beyond Words.
          </h1>

          <p className="description">
            Explore different cultures, languages, and traditions
            from around the world.
          </p>

          <a href="/explore" className="explore-button">
            Start Exploring
            <FiArrowRight aria-hidden="true" />
          </a>
        </div>

        <div className="globe-container">
          <GlobeView />
        </div>
      </main>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/country/japan" element={<Japan />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
