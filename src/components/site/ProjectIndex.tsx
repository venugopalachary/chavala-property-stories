import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

export function StatusBadge({ status }: { status: Project["status"] }) {
  return (
    <span className="inline-flex items-center gap-2 text-[0.66rem] font-medium uppercase tracking-[0.2em] text-foreground/85">
      <span
        className={cn(
          "size-1.5 rounded-full",
          status === "Ongoing" ? "animate-pulse bg-brand" : status === "Completed" ? "bg-primary" : "bg-muted-foreground",
        )}
      />
      {status}
    </span>
  );
}

export function ProjectCard({
  project,
  eager = false,
  index,
  tall = false,
}: {
  project: Project;
  eager?: boolean;
  index?: number;
  tall?: boolean;
}) {
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      data-cursor="View"
      className="group block"
    >
      <div className={cn("relative overflow-hidden bg-card", tall ? "aspect-[4/5]" : "aspect-[4/3]")}>
        <img
          src={project.image}
          alt={`${project.name}, ${project.area}`}
          loading={eager ? "eager" : "lazy"}
          width={1600}
          height={1200}
          className="size-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
        />
        <div className="on-dark absolute inset-x-0 top-0 flex items-start justify-between bg-linear-to-b from-surface-deep/70 to-transparent p-4">
          <StatusBadge status={project.status} />
          {index !== undefined && (
            <span className="text-[0.66rem] tabular-nums tracking-[0.2em] text-foreground/85">
              {String(index + 1).padStart(2, "0")}
            </span>
          )}
        </div>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 pt-4">
        <div className="min-w-0">
          <h3 className="truncate text-[1.9rem] transition-colors group-hover:text-primary">{project.name}</h3>
          <p className="eyebrow mt-2">
            {project.type} · {project.area}
          </p>
        </div>
        <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>
    </Link>
  );
}

/**
 * Projects as a film reel. On desktop the page pins and vertical scrolling drives the reel
 * sideways; on phones it is a normal swipeable row.
 */
export function ProjectReel({ projects, total }: { projects: Project[]; total: number }) {
  const sectionRef = useScrollProgress<HTMLElement>("pin");
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;
    const measure = () => {
      const dist = Math.max(0, track.scrollWidth - track.clientWidth);
      section.style.setProperty("--dist", String(dist));
      section.style.setProperty("--reel-h", `${window.innerHeight + dist}px`);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [sectionRef]);

  return (
    <section ref={sectionRef} className="relative lg:h-(--reel-h)" aria-label="Selected projects">
      <div className="flex flex-col justify-center py-20 lg:sticky lg:top-0 lg:h-svh lg:overflow-hidden lg:py-0">
        <div className="mx-auto mb-8 grid w-full max-w-[96rem] gap-4 px-5 lg:mb-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:px-10">
          <div>
            <p className="eyebrow">Projects · {String(total).padStart(2, "0")}</p>
            <h2 className="mt-3 max-w-3xl text-5xl sm:text-6xl lg:text-7xl">
              Each built with the utmost care and <em>expertise</em>.
            </h2>
          </div>
          <div className="hidden items-center gap-4 lg:flex">
            <span className="eyebrow">Keep scrolling</span>
            <span className="relative block h-px w-40 bg-border">
              <span
                className="absolute inset-0 origin-left bg-primary"
                style={{ transform: "scaleX(var(--p))" }}
              />
            </span>
          </div>
        </div>

        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 lg:snap-none lg:gap-6 lg:overflow-visible lg:px-10 lg:will-change-transform lg:translate-x-[calc(var(--p)*var(--dist)*-1px)]"
        >
          {projects.map((p, i) => (
            <div key={p.slug} className="w-[78vw] shrink-0 snap-center sm:w-[52vw] lg:w-[30vw] lg:max-w-[32rem]">
              <ProjectCard project={p} index={i} tall />
            </div>
          ))}
          <Link
            to="/projects"
            className="group flex aspect-[4/5] w-[78vw] shrink-0 snap-center flex-col justify-between border border-border p-6 transition-colors hover:border-primary sm:w-[52vw] lg:w-[30vw] lg:max-w-[32rem] lg:p-8"
          >
            <span className="eyebrow">Since 1984</span>
            <span>
              <span className="display block text-5xl lg:text-6xl">
                See all {total} projects
              </span>
              <span className="mt-6 flex size-14 items-center justify-center rounded-full border border-input transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                <ArrowRight className="size-5" />
              </span>
            </span>
          </Link>
          {/* Trailing space so the last card can reach the page margin. */}
          <div className="w-1 shrink-0" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

/** Large typographic project list; on desktop a photo follows the cursor over each name. */
export function ProjectIndex({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<number | null>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const wrap = wrapRef.current;
    const preview = previewRef.current;
    if (!wrap || !preview) return;
    const rect = wrap.getBoundingClientRect();
    const x = Math.min(Math.max(e.clientX - rect.left + 28, 0), rect.width - 420);
    const y = e.clientY - rect.top - 150;
    preview.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  return (
    <>
      <div className="grid gap-x-5 gap-y-12 sm:grid-cols-2 lg:hidden">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} eager={i < 2} />
        ))}
      </div>

      <div
        ref={wrapRef}
        onMouseMove={onMove}
        onMouseLeave={() => setActive(null)}
        className="relative hidden lg:block"
      >
        <ul className="border-t border-border">
          {projects.map((p, i) => (
            <li key={p.slug} className="border-b border-border">
              <Link
                to="/projects/$slug"
                params={{ slug: p.slug }}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={cn(
                  "grid grid-cols-[4rem_minmax(0,1fr)_15rem_9rem_3rem] items-center gap-6 py-5 transition-opacity duration-300",
                  active !== null && active !== i && "opacity-30",
                )}
              >
                <span className="text-[0.66rem] tabular-nums tracking-[0.2em] text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "display truncate text-6xl transition-[transform,color] duration-500 ease-[var(--ease-out-expo)] xl:text-7xl",
                    active === i && "translate-x-4 text-primary",
                  )}
                >
                  {p.name}
                </span>
                <span className="eyebrow">
                  {p.type} · {p.area}
                </span>
                <span>
                  <StatusBadge status={p.status} />
                </span>
                <ArrowUpRight
                  className={cn(
                    "size-6 justify-self-end transition-transform duration-300",
                    active === i && "-translate-y-1 translate-x-1 text-primary",
                  )}
                />
              </Link>
            </li>
          ))}
        </ul>

        <div
          ref={previewRef}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute left-0 top-0 z-10 h-[300px] w-[400px] overflow-hidden shadow-lift transition-[opacity,scale] duration-500 ease-[var(--ease-out-expo)]",
            active === null ? "scale-90 opacity-0" : "scale-100 opacity-100",
          )}
        >
          {projects.map((p, i) => (
            <img
              key={p.slug}
              src={p.image}
              alt=""
              loading="lazy"
              width={800}
              height={600}
              className={cn(
                "absolute inset-0 size-full object-cover transition-opacity duration-300",
                active === i ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
        </div>
      </div>
    </>
  );
}
