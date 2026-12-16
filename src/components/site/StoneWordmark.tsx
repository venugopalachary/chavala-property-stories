import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";

type Stone = { x: number; y: number; sx: number; sy: number; delay: number; shade: number };

/** A finite architectural reveal, not a continuously running particle engine. */
export function StoneWordmark() {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const accent = useRef<HTMLSpanElement>(null);
  const actions = useRef<{ replay: () => void; toggle: () => void } | null>(null);
  const [ready, setReady] = useState(false);
  const [phase, setPhase] = useState<"forming" | "paused" | "complete">("forming");

  useEffect(() => {
    const element = host.current;
    const surface = canvas.current;
    const context = surface?.getContext("2d");
    if (!element || !surface || !context) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stones: Stone[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let progress = 1;
    let lastTime = 0;
    let visible = false;
    let paused = false;
    let disposed = false;
    let started = false;
    let pointer = { x: -1000, y: -1000, strength: 0, active: false };
    let ink = "";
    let orange = "";

    const draw = (time: number) => {
      frame = 0;
      const delta = lastTime ? Math.min(time - lastTime, 40) : 16;
      lastTime = time;
      if (!paused) progress = Math.min(1, progress + delta / 2200);
      pointer.strength += ((pointer.active ? 1 : 0) - pointer.strength) * 0.14;
      context.clearRect(0, 0, width, height);
      for (const stone of stones) {
        const t = Math.max(0, Math.min(1, (progress - stone.delay) / (1 - stone.delay)));
        const ease = 1 - Math.pow(1 - t, 4);
        let x = stone.sx + (stone.x - stone.sx) * ease;
        let y = stone.sy + (stone.y - stone.sy) * ease;
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 85 && distance > 0 && !reduced.matches) {
          const force = Math.pow(1 - distance / 85, 2) * 32 * pointer.strength;
          x += dx / distance * force;
          y += dy / distance * force;
        }
        context.globalAlpha = (0.42 + stone.shade * 0.5) * Math.min(1, t * 4);
        context.fillStyle = stone.shade > 0.94 ? orange : ink;
        context.fillRect(x, y, 5.8, 3.8);
      }
      context.globalAlpha = 1;
      if (progress === 1 && !paused) setPhase("complete");
      if (visible && !paused && (progress < 1 || pointer.active || pointer.strength > 0.01)) {
        frame = requestAnimationFrame(draw);
      }
    };
    const schedule = () => {
      if (!frame && visible && !disposed) {
        lastTime = 0;
        frame = requestAnimationFrame(draw);
      }
    };
    const prepare = () => {
      width = element.clientWidth;
      height = Math.round(width * 0.235);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      surface.width = Math.round(width * ratio);
      surface.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const mask = document.createElement("canvas");
      mask.width = width;
      mask.height = height;
      const pen = mask.getContext("2d");
      if (!pen) return;
      const font = getComputedStyle(element).fontFamily;
      pen.font = `500 ${width * 0.245}px ${font}`;
      const measured = pen.measureText("Chavala").width;
      pen.font = `500 ${width * 0.245 * (width * 0.94 / measured)}px ${font}`;
      pen.textAlign = "center";
      pen.textBaseline = "middle";
      pen.fillText("Chavala", width / 2, height * 0.51);
      const pixels = pen.getImageData(0, 0, width, height).data;
      ink = getComputedStyle(element).color;
      orange = accent.current ? getComputedStyle(accent.current).color : ink;
      stones = [];
      for (let y = 0; y < height; y += 5) {
        for (let x = (Math.floor(y / 5) % 2) * 3; x < width; x += 7) {
          if ((pixels[(y * width + x) * 4 + 3] ?? 0) < 110) continue;
          const seed = ((x * 73 + y * 151) % 997) / 997;
          stones.push({ x, y, sx: x + (seed - 0.5) * width * 0.65, sy: height + 20 + seed * height,
            delay: (x / width) * 0.3 + seed * 0.16, shade: seed });
        }
      }
      setReady(true);
      schedule();
    };
    const replay = () => {
      if (reduced.matches) { progress = 1; setPhase("complete"); schedule(); return; }
      progress = 0;
      paused = false;
      setPhase("forming");
      schedule();
    };
    actions.current = { replay, toggle: () => {
      paused = !paused;
      setPhase(paused ? "paused" : "forming");
      if (paused) { cancelAnimationFrame(frame); frame = 0; } else schedule();
    } };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      if (visible) {
        if (!started) { started = true; replay(); }
        schedule();
      } else { cancelAnimationFrame(frame); frame = 0; }
    }, { threshold: 0.25 });
    observer.observe(element);
    const resize = new ResizeObserver(prepare);
    resize.observe(element);
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || paused || reduced.matches) return;
      const bounds = element.getBoundingClientRect();
      pointer = { x: event.clientX - bounds.left, y: event.clientY - bounds.top, strength: pointer.strength, active: true };
      schedule();
    };
    const leave = () => { pointer.active = false; schedule(); };
    const motion = () => {
      if (reduced.matches) { progress = 1; paused = false; pointer.active = false; pointer.strength = 0; setPhase("complete"); }
      schedule();
    };
    element.addEventListener("pointermove", move);
    element.addEventListener("pointerleave", leave);
    reduced.addEventListener("change", motion);
    void document.fonts.ready.then(() => { if (!disposed) prepare(); });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect(); resize.disconnect();
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", leave);
      reduced.removeEventListener("change", motion);
      actions.current = null;
    };
  }, []);

  return (
    <div className="mt-16 lg:mt-20">
      <div className="flex items-center justify-between gap-4">
        <p className="eyebrow text-muted-foreground">Built on trust. Stone by stone.</p>
        <button type="button" className="inline-flex shrink-0 items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary motion-reduce:hidden"
          onClick={() => phase === "complete" ? actions.current?.replay() : actions.current?.toggle()}>
          {phase === "complete" ? <RotateCcw className="size-3.5" /> : phase === "paused" ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
          {phase === "complete" ? "Replay stone formation" : phase === "paused" ? "Resume stone formation" : "Pause stone formation"}
        </button>
      </div>
      <div ref={host} data-testid="stone-wordmark" data-ready={ready} data-phase={phase} className="display relative mt-6 aspect-[1/0.235] text-muted-foreground">
        <span ref={accent} className="hidden text-primary" aria-hidden="true" />
        <p aria-hidden="true" className={`absolute inset-0 flex items-center justify-center text-[22vw] leading-none text-foreground/20 ${ready ? "invisible" : ""}`}>Chavala</p>
        <canvas ref={canvas} role="img" aria-label="Chavala, formed from architectural stone particles" className="absolute inset-0 size-full" />
      </div>
    </div>
  );
}