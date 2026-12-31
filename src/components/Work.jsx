import { ArrowIcon } from "./icons.jsx";
import { t } from "../i18n.js";
import { useState } from "react";

const projects = [
  {
    name: "Thetoolover",
    category: "web",
    href: "https://thetoolover.com",
    image: "/assets/thetoolover.png",
    description: "work.tooloverDescription",
    tag: "work.tooloverTag",
    style: "toolover",
    width: 1300,
    height: 799,
  },
  {
    name: "MarkLens",
    category: "extension",
    href: "https://chromewebstore.google.com/detail/fphbhjcdilnnjgefioifeecgdpgapmmp",
    image: "/assets/marklens.png",
    description: "work.marklensDescription",
    tag: "work.extension",
    style: "marklens",
    width: 440,
    height: 280,
  },
  {
    name: "Sheetback",
    category: "web",
    href: "https://sheetback.top",
    image: "/assets/sheetback.png",
    description: "work.sheetbackDescription",
    tag: "work.sheetbackTag",
    style: "sheetback",
    width: 1298,
    height: 830,
  },
  {
    name: "Sound Pilot",
    category: "extension",
    href: "https://chromewebstore.google.com/detail/gedkelfdgmnhjgkjhkbcndjlpoafpkcp",
    image: "/assets/sound-pilot.svg",
    description: "work.soundDescription",
    tag: "work.soundTag",
    style: "soundpilot",
    width: 1280,
    height: 800,
  },
];
const filters = [
  ["all", "work.all"],
  ["web", "work.web"],
  ["extension", "work.extension"],
];

export default function Work() {
  const [filter, setFilter] = useState("all");
  const visible = projects.filter((project) => filter === "all" || filter === project.category);

  return (
    <section className="section container" id="work">
      <span id="apps" className="anchor-alias" aria-hidden="true"></span>
      <div className="section-title">
        <div>
          <div className="eyebrow section-kicker">{t("work.eyebrow")}</div>
          <h2>{t("work.title")}</h2>
        </div>
        <p>{t("work.intro")}</p>
      </div>
      <div className="work-toolbar">
        <div className="filters" role="group" aria-label={t("work.filterLabel")}>
          {filters.map(([value, key]) => (
            <button key={value} type="button" className={`filter${filter === value ? " active" : ""}`}
              aria-pressed={filter === value} onClick={() => setFilter(value)}>
              {t(key)}
            </button>
          ))}
        </div>
        <span className="work-count" aria-live="polite">{visible.length} {t("work.count")}</span>
      </div>
      <div className="project-grid">
        {visible.map((project) => (
          <article className="project" key={project.name}>
            <a className="project-link" href={project.href} target="_blank" rel="noopener noreferrer">
              <div className={`project-image ${project.style}`}>
                <img src={project.image} alt="" width={project.width} height={project.height}
                  loading="lazy" decoding="async" />
              </div>
              <div className="project-meta">
                <div>
                  <span className="project-category">{t(project.tag)}</span>
                  <h3>{project.name}</h3>
                  <p>{t(project.description)}</p>
                </div>
                <span className="project-arrow"><ArrowIcon /></span>
              </div>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
