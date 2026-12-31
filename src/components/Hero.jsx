import { ArrowIcon, StarIcon } from "./icons.jsx";
import { t } from "../i18n.js";

export default function Hero() {
  return (
    <section className="hero container" id="top">
      <div className="hero-stage">
        <div className="hero-copy">
          <div className="availability">
            <span className="status-dot" aria-hidden="true"></span>
            {t("hero.eyebrow")}
          </div>
          <h1>
            {t("hero.titleOpening")}{" "}
            <strong>{t("hero.titleAccent")}</strong>
          </h1>
          <p className="hero-intro">{t("hero.intro")}</p>
          <div className="hero-actions">
            <a className="button primary" href="#work">
              {t("hero.explore")} <span aria-hidden="true">↓</span>
            </a>
            <a className="button secondary" href="https://github.com/dereknguyen269"
              target="_blank" rel="noopener noreferrer">
              GitHub <ArrowIcon />
            </a>
          </div>
          <div className="hero-profile">
            <div className="avatar-stack">
              <img src="/assets/derek.jpg" alt="" width="46" height="46" />
              <div><strong>Derek Nguyen</strong><small>{t("hero.location")}</small></div>
            </div>
          </div>
        </div>
        <aside className="year-card" aria-labelledby="year-greeting">
          <div className="year-card-top">
            <span id="year-greeting">{t("hero.newYearGreeting")}</span>
            <StarIcon />
          </div>
          <div className="year-display" aria-label="2027" role="img">
            <span aria-hidden="true">20</span>
            <span aria-hidden="true">27</span>
            <span className="year-ray" aria-hidden="true"></span>
          </div>
          <p className="year-wish">{t("hero.newYearWish")}</p>
        </aside>
      </div>
    </section>
  );
}
