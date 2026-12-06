import { useEffect } from "react";

/**
 * One delegated pointer listener drives every magnetic button and tilting card.
 * Fine pointers only, never with reduced motion, and nothing changes layout:
 * elements only receive CSS custom properties that the stylesheet turns into transforms.
 */
const MAGNET = ".world-button, [data-magnetic]";
const TILT = "[data-tilt]";
const MAX_PULL = 7; // px a button can drift toward the cursor
const MAX_TILT = 7; // degrees a card can lean

export default function MicroInteractions() {
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;

    const release = (el: HTMLElement | null, kind: "magnet" | "tilt") => {
      if (!el) return;
      if (kind === "magnet") { el.style.removeProperty("--magnet-x"); el.style.removeProperty("--magnet-y"); el.removeAttribute("data-magnet-active"); }
      else { el.style.removeProperty("--tilt-x"); el.style.removeProperty("--tilt-y"); el.removeAttribute("data-tilt-active"); }
    };

    const apply = () => {
      frame = 0;
      const event = last;
      if (!event) return;
      const target = event.target as Element | null;
      const nextMagnet = target?.closest?.<HTMLElement>(MAGNET) ?? null;
      const nextTilt = target?.closest?.<HTMLElement>(TILT) ?? null;
      if (nextMagnet !== magnet) { release(magnet, "magnet"); magnet = nextMagnet; }
      if (nextTilt !== tilt) { release(tilt, "tilt"); tilt = nextTilt; }
      if (magnet) {
        const r = magnet.getBoundingClientRect();
        const dx = (event.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const dy = (event.clientY - (r.top + r.height / 2)) / (r.height / 2);
        magnet.style.setProperty("--magnet-x", `${(dx * MAX_PULL).toFixed(2)}px`);
        magnet.style.setProperty("--magnet-y", `${(dy * MAX_PULL * 0.6).toFixed(2)}px`);
        magnet.setAttribute("data-magnet-active", "");
      }
      if (tilt) {
        const r = tilt.getBoundingClientRect();
        const px = (event.clientX - r.left) / r.width;
        const py = (event.clientY - r.top) / r.height;
        tilt.style.setProperty("--tilt-x", `${((0.5 - py) * MAX_TILT * 2).toFixed(2)}deg`);
        tilt.style.setProperty("--tilt-y", `${((px - 0.5) * MAX_TILT * 2).toFixed(2)}deg`);
        tilt.style.setProperty("--glare-x", `${(px * 100).toFixed(1)}%`);
        tilt.style.setProperty("--glare-y", `${(py * 100).toFixed(1)}%`);
        tilt.setAttribute("data-tilt-active", "");
      }
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !fine.matches || reduced.matches) return;
      last = event;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const reset = () => { release(magnet, "magnet"); release(tilt, "tilt"); magnet = tilt = null; };

    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", reset);
    window.addEventListener("blur", reset);
    reduced.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("mouseleave", reset);
      window.removeEventListener("blur", reset);
      reduced.removeEventListener("change", reset);
      reset();
    };
  }, []);
  return null;
}
