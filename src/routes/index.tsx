import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Building2, Home, Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { useEnquiry } from "@/components/site/EnquiryDialog";
import { WhatsAppIcon } from "@/components/site/icons";
import { ProjectIndex } from "@/components/site/ProjectIndex";
import { Counter, Reveal } from "@/components/site/Reveal";
import { Testimonials } from "@/components/site/Testimonials";
import { HERO_IMAGE, PROJECTS } from "@/lib/projects";
import { GENERAL_WHATSAPP_MESSAGE, projectWhatsappMessage, whatsappLink } from "@/lib/site";

const TITLE = "Chavala Ventures — Villas, Homes & Workspaces in Hyderabad";
const DESCRIPTION =
  "Explore Chavala Hedgewoods urban villas in Kompally and four decades of residential and commercial projects by Chavala Ventures, Hyderabad.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

const SERVICES = [
  {
    icon: Home,
    title: "Residential Development",
    text: "“Home is where the heart is.” With this understanding, we create living spaces tailored to client needs and requirements.",
  },
  {
    icon: Building2,
    title: "Commercial Development",
    text: "“First impression is the last impression.” Your workspace is the first thing a client or business associate sees — we build it to impress.",
  },
  {
    icon: Landmark,
    title: "Infrastructure Development",
    text: "Since inception, the needs and requirements of clients have been our topmost priority, and we offer them the flexibility they need.",
  },
];

const REASONS = [
  {
    title: "We are YOU-centric",
    text: "Your home must vibe with your personality. That is why we build homes that live up to your specific expectations and needs.",
  },
  {
    title: "We don't compromise",
    text: "From the foundation on which we erect your dream home to the last faucet and inch, every material and resource we use is of the highest quality.",
  },
  {
    title: "We keep our promise",
    text: "In a world where development projects are almost always delayed, we guarantee timely delivery and handover. Say goodbye to wait, stress, and distress!",
  },
  {
    title: "We spread happiness",
    text: "The 3-generation Chavala legacy prides itself in keeping customer needs and satisfaction at the forefront.",
  },
];

