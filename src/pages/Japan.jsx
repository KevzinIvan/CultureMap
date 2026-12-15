import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FiArrowLeft, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import asakusaImage from "../assets/Japan/Asakusa.jpg";
import glicoManImage from "../assets/Japan/Glico-Man.jpg";
import kyotoImage from "../assets/Japan/Kyoto.jpg";
import mountFujiImage from "../assets/Japan/Mount-Fuji.jpg";
import shibuyaImage from "../assets/Japan/Shibuya-Crossing.jpg";
import { SakuraRain } from "sakura-rain/react";
import "../styles/Japan.css";

function Japan() {
  const [summaryElement, setSummaryElement] = useState(null);
  const landmarks = [
    {
      name: "Mount Fuji",
      place: "Honshu",
      src: mountFujiImage,
      alt: "Mount Fuji with cherry blossoms in the foreground",
      description:
        "Mount Fuji is Japan's highest mountain and one of its most recognizable landmarks. Its snow-capped peak has inspired artists and travelers for centuries, while the surrounding Fuji Five Lakes region offers scenic views, walking trails, and access to nearby shrines. The mountain is especially popular to climb during the summer season.",
    },
    {
      name: "Senso-ji Temple",
      place: "Asakusa, Tokyo",
      src: asakusaImage,
      alt: "Illuminated five-story pagoda at Senso-ji Temple in Asakusa",
      description:
        "Senso-ji is Tokyo's oldest Buddhist temple and a major landmark in the historic Asakusa district. Its grounds include the striking five-story pagoda, temple halls, and Nakamise-dori, a shopping street leading toward the main entrance. The neighborhood offers a glimpse of traditional Tokyo alongside the energy of the modern city.",
    },
    {
      name: "Yasaka Pagoda",
      place: "Kyoto",
      src: kyotoImage,
      alt: "Yasaka Pagoda and historic streets in Kyoto",
      description:
        "Yasaka Pagoda rises above the preserved streets of Kyoto's Higashiyama district. The five-story pagoda is part of Hokan-ji Temple, and its silhouette has become one of the city's most recognizable views. The surrounding lanes are lined with traditional wooden buildings, small shops, and teahouses that reflect Kyoto's historic atmosphere.",
    },
    {
      name: "Shibuya Crossing",
      place: "Tokyo",
      src: shibuyaImage,
      alt: "Shibuya Crossing and its bright city signs in Tokyo",
      description:
        "Shibuya Crossing is one of Tokyo's best-known intersections, where pedestrians move through the junction from several directions whenever the traffic lights change. The surrounding streets glow with large video screens and signs, capturing the fast-paced energy of the city. Nearby, visitors can explore shops, cafes, and the Hachiko statue just outside Shibuya Station.",
    },
    {
      name: "Glico Running Man",
      place: "Osaka",
      src: glicoManImage,
      alt: "The famous Glico Running Man sign in Osaka",
      description:
        "The Glico Running Man sign is an iconic fixture above the Dotonbori canal in central Osaka. First installed in 1935, the illuminated runner has become a popular meeting point and photo spot in the lively entertainment district. Dotonbori is also known for its colorful billboards, canal-side walks, and local favorites such as takoyaki and okonomiyaki.",
    },
  ];
  const [activeLandmark, setActiveLandmark] = useState(0);

  const showPreviousLandmark = () => {
    setActiveLandmark((current) =>
      current === 0 ? landmarks.length - 1 : current - 1,
    );
  };

  const showNextLandmark = () => {
    setActiveLandmark((current) =>
      current === landmarks.length - 1 ? 0 : current + 1,
    );
  };

  return (
    <div className="japan-page">
      <section className="japan-summary" ref={setSummaryElement}>
        {summaryElement ? (
          <SakuraRain
            count={195}
            speed={1.0}
            wind={0.35}
            size={[20, 32]}
            opacity={[0.45, 0.9]}
            zIndex={15}
            container={summaryElement}
          />
        ) : null}

        <NavLink className="japan-back-link" to="/explore">
          <FiArrowLeft aria-hidden="true" />
          Kembali ke globe
        </NavLink>

        <div className="japan-summary-inner">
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
        </div>
      </section>

      <main className="japan-content">
        <section className="japan-landmarks" aria-labelledby="japan-landmarks-title">
          <div className="japan-landmark-copy">
            <p className="angka">LANDMARKS</p>
            <p className="japan-landmark-count">
              {String(activeLandmark + 1).padStart(2, "0")} /{" "}
              {String(landmarks.length).padStart(2, "0")}
            </p>
            <h2 id="japan-landmarks-title">{landmarks[activeLandmark].name}</h2>
            <p className="japan-landmark-place">
              {landmarks[activeLandmark].place}
            </p>
            <p className="japan-landmark-description">
              {landmarks[activeLandmark].description}
            </p>
          </div>

          <div className="japan-landmark-gallery" aria-label="Japan landmark gallery">
            {landmarks.map((landmark, index) => (
              <div
                className={`japan-landmark-slide ${
                  index === activeLandmark ? "active" : ""
                }`}
                key={landmark.name}
                aria-hidden={index !== activeLandmark}
              >
                <img src={landmark.src} alt={landmark.alt} />
              </div>
            ))}

            <button
              className="japan-landmark-button japan-landmark-button-prev"
              type="button"
              onClick={showPreviousLandmark}
              aria-label="Previous landmark"
            >
              <FiChevronLeft aria-hidden="true" />
            </button>
            <button
              className="japan-landmark-button japan-landmark-button-next"
              type="button"
              onClick={showNextLandmark}
              aria-label="Next landmark"
            >
              <FiChevronRight aria-hidden="true" />
            </button>

            <div className="japan-landmark-dots" role="tablist" aria-label="Choose landmark">
              {landmarks.map((landmark, index) => (
                <button
                  className={index === activeLandmark ? "active" : ""}
                  type="button"
                  key={landmark.name}
                  onClick={() => setActiveLandmark(index)}
                  aria-label={`Show ${landmark.name}`}
                  aria-selected={index === activeLandmark}
                  role="tab"
                />
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default Japan;
