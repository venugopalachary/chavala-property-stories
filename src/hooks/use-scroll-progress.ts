import { useEffect, useRef } from "react";

/**
 * Writes an element's scroll progress (0 to 1) to its `--p` CSS variable, so children can
 * animate with calc(var(--p)) without re-rendering.
 * - "pin": progress through a tall section whose inner part is sticky.
 * - "enter": progress as the element travels up through the viewport.
 */
export function useScrollProgress<T extends HTMLElement>(
  mode: "pin" | "enter",
  onProgress?: (p: number) => void,
) {
  const ref = useRef<T>(null);
  const cb = useRef(onProgress);
  cb.current = onProgress;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (mode === "enter" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p: number;
      if (mode === "pin") {
        const total = r.height - vh;
        p = total > 0 ? -r.top / total : 0;
      } else {
        p = (vh * 0.82 - r.top) / (r.height + vh * 0.3);
      }
      p = Math.min(1, Math.max(0, p));
      el.style.setProperty("--p", p.toFixed(4));
      cb.current?.(p);
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancelAnimationFrame(raf);
    };
  }, [mode]);

  return ref;
}
