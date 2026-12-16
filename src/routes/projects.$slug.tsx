import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Download, Expand, Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { useEnquiry } from "@/components/site/EnquiryDialog";
import { Lightbox, type LightboxImage } from "@/components/site/Lightbox";
import { WhatsAppIcon } from "@/components/site/icons";
import { ProjectCard, StatusBadge } from "@/components/site/ProjectIndex";
import { Reveal } from "@/components/site/Reveal";
import { SiteBreadcrumbs } from "@/components/site/SiteBreadcrumbs";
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
    <div className="mx-auto max-w-xl px-5 py-56 text-center">
      <h1 className="text-5xl">Project not found</h1>
      <p className="mt-4 text-muted-foreground">This project may have moved.</p>
      <Button asChild size="lg" className="mt-8">
        <Link to="/projects">View all projects</Link>
      </Button>
    </div>
  ),
  errorComponent: () => (
    <div className="mx-auto max-w-xl px-5 py-56 text-center">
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
  const enquiry = useEnquiry();
  const [viewer, setViewer] = useState<{ set: "gallery" | "plans"; index: number } | null>(null);
  const project = getProject(slug);
  if (!project) return null;
  const waHref = whatsappLink(projectWhatsappMessage(project.name));
  const position = PROJECTS.findIndex((p) => p.slug === project.slug);
  const next = PROJECTS[(position + 1) % PROJECTS.length];
  const others = PROJECTS.filter((p) => p.slug !== project.slug && p.slug !== next?.slug).slice(0, 3);

  const galleryImages: LightboxImage[] = project.gallery.map((g) => ({ src: g.src, alt: g.alt, caption: g.alt }));
  const planImages: LightboxImage[] = (project.plans ?? []).map((p) => ({
    src: p.src,
    alt: `${project.name} floor plan: ${p.label}`,
    caption: p.label,
  }));
  const viewerImages = viewer?.set === "plans" ? planImages : galleryImages;

  return (
    <>
      <section data-dark-top="" className="on-dark relative isolate flex min-h-[88svh] flex-col justify-end overflow-hidden bg-surface-deep">
        <img
          src={project.image}
          alt={`${project.name}, ${project.area}`}
          fetchPriority="high"
          width={1600}
          height={900}
          className="animate-slow-zoom absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="scrim absolute inset-0 -z-10" />
        <div className="mx-auto w-full max-w-[96rem] px-5 pb-10 pt-40 lg:px-10 lg:pb-14">
          <SiteBreadcrumbs className="mb-6" />
          <Link to="/projects" className="link-line inline-flex items-center gap-2 pb-1 text-sm text-foreground/80">
            <ArrowLeft className="size-4" /> All projects
          </Link>
          <h1 className="mt-6 text-[3.6rem] leading-[0.9] sm:text-[5.5rem] lg:text-[9rem]">{project.name}</h1>
          <div className="mt-8 grid gap-6 border-t border-foreground/20 pt-5 sm:grid-cols-[repeat(3,minmax(0,auto))_minmax(0,1fr)] sm:gap-12">
            <div>
              <p className="eyebrow">Status</p>
              <p className="mt-2"><StatusBadge status={project.status} /></p>
            </div>
            <div>
              <p className="eyebrow">Type</p>
              <p className="mt-1.5 text-sm">{project.type}</p>
            </div>
            <div>
              <p className="eyebrow">Location</p>
              <p className="mt-1.5 text-sm">{project.area}, Hyderabad</p>
            </div>
            {project.rera && (
              <div className="sm:justify-self-end sm:text-right">
                <p className="eyebrow">TS RERA No.</p>
                <p className="mt-1.5 text-sm">{project.rera}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[96rem] gap-16 px-5 py-16 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-24 lg:px-10 lg:py-28">
        <div className="min-w-0">
          <Reveal>
            <p className="eyebrow">Overview</p>
            <p className="display mt-5 text-4xl leading-[1.04] sm:text-6xl">{project.summary}</p>
            <p className="mt-8 max-w-2xl leading-relaxed text-muted-foreground">{project.description}</p>
          </Reveal>

          <Reveal>
            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-border pt-8 lg:grid-cols-4">
              {project.facts.map((f) => (
                <div key={f.label}>
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className="display mt-2 text-3xl leading-none sm:text-4xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {project.gallery.length > 0 && (
            <Reveal className="mt-20">
              <div className="flex items-end justify-between gap-4">
                <p className="eyebrow">Our project gallery · {String(project.gallery.length).padStart(2, "0")}</p>
                <p className="eyebrow hidden sm:block">Tap a photo to enlarge</p>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                {project.gallery.map((g, i) => (
                  <button
                    key={g.src}
                    type="button"
                    data-cursor="Open"
                    aria-label={`Enlarge photo: ${g.alt}`}
                    onClick={() => setViewer({ set: "gallery", index: i })}
                    className={`group relative cursor-pointer overflow-hidden ${i === 0 ? "col-span-2 aspect-[16/9] lg:col-span-3" : "aspect-[4/3]"}`}
                  >
                    <img
                      src={g.src}
                      alt={g.alt}
                      loading="lazy"
                      width={1600}
                      height={1067}
                      className="size-full object-cover transition-transform duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.05]"
                    />
                  </button>
                ))}
              </div>
            </Reveal>
          )}

          {project.features.length > 0 && (
            <div className="mt-20 grid gap-12 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-3">
              {project.features.map((group, n) => (
                <Reveal key={group.title} delay={n * 80}>
                  <p className="eyebrow">{group.title}</p>
                  <ul className="mt-5">
                    {group.items.map((item) => (
                      <li key={item} className="display border-b border-border py-3 text-2xl">
                        {item}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          )}

          {project.plans && project.plans.length > 0 && (
            <Reveal className="mt-20">
              <p className="eyebrow">Plans · Click for a larger view</p>
              <ul className="mt-5 border-t border-border">
                {project.plans.map((plan, i) => (
                  <li key={plan.src} className="border-b border-border">
                    <button
                      type="button"
                      onClick={() => setViewer({ set: "plans", index: i })}
                      className="group grid w-full cursor-pointer grid-cols-[5rem_minmax(0,1fr)_auto] items-center gap-4 py-4 text-left sm:grid-cols-[7rem_minmax(0,1fr)_auto]"
                    >
                      <img
                        src={plan.src}
                        alt=""
                        loading="lazy"
                        width={1600}
                        height={1131}
                        className="aspect-[4/3] w-full bg-foreground object-cover"
                      />
                      <span className="min-w-0">
                        <span className="display block text-2xl transition-colors group-hover:text-primary sm:text-3xl">
                          {plan.label}
                        </span>
                        <span className="eyebrow mt-1.5 block">{plan.detail}</span>
                      </span>
                      <Expand strokeWidth={1.25} className="size-5 text-muted-foreground transition-colors group-hover:text-primary" />
                    </button>
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          <Reveal className="mt-20">
            <p className="eyebrow">Location</p>
            <a
              href={mapsLink(project.address)}
              target="_blank"
              rel="noopener noreferrer"
              className="display mt-5 block max-w-2xl text-3xl leading-[1.08] hover:text-primary sm:text-4xl"
            >
              {project.address}
            </a>
            <Button asChild variant="outline" className="mt-6">
              <a href={mapsLink(project.address)} target="_blank" rel="noopener noreferrer">
                <Navigation /> Get directions
              </a>
            </Button>
            {project.nearby.length > 0 && (
              <>
                <p className="eyebrow mt-12">Location advantage</p>
                <ul className="mt-4 grid gap-x-10 border-t border-border sm:grid-cols-2">
                  {project.nearby.map((n) => {
                    const [place, distance] = n.split(" – ");
                    return (
                      <li key={n} className="flex items-baseline justify-between gap-4 border-b border-border py-3.5 text-sm">
                        <span>{place}</span>
                        <span className="shrink-0 tabular-nums text-muted-foreground">{distance}</span>
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </Reveal>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="border border-border bg-card p-6 sm:p-8">
            <p className="eyebrow">Enquiry</p>
            <h2 className="mt-3 text-4xl">Interested in {project.name}?</h2>
            <p className="mt-3 text-sm text-muted-foreground">
              Wish to get a call back from our team? Fill in your details.
            </p>
            <div className="mt-7">
              <EnquiryForm
                idPrefix="project"
                project={project.name}
                defaultInterest={project.category === "Commercial" ? "Commercial space" : "Home buyer"}
                compact
              />
            </div>
            <div className="mt-6 grid gap-3 border-t border-border pt-6">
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

      {next && (
        <Link
          to="/projects/$slug"
          params={{ slug: next.slug }}
          data-cursor="Next"
          className="on-dark group relative isolate block overflow-hidden border-y border-border bg-surface-deep"
        >
          <img
            src={next.image}
            alt=""
            loading="lazy"
            width={1600}
            height={900}
            className="absolute inset-0 -z-10 size-full object-cover opacity-25 transition-[opacity,scale] duration-[1200ms] ease-[var(--ease-out-expo)] group-hover:scale-105 group-hover:opacity-45"
          />
          <div className="mx-auto grid max-w-[96rem] grid-cols-[minmax(0,1fr)_auto] items-end gap-6 px-5 py-20 lg:px-10 lg:py-32">
            <div>
              <p className="eyebrow">Next project</p>
              <p className="display mt-4 text-6xl sm:text-8xl lg:text-[9rem]">{next.name}</p>
            </div>
            <ArrowUpRight strokeWidth={1} className="size-12 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 lg:size-24" />
          </div>
        </Link>
      )}

      <section className="mx-auto max-w-[96rem] px-5 py-20 lg:px-10 lg:py-28">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
          <h2 className="text-5xl sm:text-6xl">More from Chavala</h2>
          <Button variant="outline" className="hidden sm:inline-flex" onClick={() => enquiry.open(project.name)}>
            Enquire about {project.name}
          </Button>
        </div>
        <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>

      <Lightbox
        images={viewerImages}
        index={viewer?.index ?? null}
        onIndex={(index) => setViewer(index === null || !viewer ? null : { set: viewer.set, index })}
      />
    </>
  );
}
