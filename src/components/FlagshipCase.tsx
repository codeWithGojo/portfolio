import type { Flagship, Project } from "../projects";
import { projectKind } from "../projects";
import ResponsiveImage from "./ResponsiveImage";
import { Button, shortName } from "./Shared";

/** The gold plaque. Text, not just colour, says which project is the flagship. */
export const FlagshipMark = ({ children = "Flagship" }: { children?: string }) => <span className="flagship-mark">{children}</span>;

type Shot = { image: string; alt: string };
function Screen({ id, shot, sizes }: { id: string; shot: Shot; sizes: string }) {
  const base = `/media/${id}/${shot.image}`;
  return (
    <a href={`${base}-1280.webp`} target="_blank" rel="noreferrer" className="flagship-frame" aria-label={`Open full screenshot: ${shot.alt}`}>
      <img src={`${base}-1280.webp`} srcSet={`${base}-640.webp 640w, ${base}-1280.webp 1280w`} sizes={sizes} width={1280} height={806} alt={shot.alt} loading="lazy" decoding="async" />
    </a>
  );
}

const External = ({ href, label }: { href: string; label: string }) => (
  <a className="world-text-link" href={href} target="_blank" rel="noopener noreferrer">{label} <span aria-hidden="true">↗</span></a>
);

/** The long-form case study for the flagship. Every other project keeps the standard CaseStudy layout. */
export default function FlagshipCase({ project: p, flagship: f }: { project: Project; flagship: Flagship }) {
  const name = shortName(p);
  return (
    <article className="world-shell case-study flagship-case">
      <nav aria-label="Breadcrumb" className="world-text-link"><a href="/">Home</a> / <a href="/work">Work</a> / <span aria-current="page">{name}</span></nav>
      <header className="flagship-head">
        <div className="flagship-id">
          <img src={f.icon} alt="" width={64} height={64} />
          <div><FlagshipMark>Flagship project</FlagshipMark><p className="flagship-category">{f.category}</p></div>
        </div>
        <h1>{name}</h1>
        <p className="world-lead">{p.summary}</p>
        <div className="world-actions">
          {p.links.map((l, i) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={i ? "world-button secondary" : "world-button"}>{l.label}<span aria-hidden="true">↗</span></a>
          ))}
          <Button href={`/ask?project=${p.id}`} secondary>Ask about this project</Button>
        </div>
      </header>

      {p.image && (
        <figure className="case-hero flagship-hero">
          <a href={p.image} target="_blank" rel="noreferrer" className="flagship-frame flagship-frame--metal" aria-label={`Open full screenshot of ${name}`}>
            <ResponsiveImage src={p.image} alt="GradePath home page: pass your exam or hit your CGPA target, with a live GPA calculator" width={p.imageWidth} height={p.imageHeight} sizes="(max-width: 760px) 92vw, 1130px" fetchPriority="high" />
          </a>
          <figcaption>{p.imageCaption} · Open image to inspect</figcaption>
        </figure>
      )}

      <dl className="case-facts">
        <div><dt>Project type</dt><dd>{projectKind(p)}</dd></div>
        <div><dt>Where it stands</dt><dd>{p.status}</dd></div>
        <div><dt>What’s built</dt><dd>{p.outcome}</dd></div>
      </dl>

      <section className="world-section flagship-overview" aria-labelledby="flagship-why">
        <h2 id="flagship-why">Both sides of the classroom, one system.</h2>
        <div><p>{p.why}</p><p>{p.built}</p></div>
      </section>

      <section className="world-section" aria-labelledby="flagship-products">
        <h2 id="flagship-products">Three products that work together.</h2>
        <div className="flagship-products">
          {f.products.map((product, i) => (
            <article key={product.name}>
              <Screen id={p.id} shot={product} sizes={i ? "(max-width: 760px) 90vw, 540px" : "(max-width: 760px) 90vw, 660px"} />
              <div>
                <h3>{product.name}</h3>
                <p className="flagship-audience">{product.audience}</p>
                <p>{product.copy}</p>
                <p className="flagship-state">{product.state}</p>
                {product.link && <External {...product.link} />}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="world-section" aria-labelledby="flagship-capabilities">
        <h2 id="flagship-capabilities">What’s under it.</h2>
        <ul className="flagship-capabilities">
          {f.capabilities.map((c) => (
            <li key={c.title}><h3>{c.title}</h3><p>{c.copy}</p><External {...c.source} /></li>
          ))}
        </ul>
      </section>

      <section className="world-section flagship-lessons" aria-label="Challenge and lesson">
        <div><h2>The difficult part</h2><p>{p.challenge}</p></div>
        <div><h2>What I learned</h2><p>{p.learned}</p></div>
      </section>

      <section className="world-section flagship-work" aria-labelledby="flagship-contribution">
        <div>
          <h2 id="flagship-contribution">What I built.</h2>
          <ul>{f.contributions.map((c) => <li key={c}>{c}</li>)}</ul>
          <p className="flagship-note">{f.credit}</p>
        </div>
        <div className="flagship-stack">
          <h2>Built with</h2>
          <dl>
            {f.stack.map((group) => (
              <div key={group.name}><dt>{group.name}</dt><dd className="tech-tags">{group.items.map((t) => <span key={t}>{t}</span>)}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="world-section" aria-labelledby="flagship-screens">
        <h2 id="flagship-screens">A closer look.</h2>
        <div className="flagship-screens">
          {f.screens.map((s) => (
            <figure key={s.image} data-phone={s.phone || undefined}>
              {s.phone
                ? <a href={`/media/${p.id}/${s.image}.webp`} target="_blank" rel="noreferrer" className="flagship-frame" aria-label={`Open full screenshot: ${s.alt}`}><img src={`/media/${p.id}/${s.image}.webp`} alt={s.alt} width={390} height={844} loading="lazy" decoding="async" /></a>
                : <Screen id={p.id} shot={s} sizes="(max-width: 760px) 90vw, 640px" />}
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
        {p.previewNote && <p className="flagship-note">{p.previewNote}</p>}
        <a href="/work" className="world-text-link">← Back to all work</a>
      </section>
    </article>
  );
}
