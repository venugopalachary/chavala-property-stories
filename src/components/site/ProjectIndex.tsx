import { useRef, useState, type MouseEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

export function StatusBadge({ status }: { status: Project["status"] }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-widest",
        status === "Ongoing"
          ? "border-primary bg-primary text-primary-foreground"
          : "border-border bg-background/70 text-foreground/80 backdrop-blur-sm",
      )}
    >
      {status === "Ongoing" && <span className="size-1.5 rounded-full bg-primary-foreground" />}
      {status}
    </span>
  );
}

export function ProjectCard({ project, eager = false }: { project: Project; eager?: boolean }) {
  return (
    <Link
      to="/projects/$slug"
      params={{ slug: project.slug }}
      className="group relative block overflow-hidden rounded-lg bg-card"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={project.image}
          alt={`${project.name}, ${project.area}`}
          loading={eager ? "eager" : "lazy"}
          width={800}
          height={600}
          className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="absolute left-3 top-3">
        <StatusBadge status={project.status} />
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-3 p-5">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">
            {project.type} · {project.area}
          </p>
          <h3 className="mt-1.5 truncate text-2xl">{project.name}</h3>
        </div>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-border transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
    </Link>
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
    const x = Math.min(Math.max(e.clientX - rect.left + 28, 0), rect.width - 380);
    const y = e.clientY - rect.top - 130;
    preview.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:hidden">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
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
                  "grid grid-cols-[4rem_minmax(0,1fr)_14rem_9rem_3rem] items-center gap-6 py-6 transition-opacity duration-300",
                  active !== null && active !== i && "opacity-35",
                )}
              >
                <span className="text-xs tabular-nums text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "truncate font-display text-5xl transition-[transform,color] duration-300 xl:text-6xl",
                    active === i && "translate-x-3 text-primary",
                  )}
                >
                  {p.name}
                </span>
                <span className="text-sm text-muted-foreground">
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
            "pointer-events-none absolute left-0 top-0 z-10 h-[260px] w-[360px] overflow-hidden rounded-lg shadow-lift transition-opacity duration-300",
            active === null ? "opacity-0" : "opacity-100",
          )}
        >
          {projects.map((p, i) => (
            <img
              key={p.slug}
              src={p.image}
              alt=""
              loading="lazy"
              width={360}
              height={260}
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
