import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { ProjectIndex } from "@/components/site/ProjectIndex";
import { HERO_IMAGE_SECOND, PROJECTS } from "@/lib/projects";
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

const matches = (f: Filter) => (p: (typeof PROJECTS)[number]) =>
  f === "All" ? true : f === "Ongoing" ? p.status === "Ongoing" : p.category === f;

function ProjectsPage() {
  const { show } = Route.useSearch();
  const active: Filter = FILTERS.find((f) => f === show) ?? "All";
  const list = PROJECTS.filter(matches(active));

  return (
    <>
      <PageHero
        eyebrow="Projects"
        image={HERO_IMAGE_SECOND}
        title={
          <>
            So many dreams came <em>true</em>.
          </>
        }
      >
        <p>
          Explore our projects so far – each built with the utmost care and expertise, from our
          first apartments in Banjara Hills to urban villas in Kompally.
        </p>
      </PageHero>

      <section className="mx-auto max-w-[96rem] px-5 py-12 lg:px-10 lg:py-20">
        <div
          className="no-scrollbar -mx-5 flex gap-7 overflow-x-auto px-5 pb-1 lg:mx-0 lg:px-0"
          role="tablist"
          aria-label="Filter projects"
        >
          {FILTERS.map((f) => (
            <Link
              key={f}
              to="/projects"
              search={f === "All" ? {} : { show: f }}
              resetScroll={false}
              role="tab"
              aria-selected={active === f}
              className={cn(
                "display shrink-0 border-b pb-2 text-3xl transition-colors lg:text-4xl",
                active === f
                  ? "border-primary text-foreground"
                  : "border-transparent text-foreground/40 hover:text-foreground/80",
              )}
            >
              {f}
              <sup className="ml-1 font-sans text-[0.66rem] tracking-widest text-muted-foreground">
                {String(PROJECTS.filter(matches(f)).length).padStart(2, "0")}
              </sup>
            </Link>
          ))}
        </div>

        <div key={active} className="mt-12 animate-in fade-in-0 slide-in-from-bottom-2 duration-700 lg:mt-16">
          <ProjectIndex projects={list} />
        </div>
      </section>
    </>
  );
}
