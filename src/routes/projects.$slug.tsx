import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Check, Download, MapPin, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { WhatsAppIcon } from "@/components/site/icons";
import { ProjectCard, StatusBadge } from "@/components/site/ProjectIndex";
import { Reveal } from "@/components/site/Reveal";
import { getProject, PROJECTS } from "@/lib/projects";
import { mapsLink, projectWhatsappMessage, SITE, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { slug: project.slug, name: project.name, summary: project.summary };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Project — Chavala Ventures" }, { name: "robots", content: "noindex" }] };
    }
    const title = `${loaderData.name} — Chavala Ventures`;
    return {
      meta: [
        { title },
        { name: "description", content: loaderData.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: loaderData.summary },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-5 py-48 text-center">
      <h1 className="text-5xl">Project not found</h1>
      <p className="mt-4 text-muted-foreground">This project may have moved.</p>
      <Button asChild size="lg" className="mt-8">
        <Link to="/projects">View all projects</Link>
      </Button>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-xl px-5 py-48 text-center">
      <h1 className="text-5xl">This project didn't load</h1>
      <Button asChild size="lg" className="mt-8">
        <Link to="/projects">View all projects</Link>
      </Button>
    </div>
  ),
  component: ProjectPage,
});

function ProjectPage() {
  const { slug } = Route.useLoaderData();
  const project = getProject(slug);
  if (!project) return null;
  const waHref = whatsappLink(projectWhatsappMessage(project.name));
  const others = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  return (
    <>
      <section className="relative isolate flex min-h-[78svh] flex-col justify-end overflow-hidden">
        <img
          src={project.image}
          alt={`${project.name}, ${project.area}`}
          fetchPriority="high"
          width={1600}
          height={900}
          className="animate-slow-zoom absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="scrim absolute inset-0 -z-10" />
        <div className="mx-auto w-full max-w-7xl px-5 pb-12 pt-40 lg:px-8 lg:pb-16">
          <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-foreground/80 hover:text-primary">
            <ArrowLeft className="size-4" /> All projects
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <StatusBadge status={project.status} />
            <span className="text-xs uppercase tracking-widest text-foreground/80">
              {project.type} · {project.area}
            </span>
          </div>
          <h1 className="mt-4 text-5xl leading-[1.02] sm:text-7xl lg:text-8xl">{project.name}</h1>
          {project.rera && (
            <p className="mt-4 text-sm text-foreground/80">TS RERA No. {project.rera}</p>
          )}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-16 lg:grid-cols-[minmax(0,1fr)_25rem] lg:gap-20 lg:px-8 lg:py-24">
        <div className="min-w-0">
          <Reveal>
            <p className="eyebrow">Overview</p>
            <p className="mt-5 font-display text-2xl leading-snug sm:text-3xl">{project.summary}</p>
            <p className="mt-6 leading-relaxed text-muted-foreground">{project.description}</p>
          </Reveal>

          <Reveal>
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border">
              {project.facts.map((f) => (
                <div key={f.label} className="bg-background p-5">
                  <dt className="text-xs uppercase tracking-widest text-muted-foreground">{f.label}</dt>
                  <dd className="mt-1.5 font-display text-xl sm:text-2xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {project.gallery.length > 0 && (
            <Reveal className="mt-16">
              <p className="eyebrow">Gallery</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {project.gallery.map((g, i) => (
                  <img
                    key={g.src}
                    src={g.src}
                    alt={g.alt}
                    loading="lazy"
                    width={800}
                    height={600}
                    className={`aspect-[4/3] w-full rounded-lg object-cover ${i === 0 ? "sm:col-span-2 sm:aspect-[16/9]" : ""}`}
                  />
                ))}
              </div>
            </Reveal>
          )}

          {project.features.map((group) => (
            <Reveal key={group.title} className="mt-16">
              <p className="eyebrow">{group.title}</p>
              <ul className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {group.items.map((item) => (
                  <li key={item} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-3 border-b border-border pb-4">
                    <Check className="mt-0.5 size-4 text-primary" /> {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}

          <Reveal className="mt-16">
            <p className="eyebrow">Location</p>
            <div className="mt-6 rounded-lg border border-border bg-card p-6">
              <p className="grid grid-cols-[auto_minmax(0,1fr)] gap-3">
                <MapPin className="mt-0.5 size-5 text-primary" /> {project.address}
              </p>
              <Button asChild variant="outline" className="mt-5">
                <a href={mapsLink(project.address)} target="_blank" rel="noopener noreferrer">
                  <Navigation /> Get directions
                </a>
              </Button>
            </div>
            {project.nearby.length > 0 && (
              <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                {project.nearby.map((n) => {
                  const [place, distance] = n.split(" – ");
                  return (
                    <li key={n} className="flex items-baseline justify-between gap-4 border-b border-border py-3.5 text-sm">
                      <span>{place}</span>
                      <span className="shrink-0 text-muted-foreground">{distance}</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </Reveal>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-lg border border-border bg-card p-6 sm:p-7">
            <h2 className="text-3xl">Interested in {project.name}?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Wish to get a call back from our team? Fill in your details.
            </p>
            <div className="mt-6">
              <EnquiryForm
                idPrefix="project"
                project={project.name}
                defaultInterest={project.category === "Commercial" ? "Commercial space" : "Home buyer"}
                compact
              />
            </div>
            <div className="mt-5 grid gap-3 border-t border-border pt-5">
              <Button asChild variant="outline">
                <a href={SITE.phoneHref}>
                  <Phone /> Call {SITE.whatsappDisplay}
                </a>
              </Button>
              {project.brochureUrl && (
                <Button asChild variant="outline">
                  <a href={project.brochureUrl} target="_blank" rel="noopener noreferrer">
                    <Download /> Download brochure
                  </a>
                </Button>
              )}
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 text-sm text-whatsapp hover:underline">
                <WhatsAppIcon className="size-4" /> Message us about {project.name}
              </a>
            </div>
          </div>
        </aside>
      </section>

      <section className="border-t border-border bg-surface-deep">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <h2 className="text-4xl">More from Chavala</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