function Index() {
  const enquiry = useEnquiry();
  const featured = PROJECTS[0];
  if (!featured) return null;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden">
        <img
          src={HERO_IMAGE}
          alt="Chavala Hedgewoods villas lit up at dusk"
          fetchPriority="high"
          width={1600}
          height={900}
          className="animate-slow-zoom absolute inset-0 -z-20 size-full object-cover"
        />
        <div className="scrim absolute inset-0 -z-10" />

        <div className="mx-auto grid w-full max-w-7xl gap-10 px-5 pb-28 pt-40 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-end lg:px-8 lg:pb-16">
          <div>
            <p className="eyebrow">Hyderabad · Since 1984</p>
            <h1 className="mt-5 text-[2.9rem] leading-[1.02] sm:text-7xl lg:text-[5.75rem]">
              The perfect home is no longer a <em className="text-primary">fantasy</em>.
            </h1>
            <p className="mt-6 max-w-xl text-base text-foreground/80 sm:text-lg">
              Explore our projects so far — each built with the utmost care and expertise by three
              generations of the Chavala family.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link to="/projects">
                  Explore projects <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="whatsapp">
                <a href={whatsappLink(GENERAL_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> Chat on WhatsApp
                </a>
              </Button>
            </div>
          </div>

          <Link
            to="/projects/$slug"
            params={{ slug: featured.slug }}
            className="group block rounded-lg border border-border bg-background/60 p-5 backdrop-blur-md transition-colors hover:border-primary"
          >
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
              <span className="size-2 animate-pulse rounded-full bg-primary" /> Ongoing project
            </p>
            <p className="mt-3 font-display text-3xl">{featured.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{featured.summary}</p>
            <p className="mt-4 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
              TS RERA No. {featured.rera}
              <ArrowUpRight className="size-5 text-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </p>
          </Link>
        </div>
      </section>

      {/* Numbers */}
      <section className="border-y border-border bg-border">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px lg:grid-cols-4">
          {[
            { value: 1984, suffix: "", label: "First homes built in Banjara Hills" },
            { value: 40, suffix: "+", label: "Years shaping Hyderabad" },
            { value: 3, suffix: "", label: "Generations of the Chavala family" },
            { value: PROJECTS.length, suffix: "", label: "Landmark projects showcased" },
          ].map((s) => (
            <div key={s.label} className="bg-surface-deep px-5 py-9 lg:px-8 lg:py-12">
              <p className="font-display text-5xl text-primary lg:text-6xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 max-w-[14rem] text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured project */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-36">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <Link to="/projects/$slug" params={{ slug: featured.slug }} className="group block overflow-hidden rounded-lg">
              <img
                src={featured.image}
                alt="A Chavala Hedgewoods urban villa"
                loading="lazy"
                width={1600}
                height={906}
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:aspect-[4/3] lg:aspect-[4/5]"
              />
            </Link>
            {featured.gallery[1] && (
              <img
                src={featured.gallery[1].src}
                alt={featured.gallery[1].alt}
                loading="lazy"
                width={800}
                height={622}
                className="shadow-lift absolute -bottom-10 -right-2 hidden w-1/2 rounded-lg border-4 border-background object-cover sm:block lg:-right-10"
              />
            )}
          </Reveal>

          <Reveal delay={120} className="flex flex-col justify-center">
            <p className="eyebrow">Your dream in the making</p>
            <h2 className="mt-4 text-5xl sm:text-6xl">{featured.name}</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">{featured.description}</p>

            <dl className="mt-9 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border">
              {featured.facts.map((f) => (
                <div key={f.label} className="bg-background p-5">
                  <dt className="text-xs uppercase tracking-widest text-muted-foreground">{f.label}</dt>
                  <dd className="mt-1.5 font-display text-2xl">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" onClick={() => enquiry.open(featured.name)}>
                Book a site visit
              </Button>
              <Button asChild size="lg" variant="whatsapp">
                <a href={whatsappLink(projectWhatsappMessage(featured.name))} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon /> Ask on WhatsApp
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/projects/$slug" params={{ slug: featured.slug }}>
                  View project
                </Link>
              </Button>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">TS RERA No. {featured.rera}</p>
          </Reveal>
        </div>
      </section>

      {/* What we do */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
          <Reveal>
            <p className="eyebrow">What we do</p>
            <h2 className="mt-4 max-w-2xl text-4xl sm:text-5xl">
              Spaces to live in, work in and build a city on.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-3">
            {SERVICES.map((s, i) => (
              <Reveal key={s.title} delay={i * 100} className="h-full">
                <article className="group flex h-full flex-col bg-card p-8 transition-colors hover:bg-accent lg:p-10">
                  <div className="flex items-center justify-between">
                    <s.icon className="size-9 text-primary" strokeWidth={1.25} />
                    <span className="text-xs tabular-nums text-muted-foreground">0{i + 1}</span>
                  </div>
                  <h3 className="mt-10 text-3xl">{s.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <Reveal className="mb-12 grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <p className="eyebrow">Projects</p>
            <h2 className="mt-4 max-w-3xl text-4xl sm:text-5xl">
              Four decades of addresses people are proud of.
            </h2>
          </div>
          <Button asChild variant="outline" size="lg">
            <Link to="/projects">
              View all projects <ArrowRight />
            </Link>
          </Button>
        </Reveal>
        <ProjectIndex projects={PROJECTS.slice(0, 6)} />
      </section>

      {/* Why us */}
      <section className="border-y border-border bg-surface-deep">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-20 lg:px-8 lg:py-32">
          <Reveal className="lg:sticky lg:top-32 lg:self-start">
            <p className="eyebrow">Why choose us</p>
            <h2 className="mt-4 text-4xl sm:text-5xl">
              The Chavala name is synonymous with <em className="text-primary">trust</em>.
            </h2>
            <p className="mt-5 max-w-md text-muted-foreground">
              Here's why we are positive that you will be proud of your decision to choose us.
            </p>
            <Button asChild variant="outline" size="lg" className="mt-8">
              <Link to="/about">
                Our story <ArrowRight />
              </Link>
            </Button>
          </Reveal>
          <ol className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
            {REASONS.map((r, i) => (
              <li key={r.title} className="bg-surface-deep">
                <Reveal delay={i * 80} className="h-full p-7 lg:p-9">
                  <span className="font-display text-4xl text-primary">0{i + 1}</span>
                  <h3 className="mt-6 text-2xl">{r.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8 lg:py-32">
        <Testimonials />
      </section>

      {/* Contact */}
      <section className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-32">
          <Reveal>
            <p className="eyebrow">Contact us</p>
            <h2 className="mt-4 text-5xl leading-[1.05] sm:text-6xl">
              Homes are walls with <em className="text-primary">happiness</em> inside.
            </h2>
            <p className="mt-6 max-w-md text-muted-foreground">
              Choose yours now. Leave your number and we'll call you back, or start a WhatsApp chat
              and get answers right away.
            </p>
          </Reveal>
          <Reveal delay={120} className="rounded-lg border border-border bg-background p-6 sm:p-8">
            <EnquiryForm idPrefix="home" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
