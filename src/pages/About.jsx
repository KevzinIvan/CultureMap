import { NavLink } from "react-router-dom";
import {
  FiBookOpen,
  FiCompass,
  FiGlobe,
  FiHome,
  FiInfo,
  FiMap,
  FiRepeat,
  FiTarget,
  FiUsers,
} from "react-icons/fi";
import Footer from "../components/Footer";
import "../styles/App.css";
import "../styles/About.css";

const features = [
  {
    icon: FiGlobe,
    title: "Interactive Culture Map",
    description:
      "Explore the globe to discover countries, regions, and the cultures that make them unique.",
  },
  {
    icon: FiBookOpen,
    title: "Culture & Traditions",
    description:
      "Learn about local traditions, landmarks, and everyday life around the world.",
  },
  {
    icon: FiRepeat,
    title: "Language Discovery",
    description:
      "Explore languages and regional dialects, and see how language connects communities.",
  },
];

const teamMembers = [
  {
    name: "Muhammad Rafi Faizain",
    role: "Captain & Web Developer",
    description:
      "Leads the team and builds the web experience, bringing our ideas to life in the interface.",
  },
  {
    name: "Kevin Ivander Belva Carlen",
    role: "Frontend & UI/UX",
    description:
      "Shapes the interface and focuses on making CultureMap clear and enjoyable to use.",
  },
  {
    name: "Aufa Atqol Atqiya",
    role: "Visual Asset Research",
    description:
      "Finds and curates imagery for each country to help bring every discovery to life.",
  },
];

function About() {
  return (
    <div className="about-page">
      <nav className="navbar">
        <h2 className="logo">
          Culture<span>Map</span>
        </h2>

        <div className="nav-links">
          <NavLink to="/" end>
            <FiHome aria-hidden="true" />
            Home
          </NavLink>
          <NavLink to="/explore">
            <FiCompass aria-hidden="true" />
            Explore
          </NavLink>
          <NavLink to="/translator">
            <FiRepeat aria-hidden="true" />
            Translator
          </NavLink>
          <NavLink to="/about">
            <FiInfo aria-hidden="true" />
            About
          </NavLink>
        </div>
      </nav>

      <main className="about-content">
        <section className="about-intro" aria-labelledby="about-title">
          <span className="about-intro-badge">
            <FiGlobe aria-hidden="true" />
            An interactive cultural experience
          </span>
          <h1 id="about-title">
            What is <span>CultureMap?</span>
          </h1>
          <p>
            <strong>CultureMap</strong> is a place to explore the languages,
            traditions, and stories that make every culture unique. We bring
            discoveries from around the world together in one interactive
            experience.
          </p>
        </section>

        <section
          className="about-features"
          aria-labelledby="about-features-title"
        >
          <div className="about-section-heading">
            <FiMap aria-hidden="true" />
            <h2 id="about-features-title">What you can discover</h2>
          </div>
          <div className="about-feature-grid">
            {features.map(({ icon: Icon, title, description }) => (
              <article className="about-feature-card" key={title}>
                <span className="about-feature-icon">
                  <Icon aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-pillars" aria-label="Our vision and mission">
          <article className="about-pillar-card">
            <span className="about-pillar-icon">
              <FiCompass aria-hidden="true" />
            </span>
            <h2>Our Vision</h2>
            <p>
              A world where people can easily discover, appreciate, and learn
              from the many cultures that surround us.
            </p>
          </article>
          <article className="about-pillar-card">
            <span className="about-pillar-icon">
              <FiTarget aria-hidden="true" />
            </span>
            <h2>Our Mission</h2>
            <p>
              To make cultural learning more engaging through an interactive
              map, accessible information, and language discovery.
            </p>
          </article>
        </section>

        <section className="about-team" aria-labelledby="about-team-title">
          <div className="about-team-heading">
            <div className="about-section-heading">
              <FiUsers aria-hidden="true" />
              <h2 id="about-team-title">The team behind CultureMap</h2>
            </div>
            <p>The people and ideas that brought this project together.</p>
          </div>
          <div className="about-team-grid">
            {teamMembers.map(({ name, role, description }) => (
              <article className="about-team-card" key={name}>
                <div className="about-team-avatar" aria-hidden="true" />
                <h3>{name}</h3>
                <p className="about-team-role">{role}</p>
                <p className="about-team-description">{description}</p>
              </article>
            ))}
          </div>
        </section>

        <aside className="about-quote">
          <blockquote>
            “Every language holds a unique way of seeing the world.”
          </blockquote>
          <p>CULTUREMAP PROJECT</p>
        </aside>
      </main>
      <Footer />
    </div>
  );
}

export default About;
