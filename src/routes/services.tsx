import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEnquiry } from "@/components/site/EnquiryDialog";
import { PageHero } from "@/components/site/PageHero";
import { ProjectCard } from "@/components/site/ProjectIndex";
import { Reveal } from "@/components/site/Reveal";
import { INFRA_WORKS, SERVICES } from "@/lib/company";
import { getProject, type Project } from "@/lib/projects";

const TITLE = "What we do — Chavala Ventures";
const DESCRIPTION =
  "Residential, commercial and infrastructure development by Chavala Ventures in Hyderabad: villas and apartments, offices and IT parks, interiors and renovations.";

export const Route = createFileRoute("/services")({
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
  component: ServicesPage,
});

function ServicesPage() {
  const enquiry = useEnquiry();

  return (
    <>
      <PageHero
        eyebrow="What we do"
        title={
          <>
            Spaces to live in, work in and build a <em>city</em> on.
          </>
        }
      >
        <nav aria-label="Services" className="flex flex-wrap gap-x-6 gap-y-2">
          {SERVICES.map((s, i) => (
            <a key={s.slug} href={`#${s.slug}`} className="link-line pb-1 text-sm text-foreground/85">
              <span className="mr-2 text-[0.66rem] tabular-nums tracking-[0.2em] text-muted-foreground">0{i + 1}</span>
              {s.title}
            </a>
          ))}
        </nav>
      </PageHero>

      {SERVICES.map((s, i) => {
        const projects = s.projects
          .map((slug) => getProject(slug))
          .filter((p): p is Project => p !== undefined);
        return (
          <section
            key={s.slug}
            id={s.slug}
            className="scroll-mt-20 border-b border-border odd:bg-surface-deep"
          >
            <div className="mx-auto max-w-[96rem] px-5 py-20 lg:px-10 lg:py-32">
              <div className="grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)_minmax(0,1fr)] lg:gap-0">
                <p className="display text-7xl text-primary lg:text-8xl">0{i + 1}</p>
                <Reveal className="lg:pr-16">
                  <h2 className="text-5xl sm:text-6xl lg:text-7xl">{s.title}</h2>
                  <p className="display mt-8 text-3xl italic text-primary">“{s.quote}”</p>
                  <p className="mt-5 max-w-lg leading-relaxed text-muted-foreground">{s.text}</p>
                  <Button size="lg" className="mt-8" onClick={() => enquiry.open()}>
                    Talk to us about {s.title.split(" ")[0]?.toLowerCase()} work
                  </Button>
                </Reveal>
                <Reveal delay={120}>
                  <img
                    src={s.image}
                    alt={s.title}
                    loading={i === 0 ? "eager" : "lazy"}
                    width={1600}
                    height={1100}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </Reveal>
              </div>

              {projects.length > 0 && (
                <div className="mt-16 lg:mt-24">
                  <p className="eyebrow border-t border-border pt-5">{s.title.split(" ")[0]} projects</p>
                  <div className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-x-6 lg:gap-y-14 lg:overflow-visible lg:px-0">
                    {projects.map((p) => (
                      <div key={p.slug} className="w-[74vw] shrink-0 snap-start sm:w-[22rem] lg:w-auto">
                        <ProjectCard project={p} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {s.slug === "infrastructure" && (
                <ol className="mt-16 grid gap-12 border-t border-border pt-10 lg:mt-24 lg:grid-cols-3 lg:gap-8">
                  {INFRA_WORKS.map((w, n) => (
                    <li key={w.title}>
                      <Reveal delay={n * 100}>
                        <div className="group overflow-hidden">
                          <img
                            src={w.image}
                            alt={`${w.title}: ${w.client}`}
                            loading="lazy"
                            width={800}
                            height={600}
                            className="aspect-[4/3] w-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
                          />
                        </div>
                        <h3 className="mt-5 text-4xl">{w.title}</h3>
                        <p className="eyebrow mt-2">{w.client}</p>
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{w.text}</p>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </section>
        );
      })}

      <section className="mx-auto max-w-[96rem] px-5 py-20 lg:px-10 lg:py-28">
        <Link to="/projects" className="group grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6 border-b border-border pb-8">
          <span className="display text-5xl transition-colors group-hover:text-primary sm:text-7xl lg:text-8xl">
            See everything we have built
          </span>
          <ArrowUpRight strokeWidth={1} className="size-12 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary lg:size-20" />
        </Link>
      </section>
    </>
  );
}
