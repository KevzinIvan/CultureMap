
import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { FiChevronRight, FiHome, FiCompass, FiRepeat, FiInfo } from 'react-icons/fi'
import GlobeView from '../components/Globe'
import japanImage from '../assets/Japan.jpg'
import chinaImage from '../assets/China.jpg'
import koreaImage from '../assets/Korea.jpg'
import franceImage from '../assets/France.jpg'
import indonesiaImage from '../assets/Indonesia.jpg'
import '../styles/Explore.css'
import '../styles/CountrySidebar.css'

const countryImages = {
  Japan: japanImage,
  China: chinaImage,
  Korea: koreaImage,
  Indonesia: indonesiaImage,
  France: franceImage,
}

function Explore() {
  const navigate = useNavigate()
  const [selectedCountry, setSelectedCountry] = useState(null)
  const selectedCountryImage = selectedCountry
    ? countryImages[selectedCountry.name]
    : null

  return (
    <div className="explore-page">
      <nav className="navbar">
        <h2 className="logo">Culture<span>Map</span></h2>

        <div className="nav-links">
          <NavLink to="/" end><FiHome aria-hidden="true" />Home</NavLink>
          <NavLink to="/explore"><FiCompass aria-hidden="true" />Explore</NavLink>
          <NavLink to="/translator"><FiRepeat aria-hidden="true" />Translator</NavLink>
          <NavLink to="/about"><FiInfo aria-hidden="true" />About</NavLink>
        </div>
      </nav>

      <main className={`explore-content${selectedCountry ? ' has-country-sidebar' : ''}`}>
        <div className="explore-heading">
          <p className="eyebrow">DISCOVER THE WORLD</p>
          <h1>Explore Cultures.</h1>
          <p>
            Select a country on the globe to discover its
            language, traditions, and culture.
          </p>
        </div>

        <div className="explore-globe">
          <GlobeView
            width={850}
            height={700}
            interactive={true}
            onCountryClick={setSelectedCountry}
          />
        </div>

        {selectedCountry && (
          <div className="country-popup">
            <div className="country-preview-body" key={selectedCountry.name}>
              {selectedCountryImage ? (
                <img
                  className="country-preview-image"
                  src={selectedCountryImage}
                  alt={`${selectedCountry.name} landscape`}
                />
              ) : (
                <div
                  className="country-preview-image country-preview-placeholder"
                  aria-hidden="true"
                />
              )}

              <div className="country-popup-content">
                <p className="eyebrow">SELECTED COUNTRY</p>
                <h2>{selectedCountry.name}</h2>
                <p className="country-description">{selectedCountry.description}</p>
                <dl className="country-facts">
                  <div>
                    <dt>Language</dt>
                    <dd>{selectedCountry.language}</dd>
                  </div>
                  <div>
                    <dt>Writing system</dt>
                    <dd>{selectedCountry.writingSystem}</dd>
                  </div>
                  <div>
                    <dt>Region</dt>
                    <dd>{selectedCountry.region}</dd>
                  </div>
                </dl>

                <button
                  className="country-explore-button"
                  onClick={() => navigate(`/country/${selectedCountry.name.toLowerCase()}`)}
                >
                  <span className="country-explore-title">
                    Explore {selectedCountry.name}
                  </span>
                  <span className="country-explore-icon" aria-hidden="true">
                    <FiChevronRight size={22} />
                  </span>
                </button>
              </div>
            </div>

            <button
              className="close-popup"
              aria-label="Close country preview"
              onClick={() => setSelectedCountry(null)}
            >
              ×
            </button>
          </div>
        )}
      </main>
    </div>
  )
}

export default Explore
