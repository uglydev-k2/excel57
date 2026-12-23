"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** How far along each scroll-driven piece is, from its box and the window height. */
const progress: Record<string, (r: DOMRect, vh: number) => number> = {
  hero: (r) => -r.top / (r.height * 0.9),
  facts: (r, vh) => (vh - r.top) / (vh * 0.6),
  road: (r, vh) => (vh * 0.85 - r.top) / (vh * 0.65),
  // On a vertical road the car stays level with the reader.
  roadv: (r, vh) => (vh * 0.58 - r.top) / r.height,
  quote: (r, vh) => (vh * 0.88 - r.top) / (r.height + vh * 0.3),
};

/** Things that arrive once, when they come into view. */
const arrivals: [string, string][] = [
  ["main h2:not(.sign h2)", "from-left"],
  [".points > div, .checklist li, .plain-list li, .faq details, .contact-ways > div, .road li > div", "from-right"],
  [".sign.call, .caution > svg", "stand-up"],
  [".report dl > div", "fill-in"],
  [".report .stamp", "stamp-down"],
];

export function Motion() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver((entries) => {
      let n = 0;
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        const el = e.target as HTMLElement;
        el.style.setProperty("--delay", `${Math.min(n++, 8) * 60}ms`);
        el.classList.add("arrived");
        io.unobserve(el);
      }
    }, { rootMargin: "0px 0px -8% 0px" });
    const waiting: HTMLElement[] = [];
    for (const [selector, kind] of arrivals) {
      document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
        // Anything already on screen stays put, so nothing flashes.
        if (el.getBoundingClientRect().top < innerHeight * 0.92) return;
        el.classList.add("arrive", kind);
        waiting.push(el);
        io.observe(el);
      });
    }

    const wide = matchMedia("(min-width: 861px)");
    const items = [...document.querySelectorAll<HTMLElement>("[data-drive]")].map((el) => ({
      el, now: -1, steps: [...el.querySelectorAll<HTMLElement>(".painted")], words: [...el.querySelectorAll<HTMLElement>(".word")],
    }));
    let frame = 0, last = 0;
    const tick = (t: number) => {
      const ease = 1 - Math.exp(-Math.min(50, t - last || 16) / 90);
      last = t;
      let moving = false;
      const boxes = items.map((i) => i.el.getBoundingClientRect());
      items.forEach((it, i) => {
        let kind = it.el.dataset.drive!;
        if (kind === "road" && !wide.matches) kind = "roadv";
        const goal = clamp(progress[kind](boxes[i], innerHeight));
        const next = it.now < 0 || Math.abs(goal - it.now) < 0.001 ? goal : it.now + (goal - it.now) * ease;
        if (next !== goal) moving = true;
        if (next === it.now) return;
        it.now = next;
        it.el.style.setProperty("--p", next.toFixed(4));
        it.steps.forEach((s, n) => s.classList.toggle("passed", next > n / it.steps.length + 0.02));
        it.words.forEach((w, n) => w.classList.toggle("read", next * 1.02 > n / it.words.length));
      });
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => { if (!frame) { last = 0; frame = requestAnimationFrame(tick); } };
    items.forEach((i) => i.el.classList.add("driven"));
    wake();
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", wake);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", wake);
      removeEventListener("resize", wake);
      waiting.forEach((el) => el.classList.remove("arrive", "arrived"));
    };
  }, [path]);
  return null;
}
