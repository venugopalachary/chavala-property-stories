import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ProjectCard } from "@/components/site/ProjectIndex";
import { Reveal } from "@/components/site/Reveal";
import { PROJECTS } from "@/lib/projects";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Ongoing", "Residential", "Commercial", "Hospitality"] as const;
type Filter = (typeof FILTERS)[number];

const TITLE = "Projects — Chavala Ventures";
const DESCRIPTION =
  "Ongoing and completed villas, apartments, commercial buildings and resorts by Chavala Ventures across Hyderabad and Secunderabad.";

export const Route = createFileRoute("/projects/")({
  validateSearch: (search: Record<string, unknown>): { show?: string } => {
    const show = search["show"];
    return typeof show === "string" && show ? { show } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const { show } = Route.useSearch();
  const active: Filter = FILTERS.find((f) => f === show) ?? "All";
  const list = PROJECTS.filter((p) =>
    active === "All" ? true : active === "Ongoing" ? p.status === "Ongoing" : p.category === active,
  );

  return (
    <>
      <PageHero eyebrow="Projects" title={<>Each built with the utmost care and <em className="text-primary">expertise</em>.</>}>
        <p>From our first apartments in Banjara Hills to urban villas in Kompally — explore what we have built, and what we are building now.</p>
      </PageHero>

      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2" role="tablist" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <Link
              key={f}
              to="/projects"
              search={f === "All" ? {} : { show: f }}
              resetScroll={false}
              role="tab"
              aria-selected={active === f}
              className={cn(
                "shrink-0 rounded-full border px-5 py-2.5 text-sm transition-colors",
                active === f
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
              )}
            >
              {f}
              <span className="ml-2 text-xs opacity-70">
                {
                  PROJECTS.filter((p) =>
                    f === "All" ? true : f === "Ongoing" ? p.status === "Ongoing" : p.category === f,
                  ).length
                }
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 3) * 80}>
              <ProjectCard project={p} eager={i < 3} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
