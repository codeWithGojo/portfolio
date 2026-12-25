import { useEffect, useRef, useState, type CSSProperties } from "react";
import ResponsiveImage from "./ResponsiveImage";
import { projects } from "../projects";
import { shortName } from "./Shared";

/**
 * Every project on one slowly turning ring. The cards stay real links in reading order,
 * so keyboard and screen-reader visitors get a plain list; focusing a card turns it to the front.
 * The flagship project steps forward in a gold frame as it reaches the front, and light crosses that frame as it turns.
 * Auto-spin pauses on hover, focus, drag, when off-screen, when the tab is hidden, and with reduced motion.
 */
const DEG_PER_SECOND = 7;
/** The ring waits this long, once it is properly on screen, so the flagship is seen before the first turn. */
const OPENING_HOLD_MS = 1600;

export default function ProjectOrbit() {
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLUListElement>(null);
  const angle = useRef(0);
  const target = useRef<number | null>(null);
  const velocity = useRef(0);
  const introduced = useRef(false);
  const [playing, setPlaying] = useState(true);
  const [reduced, setReduced] = useState(false);
  const count = projects.length;
  const step = 360 / count;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = stage.current;
    const list = ring.current;
    if (!el || !list) return;
    const items = Array.from(list.children) as HTMLElement[];
    const sheens = items.map((item) => item.querySelector<HTMLElement>(".orbit-sheen"));
    let raf = 0;
    let last = performance.now();
    let visible = false;
    let spinFrom = Infinity;
    let hovered = false;
    let focused = false;
    let drag: { x: number; start: number; moved: boolean } | null = null;

    const paint = () => {
      list.style.transform = `translateZ(calc(var(--orbit-radius) * -1)) rotateY(${angle.current.toFixed(2)}deg)`;
      items.forEach((item, i) => {
        const turn = ((i * step + angle.current) * Math.PI) / 180;
        const facing = Math.cos(turn);
        // Cards turned away are hidden outright: their mirrored backs read as noise.
        item.style.opacity = facing < -0.05 ? "0" : (0.2 + 0.8 * Math.max(0, facing) ** 1.4).toFixed(3);
        item.toggleAttribute("data-back", facing < 0.15);
        const sheen = sheens[i];
        if (sheen && facing > -0.05) {
          // The highlight slides along the gold rim with the card's angle, the way light moves over real metal.
          sheen.style.transform = `translateX(${(Math.sin(turn) * 130).toFixed(1)}%)`;
          // It steps out of the ring only near the front: further round, a raised card would cover its neighbour.
          const near = Math.min(1, Math.max(0, (facing - 0.9) / 0.09));
          item.style.setProperty("--lift", (near * near * (3 - 2 * near)).toFixed(3));
        }
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(64, now - last) / 1000;
      last = now;
      if (target.current !== null) {
        const diff = target.current - angle.current;
        angle.current += diff * Math.min(1, dt * 7);
        if (Math.abs(diff) < 0.05) { angle.current = target.current; target.current = null; }
      } else if (!drag && Math.abs(velocity.current) > 0.01) {
        angle.current += velocity.current;
        velocity.current *= 0.94;
      } else if (now > spinFrom && playing && !reduced && !hovered && !focused && !drag) {
        angle.current -= DEG_PER_SECOND * dt;
      }
      paint();
      raf = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (spinFrom === Infinity && entry.intersectionRatio >= 0.6) spinFrom = performance.now() + (introduced.current ? 0 : OPENING_HOLD_MS);
      if (spinFrom !== Infinity) introduced.current = true;
      wake();
    }, { rootMargin: "80px", threshold: [0, 0.6] });
    observer.observe(el);

    const enter = () => { hovered = true; };
    const leave = () => { hovered = false; };
    const focusIn = (e: FocusEvent) => {
      focused = true;
      const item = (e.target as Element).closest<HTMLElement>("[data-orbit-index]");
      if (!item) return;
      const i = Number(item.dataset.orbitIndex);
      // Turn the shortest way round so the focused card faces the visitor.
      const desired = -i * step;
      const turns = Math.round((angle.current - desired) / 360);
      target.current = desired + turns * 360;
      wake();
    };
    const focusOut = () => { focused = false; };
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      drag = { x: e.clientX, start: angle.current, moved: false };
      velocity.current = 0;
      target.current = null;
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 6 && !drag.moved) { drag.moved = true; el.setPointerCapture(e.pointerId); el.dataset.dragging = ""; }
      if (!drag.moved) return;
      const next = drag.start + dx * 0.28;
      velocity.current = next - angle.current;
      angle.current = next;
      wake();
    };
    const up = () => {
      if (drag?.moved) {
        // Swallow the click that ends a drag so a spin never opens a project by accident.
        const block = (e: Event) => { e.preventDefault(); e.stopPropagation(); };
        el.addEventListener("click", block, { capture: true, once: true });
        setTimeout(() => el.removeEventListener("click", block, { capture: true }), 0);
      }
      drag = null;
      delete el.dataset.dragging;
    };

    paint();
    document.addEventListener("visibilitychange", wake);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", focusIn);
    el.addEventListener("focusout", focusOut);
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      document.removeEventListener("visibilitychange", wake);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", focusIn);
      el.removeEventListener("focusout", focusOut);
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
    };
  }, [step, playing, reduced]);

  const nudge = (direction: 1 | -1) => {
    const base = target.current ?? angle.current;
    target.current = Math.round((base + direction * step) / step) * step;
    velocity.current = 0; // the frame loop keeps running while the ring is on screen and eases to the target
  };

  return (
    <section className="project-orbit world-section" aria-labelledby="orbit-title">
      <div className="orbit-head">
        <div>
          <p className="world-label">The orbit / {count} projects</p>
          <h2 id="orbit-title">Everything I’ve built, in one turn.</h2>
        </div>
        <div className="orbit-controls">
          <p>Drag to spin. Hover to hold it still. Pick any card to open the story behind it.</p>
          <div>
            <button type="button" onClick={() => nudge(1)} aria-label="Turn to the previous project">←</button>
            <button type="button" onClick={() => setPlaying((p) => !p)} aria-pressed={!playing} disabled={reduced} title={reduced ? "Paused because your device prefers reduced motion" : undefined}>
              {playing && !reduced ? "Pause" : "Play"}
            </button>
            <button type="button" onClick={() => nudge(-1)} aria-label="Turn to the next project">→</button>
          </div>
        </div>
      </div>
      <div className="orbit-stage" ref={stage}>
        <ul className="orbit-ring" ref={ring} style={{ "--orbit-step": `${step}deg`, "--orbit-count": count } as CSSProperties} aria-label="All projects">
          {projects.map((p, i) => (
            <li key={p.id} data-orbit-index={i} data-flagship={p.flagship ? "" : undefined} style={{ "--i": i } as CSSProperties}>
              <a href={`/work/${p.id}`} className="orbit-card" draggable={false}>
                <span className="orbit-float">
                  <span className="orbit-shot">
                    {p.flagship && <span className="orbit-sheen" aria-hidden="true" />}
                    {p.image ? (
                      <ResponsiveImage src={p.image} alt="" loading="lazy" sizes="240px" width={p.imageWidth} height={p.imageHeight} draggable={false} />
                    ) : (
                      <span className="orbit-type" aria-hidden="true">{shortName(p)}</span>
                    )}
                  </span>
                  <span className="orbit-meta">
                    {p.flagship && <img className="orbit-icon" src={p.flagship.icon} alt="" width={26} height={26} draggable={false} />}
                    <strong>{shortName(p)}</strong>
                    {p.flagship ? <span className="flagship-mark">Flagship</span> : <small>{p.tags[0]}</small>}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
