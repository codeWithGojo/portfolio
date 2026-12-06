import { useRef, useState } from "react";
import { contact } from "../content";
import { projectCTA, type Project, type ProjectMedia } from "../projects";
import { Button } from "./Shared";

export const whatsappHref = (text = "Hi Favour, I’d like to discuss a project.") => `${contact.whatsapp}?text=${encodeURIComponent(text)}`;

const steps = [
  ["01", "Discovery", "A call or WhatsApp chat about the goal, the audience and the content you already have. You leave with a written scope and a quote.", "1–3 days"],
  ["02", "Design", "Layout, type and colour agreed on real content before any production code is written.", "2–5 days"],
  ["03", "Build", "A responsive build on a private preview link, so you can check progress on your own phone as it grows.", "1–3 weeks"],
  ["04", "Launch & handover", "Domain, hosting, a final pass on phones and laptops, then a walkthrough so you can run it without me.", "1–2 days"],
] as const;

/** What happens after someone pays: the question most first-time clients don’t ask out loud. */
export function HowIWork({ compact = false }: { compact?: boolean }) {
  return (
    <section className={`how-i-work world-section${compact ? " compact" : ""}`} aria-labelledby="how-title">
      <div className="world-section-head">
        <div>
          <p className="world-label">How I work</p>
          <h2 id="how-title">From first message<br />to a site you own.</h2>
        </div>
        <p>A landing page usually takes one to two weeks. Business websites take two to four. Larger systems get their own schedule during discovery.</p>
      </div>
      <ol className="process-steps">
        {steps.map(([n, title, copy, time]) => (
          <li key={n}>
            <span className="process-index">{n}</span>
            <h3>{title}</h3>
            <p>{copy}</p>
            <span className="process-time">{time}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}

const now = [
  ["Building", "CoDM Squad Hub", "Tournament records, team operations and network tools for African CODM squads.", "/work/squadhub"],
  ["Improving", "PredictArena’s model", "Checking predictions against real results without tuning to the matches used to judge them.", "/work/predictarena"],
  ["Updating", "Afri Index", "The Current 50 moves weekly, and every movement needs a source.", "/work/afri-index"],
  ["Writing", "Notes from the builds", "Short posts on the hard calls behind my projects.", "/writing"],
] as const;

/** A dated snapshot, so returning visitors can see the work is moving. */
export function NowPanel() {
  return (
    <section className="now-panel world-shell" aria-labelledby="now-title">
      <div className="now-head">
        <p className="world-label"><span className="now-pulse" aria-hidden="true" />Now</p>
        <h2 id="now-title">What has my attention<br />this month.</h2>
        <p className="now-date">Updated <time dateTime="2026-12-06">6 December 2026</time></p>
      </div>
      <ul className="now-list">
        {now.map(([verb, title, copy, href]) => (
          <li key={title}>
            <a href={href} data-magnetic>
              <span className="now-verb">{verb}</span>
              <strong>{title}</strong>
              <span className="now-copy">{copy}</span>
              <span className="now-arrow" aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Ends a case study with the offer that matches it. */
export function ProjectCTA({ project }: { project: Project }) {
  const cta = projectCTA(project);
  return (
    <section className="world-cta world-shell project-cta" aria-labelledby="project-cta-title">
      <p className="world-label">{cta.label}</p>
      <h2 id="project-cta-title">{cta.title}</h2>
      <p className="project-cta-copy">{cta.copy}</p>
      <div className="world-actions">
        <Button href={cta.href}>{cta.action}</Button>
        <Button href={whatsappHref(`Hi Favour, I saw ${project.title.split(" — ")[0]} on your portfolio and I’d like something similar.`)} secondary>Chat on WhatsApp</Button>
      </div>
    </section>
  );
}

function MediaVideo({ item }: { item: Extract<ProjectMedia, { kind: "video" }> }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);
  return (
    <figure className="media-tile media-video" data-tilt>
      <div className="media-frame" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
        <video
          ref={video}
          src={item.src}
          poster={item.poster}
          preload="none"
          playsInline
          controls={started}
          aria-label={item.alt}
          onPlay={() => setStarted(true)}
        />
        {!started && (
          <button type="button" className="media-play" onClick={() => { setStarted(true); void video.current?.play(); }} aria-label={`Play video: ${item.caption}`}>
            <span aria-hidden="true">▶</span>
          </button>
        )}
      </div>
      <figcaption>{item.caption}</figcaption>
    </figure>
  );
}

/** Photos and clips from the build, shown as a loose pinboard rather than a uniform grid. */
export function MediaBoard({ project }: { project: Project }) {
  if (!project.media?.length) return null;
  return (
    <section className="world-section media-board" aria-labelledby="media-title">
      <p className="world-label">From the build</p>
      <h2 id="media-title">The real thing,<br />not a mock-up.</h2>
      <div className="media-grid">
        {project.media.map((item) =>
          item.kind === "video" ? (
            <MediaVideo key={item.src} item={item} />
          ) : (
            <figure key={item.src} className="media-tile" data-tilt>
              <a href={item.src} target="_blank" rel="noreferrer" className="media-frame" aria-label={`Open photo: ${item.caption}`}>
                <img src={item.src} alt={item.alt} width={item.width} height={item.height} loading="lazy" decoding="async" />
              </a>
              <figcaption>{item.caption}</figcaption>
            </figure>
          ),
        )}
      </div>
    </section>
  );
}
