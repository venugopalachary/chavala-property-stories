import { useEffect, useRef, useState } from "react";

const FOUNDED = 1984;
const SEEN_KEY = "cv-intro";
export const REPLAY_EVENT = "cv-intro-replay";

/**
 * First-visit curtain: the year counts up from 1984 while the page loads behind it, then lifts.
 * Shown once per browser session; returning visitors never see it (script in __root.tsx).
 */
export function Intro() {
  const [run, setRun] = useState(0);
  const [done, setDone] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [year, setYear] = useState(FOUNDED);
  const [pct, setPct] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const replay = () => {
      window.scrollTo({ top: 0 });
      delete document.documentElement.dataset["intro"];
      setDone(false);
      setLeaving(false);
      setRun((n) => n + 1);
    };
    window.addEventListener(REPLAY_EVENT, replay);
    return () => window.removeEventListener(REPLAY_EVENT, replay);
  }, []);

  useEffect(() => {
    if (document.documentElement.dataset["intro"] === "seen") {
      setDone(true);
      return;
    }
    const target = new Date().getFullYear();
    const start = performance.now();
    const duration = 1900;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setYear(Math.round(FOUNDED + (target - FOUNDED) * eased));
      setPct(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }
      timers.current.push(
        window.setTimeout(() => setLeaving(true), 250),
        window.setTimeout(() => {
          setDone(true);
          document.documentElement.dataset["intro"] = "seen";
          try {
            sessionStorage.setItem(SEEN_KEY, "1");
          } catch {
            // Private mode: the intro simply shows again next time.
          }
        }, 1250),
      );
    };
    setYear(FOUNDED);
    setPct(0);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      timers.current.forEach((id) => window.clearTimeout(id));
      timers.current = [];
    };
  }, [run]);

  if (done) return null;

  return (
    <div
      className="intro on-dark fixed inset-0 z-[80] flex flex-col justify-between bg-surface-deep px-5 py-6 transition-transform duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] lg:px-10 lg:py-9"
      style={{ transform: leaving ? "translateY(-100%)" : "none" }}
      aria-hidden="true"
    >
      <div className="flex items-start justify-between">
        <p className="eyebrow">Chavala Ventures</p>
        <p className="eyebrow text-right">
          17°23′N 78°29′E
          <br />
          Hyderabad
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end">
        <div>
          <p className="eyebrow">Building since</p>
          <p className="display mt-2 text-[28vw] leading-[0.8] tabular-nums sm:text-[22vw] lg:text-[15rem]">
            {year}
          </p>
        </div>
        <div>
          <div className="flex items-baseline justify-between">
            <p className="eyebrow">Laying foundations…</p>
            <p className="display text-3xl tabular-nums">{pct}%</p>
          </div>
          <div className="mt-3 h-px bg-border">
            <div
              className="h-px origin-left bg-primary"
              style={{ transform: `scaleX(${pct / 100})` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
