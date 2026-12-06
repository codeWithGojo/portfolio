import { useEffect, useRef, useState, type CSSProperties } from "react";
import ResponsiveImage from "./ResponsiveImage";
import { projects } from "../projects";
import { shortName } from "./Shared";

/**
 * Every project on one slowly turning ring. The cards stay real links in reading order,
 * so keyboard and screen-reader visitors get a plain list; focusing a card turns it to the front.
 * Auto-spin pauses on hover, focus, drag, when off-screen, when the tab is hidden, and with reduced motion.
 */
const DEG_PER_SECOND = 7;

export default function ProjectOrbit() {
  const stage = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLUListElement>(null);
  const angle = useRef(0);
  const target = useRef<number | null>(null);
  const velocity = useRef(0);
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
    let raf = 0;
    let last = performance.now();
    let visible = false;
    let hovered = false;
    let focused = false;
    let drag: { x: number; start: number; moved: boolean } | null = null;

    const size = () => {
      const card = parseFloat(getComputedStyle(el).getPropertyValue("--orbit-card")) || 220;
      const radius = Math.round((card * 1.12 * count) / (2 * Math.PI));
      el.style.setProperty("--orbit-radius", `${radius}px`);
    };

    const paint = () => {
      list.style.transform = `translateZ(calc(var(--orbit-radius) * -1)) rotateY(${angle.current.toFixed(2)}deg)`;
      items.forEach((item, i) => {
        const facing = Math.cos(((i * step + angle.current) * Math.PI) / 180);
        // Cards turned away are hidden outright: their mirrored backs read as noise.
        item.style.opacity = facing < -0.05 ? "0" : (0.2 + 0.8 * Math.max(0, facing) ** 1.4).toFixed(3);
        item.toggleAttribute("data-back", facing < 0.15);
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
      } else if (playing && !reduced && !hovered && !focused && !drag) {
        angle.current -= DEG_PER_SECOND * dt;
      }
      paint();
      raf = visible && !document.hidden ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!raf && visible && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } };

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); }, { rootMargin: "80px" });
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

    size();
    paint();
    window.addEventListener("resize", size);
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
      window.removeEventListener("resize", size);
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
  }, [count, step, playing, reduced]);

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
        <ul className="orbit-ring" ref={ring} style={{ "--orbit-step": `${step}deg` } as CSSProperties} aria-label="All projects">
          {projects.map((p, i) => (
            <li key={p.id} data-orbit-index={i} style={{ "--i": i } as CSSProperties}>
              <a href={`/work/${p.id}`} className="orbit-card" draggable={false}>
                <span className="orbit-float">
                  <span className="orbit-shot">
                    {p.image ? (
                      <ResponsiveImage src={p.image} alt="" loading="lazy" sizes="240px" width={p.imageWidth} height={p.imageHeight} draggable={false} />
                    ) : (
                      <span className="orbit-type" aria-hidden="true">{shortName(p)}</span>
                    )}
                  </span>
                  <span className="orbit-meta">
                    <strong>{shortName(p)}</strong>
                    <small>{p.tags[0]}</small>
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
