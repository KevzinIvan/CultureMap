
import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { FiHome, FiCompass, FiRepeat, FiInfo, FiArrowRight } from 'react-icons/fi'
import Footer from '../components/Footer'
import '../styles/App.css'
import '../styles/Home.css'

const GlobeView = lazy(() => import('../components/Globe'))
const Explore = lazy(() => import('./Explore'))
const About = lazy(() => import('./About'))
const Japan = lazy(() => import('./japan/Japan'))
const JapanDialects = lazy(() => import('./japan/JapanDialects'))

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
          <Suspense fallback={null}>
            <GlobeView
              zoomable={true}
              minDistance={267}
              maxDistance={670}
            />
          </Suspense>
        </div>
      </main>
      <Footer />
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/about" element={<About />} />
          <Route path="/country/japan" element={<Japan />} />
          <Route path="/dialects" element={<JapanDialects />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
