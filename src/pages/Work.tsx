import { useState } from "react";
import { projects } from "../projects";
import { Heading, Card, shortName } from "../components/Shared";
import ProjectOrbit from "../components/ProjectOrbit";
import { demos } from "../data/demos";
const saas = ["gradepath", "predictarena"];
export default function Work() {
  const [filter, setFilter] = useState("All Projects");
  const [query, setQuery] = useState("");
  const personal = projects.filter((p) => p.id !== "wedding");
  const filtered = personal.filter(
    (p) =>
      (filter === "All Projects" ||
        (filter === "SaaS"
          ? saas.includes(p.id)
          : !saas.includes(p.id))) &&
      `${p.title} ${p.tech.join(" ")}`
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <div className="world-shell">
      <Heading
        label="02 / The project library"
        title="Built out of curiosity. Made to be useful."
      >
        <p>
          Personal products, experiments and commissioned work. Real interfaces,
          real lessons, and a few things still taking shape.
        </p>
      </Heading>
      <ProjectOrbit />
      <section className="world-section compact">
        <div className="world-section-head">
          <h2>Personal projects</h2>
          <div className="work-controls">
            <label className="search-label">
              Find a project
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name or technology"
              />
            </label>
            <div className="filter-control" aria-label="Project category">
              {["All Projects", "SaaS", "Regular Projects"].map((f) => (
                <button
                  key={f}
                  aria-pressed={f === filter}
                  onClick={() => setFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>
        {filter === "SaaS" && (
          <p className="world-note">
            GradePath’s and PredictArena’s paid plans aren’t open yet. This
            category describes their product direction, not a completed paid
            service.
          </p>
        )}
        <p className="world-label" role="status">
          {filtered.length} project{filtered.length === 1 ? "" : "s"}
        </p>
        <div className="world-project-grid" aria-label="Personal projects">
          {filtered.map(project => <Card key={project.id} project={project} />)}
        </div>
        {!filtered.length && (
          <p>No projects match that search. Try another name or technology.</p>
        )}
      </section>
      <section className="world-section">
        <p className="world-label">Client & commissioned work</p>
        <h2>
          Built for someone else.
          <br />
          Still deeply personal.
        </h2>
        <div className="commissioned">
          <Card project={projects.find((p) => p.id === "wedding")!} />
          <p>
            My aunt’s wedding website reminded me that a project’s best outcome
            isn’t always a number. Sometimes it’s the way someone sounds when
            they see it.
          </p>
        </div>
      </section>
      <section className="world-section demo-sites" aria-labelledby="demo-title">
        <div className="world-section-head">
          <div>
            <p className="world-label">Demo websites / sample builds</p>
            <h2 id="demo-title">What your business<br />could launch with.</h2>
          </div>
          <p>Sample sites for real trades: a dealership, a school and a hotel. They are demos, not client work, built to show the layout, booking and enquiry flows each kind of business needs.</p>
        </div>
        <div className="demo-grid">
          {demos.map((demo) => (
            <article key={demo.id} className="demo-card">
              <a href={demo.href} target="_blank" rel="noopener noreferrer" className="demo-shot" data-tilt aria-label={`Open the ${demo.name} demo in a new tab`}>
                <span className="demo-browser" aria-hidden="true"><i /><i /><i /><span>{demo.href.replace(/^https:\/\//, "").replace(/\/$/, "")}</span></span>
                <img src={`/media/${demo.image}-960.webp`} srcSet={`/media/${demo.image}-480.webp 480w, /media/${demo.image}-960.webp 960w`} sizes="(max-width: 760px) 90vw, 30vw" alt={`${demo.name} demo homepage`} width={1348} height={926} loading="lazy" decoding="async" />
              </a>
              <p className="world-label">{demo.trade}</p>
              <h3>{demo.name}</h3>
              <p>{demo.copy}</p>
              <a className="world-text-link" href={demo.href} target="_blank" rel="noopener noreferrer">Open the demo <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
      </section>
      <section className="world-section">
        <p className="world-label">Currently building</p>
        <h2>The work continues.</h2>
        <div className="capability-grid">
          {projects
            .filter((p) =>
              ["afri-index", "squadhub", "predictarena"].includes(p.id),
            )
            .map((p) => (
              <article key={p.id}>
                <h3>
                  <a href={`/work/${p.id}`}>{shortName(p)} ↗</a>
                </h3>
                <p>{p.status}</p>
                <p>{p.challenge}</p>
              </article>
            ))}
        </div>
      </section>
    </div>
  );
}
