import { ArrowIcon, StarIcon } from "./icons.jsx";
import { t } from "../i18n.js";

export default function Hero() {
  return (
    <section className="hero container" id="top">
      <div className="hero-copy">
        <div className="availability">
          <span className="status-dot" aria-hidden="true"></span>
          <span>{t("hero.eyebrow")}</span>
        </div>
        <h1>
          <span>{t("hero.titleOpening")}</span>{" "}
          <span>{t("hero.titleMiddle")} <em>{t("hero.titleAccent")}</em></span>
        </h1>
        <p className="hero-intro">
          <strong>{t("hero.introName")}</strong> {t("hero.intro")}
        </p>
        <div className="hero-actions">
          <a className="button primary" href="#work">
            {t("hero.explore")} <ArrowIcon />
          </a>
          <a className="text-link" href="https://github.com/dereknguyen269"
            target="_blank" rel="noopener noreferrer">
            GitHub <ArrowIcon />
          </a>
        </div>
        <div className="hero-location">
          <span aria-hidden="true">◎</span>
          {t("hero.location")}
        </div>
      </div>
      <aside className="year-card" aria-labelledby="year-greeting">
        <div className="year-card-top">
          <span id="year-greeting">{t("hero.newYearGreeting")}</span>
          <span className="year-spark" aria-hidden="true"><StarIcon /></span>
        </div>
        <div className="year-art">
          <div className="year-orbit orbit-one" aria-hidden="true"></div>
          <div className="year-orbit orbit-two" aria-hidden="true"></div>
          <div className="year-orbit orbit-three" aria-hidden="true"></div>
          <span className="year-number">2027<span>.</span></span>
        </div>
        <p className="year-wish">{t("hero.newYearWish")}</p>
        <div className="year-card-bottom">
          <div className="avatar-stack">
            <img src="/assets/derek.jpg" alt="" width="44" height="44" />
            <div><strong>Derek Nguyen</strong><small>{t("hero.caption")}</small></div>
          </div>
          <span className="year-signature" aria-hidden="true">Derek.</span>
        </div>
      </aside>
    </section>
  );
}
