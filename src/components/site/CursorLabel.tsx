import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * On mouse devices, a round label follows the pointer over anything marked `data-cursor="View"`.
 * It only adds a hint; the real cursor and every click target stay as they are.
 */
export function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      const target = e.target instanceof Element ? e.target.closest("[data-cursor]") : null;
      setLabel(target?.getAttribute("data-cursor") ?? "");
    };
    const hide = () => setLabel("");
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", hide, { passive: true });
    document.addEventListener("mouseleave", hide);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", hide);
      document.removeEventListener("mouseleave", hide);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[65] hidden lg:block">
      <span
        className={cn(
          "flex size-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-primary-foreground transition-[scale,opacity] duration-300 ease-out",
          label ? "scale-100 opacity-100" : "scale-0 opacity-0",
        )}
      >
        {label}
      </span>
    </div>
  );
}
