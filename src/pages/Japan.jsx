import { NavLink } from 'react-router-dom'
import { FiArrowLeft, FiCompass, FiHome, FiInfo, FiRepeat } from 'react-icons/fi'
import '../styles/Japan.css'

function Japan() {
  return (
    <div className="japan-page">
      <nav className="navbar">
        <h2 className="logo">Culture<span>Map</span></h2>

        <div className="nav-links">
          <NavLink to="/" end><FiHome aria-hidden="true" />Home</NavLink>
          <NavLink to="/explore"><FiCompass aria-hidden="true" />Explore</NavLink>
          <NavLink to="/translator"><FiRepeat aria-hidden="true" />Translator</NavLink>
          <NavLink to="/about"><FiInfo aria-hidden="true" />About</NavLink>
        </div>
      </nav>

      <main className="japan-content">
        <NavLink className="japan-back-link" to="/explore">
          <FiArrowLeft aria-hidden="true" />
          Kembali ke globe
        </NavLink>

        <header className="japan-intro">
          <p className="eyebrow">JELAJAHI ASIA TIMUR</p>
          <h1>Jepang<span>.</span></h1>
          <p className="japan-lead">
            Kepulauan tempat tradisi yang berusia berabad-abad berdampingan
            dengan kehidupan modern.
          </p>
        </header>

        <dl className="japan-facts">
          <div>
            <dt>Ibu kota</dt>
            <dd>Tokyo</dd>
          </div>
          <div>
            <dt>Bahasa</dt>
            <dd>Bahasa Jepang</dd>
          </div>
          <div>
            <dt>Kawasan</dt>
            <dd>Asia Timur</dd>
          </div>
          <div>
            <dt>Kepulauan utama</dt>
            <dd>Honshu, Hokkaido, Kyushu, Shikoku</dd>
          </div>
        </dl>

        <section className="japan-section">
          <p className="eyebrow">01 — GAMBARAN UMUM</p>
          <h2>Negeri dengan banyak sisi</h2>
          <p>
            Jepang adalah negara kepulauan di Asia Timur. Bentang alamnya
            beragam, mulai dari pegunungan dan hutan hingga kota-kota pesisir
            yang padat. Setiap wilayah memiliki suasana, makanan, dan kebiasaan
            lokalnya sendiri.
          </p>
        </section>

        <section className="japan-section">
          <p className="eyebrow">02 — KEHIDUPAN & BUDAYA</p>
          <h2>Tradisi dalam keseharian</h2>
          <p>
            Pengaruh Shinto dan Buddha terlihat dalam berbagai festival,
            kunjungan ke kuil, dan perayaan pergantian musim. Pada saat yang
            sama, kehidupan sehari-hari Jepang dikenal dengan transportasi
            modern, desain yang praktis, serta budaya populer yang dinikmati
            banyak orang di seluruh dunia.
          </p>
        </section>

        <section className="japan-section">
          <p className="eyebrow">03 — BAHASA</p>
          <h2>Satu bahasa, tiga sistem tulisan</h2>
          <p>
            Bahasa Jepang umumnya ditulis dengan gabungan kanji, hiragana, dan
            katakana. Hiragana dan katakana memiliki fungsi yang berbeda,
            sementara kanji digunakan untuk banyak kata dan makna. Di berbagai
            daerah, kamu juga dapat menemukan dialek dan ungkapan lokal.
          </p>
        </section>

        <section className="japan-section">
          <p className="eyebrow">04 — DARI WILAYAH KE WILAYAH</p>
          <h2>Pengalaman yang berubah mengikuti musim</h2>
          <p>
            Dari musim dingin bersalju di Hokkaido hingga iklim subtropis
            Okinawa, kondisi alam ikut membentuk kehidupan setempat. Musim
            sakura, festival musim panas, dedaunan musim gugur, dan salju musim
            dingin memberi tiap waktu dalam setahun ciri khasnya sendiri.
          </p>
        </section>
      </main>
    </div>
  )
}

export default Japan
