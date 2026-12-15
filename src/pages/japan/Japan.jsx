import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { SakuraRain } from "sakura-rain/react";
import JapanCuisine from "./JapanCuisine";
import JapanFestival from "./JapanFestival";
import JapanLandmark from "./JapanLandmark";
import JapanNavbar from "./JapanNavbar";
import "../../styles/japan/Japan.css";
import "../../styles/japan/Japan-responsive.css";

function Japan() {
  const [summaryElement, setSummaryElement] = useState(null);
  const [isSummaryVisible, setIsSummaryVisible] = useState(false);
  const { t } = useTranslation();
  const facts = ["capitalCity", "language", "region", "majorIslands"];

  useEffect(() => {
    if (!summaryElement) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsSummaryVisible(entry.isIntersecting),
      { root: summaryElement.parentElement },
    );

    observer.observe(summaryElement);
    return () => observer.disconnect();
  }, [summaryElement]);

  return (
    <div className="japan-page">
      <section className="japan-summary" ref={setSummaryElement}>
        {summaryElement && isSummaryVisible ? (
          <SakuraRain
            count={100}
            speed={1.0}
            wind={0.35}
            size={[15, 18]}
            opacity={[0.45, 0.9]}
            zIndex={15}
            container={summaryElement}
          />
        ) : null}

        <JapanNavbar />

        <div className="japan-summary-inner">
          <header className="japan-intro">
            <p className="angka">{t("japan.eyebrow")}</p>
            <h1>
              {t("japan.title")}
              <span>.</span>
            </h1>
            <p className="japan-lead">{t("japan.intro")}</p>
          </header>

          <dl className="japan-facts">
            {facts.map((fact) => (
              <div key={fact}>
                <dt>{t(`japan.facts.${fact}.label`)}</dt>
                <dd>{t(`japan.facts.${fact}.value`)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <main className="japan-content">
        <JapanLandmark />
        <hr />
        <JapanCuisine />
        <hr />
        <JapanFestival />
      </main>
    </div>
  );
}

export default Japan;
