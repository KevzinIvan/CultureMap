
import Globe from 'react-globe.gl'
import { useRef } from 'react'

const countries = [
  {
    name: 'Japan',
    description: "Japan is an island nation in East Asia, made up of thousands of islands. Shinto and Buddhist traditions influence its festivals, shrines, and seasonal rituals, while cities like Tokyo showcase modern life. Each region has its own food and customs, from Hokkaido's snowy landscapes to Okinawa's subtropical culture.",
    language: 'Japanese',
    writingSystem: 'Kanji, Hiragana, Katakana',
    region: 'East Asia',
    lat: 36.2048,
    lng: 138.2529,
  },
  {
    name: 'Korea',
    description: 'South Korea brings together historic palaces, Buddhist temples, and lively modern cities such as Seoul. Korean is the main language, and family traditions, seasonal holidays, and shared meals remain important. Its popular culture, including music, film, and television, has also reached audiences around the world.',
    language: 'Korean',
    writingSystem: 'Hangul',
    region: 'East Asia',
    lat: 35.9078,
    lng: 127.7669,
  },
  {
    name: 'China',
    description: 'China is home to many ethnic groups, languages, and regional cuisines. Its long history can be seen in classical literature, traditional arts, historic landmarks, and festivals such as Lunar New Year. Customs and everyday life vary greatly between its provinces, cities, and rural communities.',
    language: 'Mandarin Chinese',
    writingSystem: 'Chinese characters (Hanzi)',
    region: 'East Asia',
    lat: 35.8617,
    lng: 104.1954,
  },
  {
    name: 'Indonesia',
    description: 'Indonesia is an archipelago of more than 17,000 islands, with hundreds of local languages and a rich mix of traditions. Batik, gamelan music, and regional dances reflect its varied heritage. Customs and cuisine differ from island to island, shaped by local histories and many cultural influences.',
    language: 'Indonesian',
    writingSystem: 'Latin alphabet',
    region: 'Southeast Asia',
    lat: -0.7893,
    lng: 113.9213,
  },
  {
    name: 'France',
    description: "France's regions each have distinct traditions, landscapes, and cuisine, from Brittany and Normandy to Provence and Alsace. French is the official language, alongside several regional languages. The country is known for its architecture, literature, visual arts, local markets, and food culture.",
    language: 'French',
    writingSystem: 'Latin alphabet',
    region: 'Western Europe',
    lat: 46.2276,
    lng: 2.2137,
  },
]

function GlobeView({
  width = 600,
  height = 600,
  interactive = false,
  onCountryClick,
}) {
  const globeEl = useRef(null)

  return (
    <Globe
      ref={globeEl}
      width={width}
      height={height}
      backgroundColor="rgba(0,0,0,0)"

      globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"

      showAtmosphere={true}
      atmosphereColor="#436cff"
      atmosphereAltitude={0.14}

      onGlobeReady={() => {
        const controls = globeEl.current.controls()

        controls.enableZoom = interactive
        controls.autoRotate = !interactive
        controls.autoRotateSpeed = 0.35

        if (interactive) {
          controls.minDistance = 150
          controls.maxDistance = 600
        }

        const view = globeEl.current.pointOfView()

        globeEl.current.pointOfView({
          ...view,
          altitude: view.altitude * 0.82,
        }, 0)
      }}

      htmlElementsData={countries}
      htmlLat="lat"
      htmlLng="lng"
      htmlAltitude={0.015}

      htmlElement={(country) => {
        const marker = document.createElement('div')

        marker.style.pointerEvents = interactive ? 'auto' : 'none'

        if (interactive) {
          marker.style.cursor = 'pointer'

          marker.addEventListener('click', () => {
            onCountryClick?.(country)
          })
        }

        const content = document.createElement('div')

        content.style.display = 'flex'
        content.style.flexDirection = 'column'
        content.style.alignItems = 'center'
        content.style.gap = '4px'
        content.style.transform = 'translateY(10px)'
        content.style.color = '#C4F36A'
        content.style.font = '600 13px/1.2 Arial, sans-serif'
        content.style.whiteSpace = 'nowrap'
        content.style.textShadow = '0 1px 4px #101820, 0 0 7px #101820'

        const dot = document.createElement('span')

        dot.style.width = '12px'
        dot.style.height = '12px'
        dot.style.flexShrink = '0'
        dot.style.borderRadius = '50%'
        dot.style.background = '#C4F36A'
        dot.style.boxShadow = '0 0 8px rgba(196, 243, 106, 0.7)'

        const name = document.createElement('span')
        name.textContent = country.name

        content.append(dot, name)
        marker.append(content)

        return marker
      }}
    />
  )
}

export default GlobeView
