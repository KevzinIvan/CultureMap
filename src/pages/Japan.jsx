import { NavLink } from "react-router-dom";
import {
  FiArrowLeft,
  FiCompass,
  FiHome,
  FiInfo,
  FiRepeat,
} from "react-icons/fi";
import "../styles/Japan.css";

function Japan() {
  return (
    <div className="japan-page">
      <main className="japan-content">
        <NavLink className="japan-back-link" to="/explore">
          <FiArrowLeft aria-hidden="true" />
          Kembali ke globe
        </NavLink>

        <header className="japan-intro">
          <p className="angka">EXPLORE EAST ASIA</p>
          <h1>
            Japan<span>.</span>
          </h1>
          <p className="japan-lead">
            An archipelago where centuries-old traditions exist side by side
            with modern life.
          </p>
        </header>

        <dl className="japan-facts">
          <div>
            <dt>Capital City</dt>
            <dd>Tokyo</dd>
          </div>
          <div>
            <dt>Language</dt>
            <dd>Japanese</dd>
          </div>
          <div>
            <dt>Region</dt>
            <dd>East Asia</dd>
          </div>
          <div>
            <dt>Major Islands</dt>
            <dd>Honshu, Hokkaido, Kyushu, Shikoku</dd>
          </div>
        </dl>

        <section className="japan-section">
          <p className="angka">01 — OVERVIEW</p>
          <h2>A country with many facets</h2>
          <p>
            Japan is an island nation in East Asia. Its landscape diverse,
            ranging from mountains and forests to coastal towns densely
            populated. Each region has its own atmosphere, food, and customs the
            local one itself.
          </p>
        </section>

        <section className="japan-section">
          <p className="angka">02 — LIFE & CULTURE</p>
          <h2>Traditions in daily life</h2>
          <p>
            Shinto and Buddhist influences are visible in various festivals,
            visits to temples, and celebrations of the changing of the seasons.
            At the time Likewise, daily life in Japan is known for its
            transportation. modern, practical design, and popular culture that
            is enjoyed many people around the world.
          </p>
        </section>

        <section className="japan-section">
          <p className="angka">03 — LANGUAGE</p>
          <h2>One language, three writing systems</h2>
          <p>
            Japanese is typically written with a combination of kanji, hiragana,
            and katakana. Hiragana and katakana have different functions, while
            kanji is used for many words and meanings. In various regions, you
            can also find local dialects and expressions.
          </p>
        </section>

        <section className="japan-section">
          <p className="angka">04 — FROM REGION TO REGION</p>
          <h2>Experience that changes with the seasons</h2>
          <p>
            From the snowy winters of Hokkaido to a subtropical climate Okinawa,
            natural conditions also shape local life. Seasons cherry blossoms,
            summer festivals, autumn foliage, and seasonal snow bring unique
            characteristics to each time of the year.
          </p>
        </section>
      </main>
    </div>
  );
}

export default Japan;
