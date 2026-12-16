import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { useEnquiry } from "@/components/site/EnquiryDialog";
import { WhatsAppIcon } from "@/components/site/icons";
import { ProjectReel } from "@/components/site/ProjectIndex";
import { Counter, Reveal } from "@/components/site/Reveal";
import { Testimonials } from "@/components/site/Testimonials";
import { WordReveal } from "@/components/site/WordReveal";
import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { MISSION, REASONS, SERVICES } from "@/lib/company";
import { HERO_IMAGE, HERO_IMAGE_SECOND, PROJECTS } from "@/lib/projects";
import { GENERAL_WHATSAPP_MESSAGE, projectWhatsappMessage, SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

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

function Index() {
  const featured = PROJECTS[0];
  if (!featured) return null;

  return (
    <>
      <Hero />
      <Statement />
      <ProjectReel projects={PROJECTS.slice(0, 6)} total={PROJECTS.length} />
      <WhatWeDo />
      <WhyUs />
      <section className="mx-auto max-w-[96rem] px-5 py-24 lg:px-10 lg:py-40">
        <Testimonials />
      </section>
      <Connect />
    </>
  );
}

/**
 * Two scenes on one pinned screen: the night street settles as you scroll, then a window opens
 * onto the Hedgewoods club house with the current project's details.
 */
function Hero() {
  const enquiry = useEnquiry();
  const [scene, setScene] = useState<1 | 2>(1);
  const ref = useScrollProgress<HTMLElement>("pin", (p) => setScene(p > 0.55 ? 2 : 1));
  const featured = PROJECTS[0];
  if (!featured) return null;

  return (
    <section ref={ref} className="relative h-[230svh]">
      <div data-dark-top="" className="on-dark sticky top-0 isolate h-svh overflow-hidden bg-surface-deep">
        <img
          src={HERO_IMAGE}
          alt="Chavala Hedgewoods villas lit up at dusk"
          fetchPriority="high"
          width={1600}
          height={900}
          className="absolute inset-0 -z-30 size-full object-cover will-change-transform"
          style={{ transform: "scale(calc(1.24 - 0.24 * min(1, var(--p) * 1.8)))" }}
        />
        <img
          src={HERO_IMAGE_SECOND}
          alt="The Chavala Hedgewoods club house at dusk"
          fetchPriority="low"
          width={1600}
          height={900}
          className="absolute inset-0 -z-20 size-full object-cover"
          style={{
            clipPath:
              "inset(calc((1 - clamp(0, (var(--p) - 0.36) * 3.2, 1)) * 50%) calc((1 - clamp(0, (var(--p) - 0.36) * 3.2, 1)) * 50%))",
          }}
        />
        <div className="scrim absolute inset-0 -z-10" />

        {/* Corner readouts */}
        <p className="eyebrow absolute left-5 top-24 hidden text-foreground/70 sm:block lg:left-10 lg:top-28">
          17°23′N 78°29′E — Hyderabad
        </p>
        <p className="eyebrow absolute right-5 top-24 hidden text-right text-foreground/70 sm:block lg:right-10 lg:top-28">
          Est. 1984
          <br />
          Three generations
        </p>

        {/* Scene 1 */}
        <div
          inert={scene !== 1}
          className="absolute inset-x-0 bottom-0 mx-auto max-w-[96rem] px-5 pb-24 lg:px-10 lg:pb-14"
          style={{
            opacity: "clamp(0, calc(1 - var(--p) * 3.4), 1)",
            transform: "translate3d(0, calc(var(--p) * -140px), 0)",
          }}
        >
          <h1 className="max-w-[18ch] text-[3.6rem] leading-[0.9] sm:text-[5.5rem] lg:text-[8.2rem]">
            The perfect home is no longer a <em>fantasy</em>
          </h1>
          <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,26rem)_auto] lg:items-end lg:justify-between">
            <p className="text-foreground/80">
              Explore our projects so far, each built with the utmost care and expertise. Villas,
              homes and workspaces across Hyderabad by three generations of the Chavala family.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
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
        </div>

        {/* Scene 2 */}
        <div
          inert={scene !== 2}
          className="absolute inset-x-0 bottom-0 mx-auto max-w-[96rem] px-5 pb-24 lg:px-10 lg:pb-14"
          style={{
            opacity: "clamp(0, calc((var(--p) - 0.62) * 5), 1)",
            transform: "translate3d(0, calc((1 - clamp(0, (var(--p) - 0.62) * 5, 1)) * 60px), 0)",
          }}
        >
          <p className="eyebrow flex items-center gap-2 text-foreground/85">
            <span className="size-1.5 animate-pulse rounded-full bg-brand" /> Now building · Kompally
          </p>
          <h2 className="mt-4 text-[3.6rem] leading-[0.9] sm:text-[5.5rem] lg:text-[8.2rem]">
            {featured.name}
          </h2>
          <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,26rem)_auto] lg:items-end lg:justify-between">
            <div>
              <p className="text-foreground/80">{featured.summary}</p>
              <p className="eyebrow mt-3">TS RERA No. {featured.rera}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" onClick={() => enquiry.open(featured.name)}>
                Book a site visit
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-background/40 backdrop-blur-sm">
                <Link to="/projects/$slug" params={{ slug: featured.slug }}>
                  View the villas <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div
          aria-hidden="true"
          className="absolute bottom-24 right-5 hidden flex-col items-center gap-3 lg:bottom-auto lg:right-10 lg:top-1/2 lg:flex"
        >
          <span className="eyebrow [writing-mode:vertical-rl]">Scroll</span>
          <span className="relative block h-24 w-px bg-foreground/20">
            <span
              className="absolute inset-0 origin-top bg-primary"
              style={{ transform: "scaleY(var(--p))" }}
            />
          </span>
        </div>
      </div>
    </section>
  );
}

const FACTS = [
  { value: 1984, suffix: "", label: "First homes built in Banjara Hills" },
  { value: 40, suffix: "+", label: "Years shaping Hyderabad" },
  { value: 3, suffix: "", label: "Generations of the Chavala family" },
  { value: PROJECTS.length, suffix: "", label: "Landmark projects showcased" },
];

function Statement() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto max-w-[96rem] px-5 py-24 lg:px-10 lg:py-44">
        <div className="grid gap-8 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <p className="eyebrow lg:pt-3">Our mission</p>
          <div>
            <WordReveal
              text={MISSION}
              className="max-w-5xl text-[2.3rem] leading-[1.04] sm:text-6xl sm:leading-[1.02] lg:text-[4.6rem]"
            />
            <Link to="/about" className="link-line mt-10 inline-flex items-center gap-2 pb-1 text-sm text-primary">
              More about us <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-x-5 gap-y-10 border-t border-border pt-8 lg:mt-32 lg:grid-cols-4">
          {FACTS.map((f) => (
            <div key={f.label}>
              <dd className="display text-6xl lg:text-8xl">
                <Counter value={f.value} suffix={f.suffix} />
              </dd>
              <dt className="eyebrow mt-3 max-w-[13rem]">{f.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Three services; the open one shows its photo and text, the others wait as a single line. */
function WhatWeDo() {
  const [open, setOpen] = useState(0);

  return (
    <section className="border-y border-border bg-surface-deep">
      <div className="mx-auto max-w-[96rem] px-5 py-24 lg:px-10 lg:py-40">
        <Reveal className="grid gap-4 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <p className="eyebrow lg:pt-3">What we do</p>
          <h2 className="max-w-3xl text-5xl sm:text-6xl lg:text-7xl">
            Spaces to live in, work in and build a <em>city</em> on.
          </h2>
        </Reveal>

        <ul className="mt-14 border-t border-border lg:mt-20">
          {SERVICES.map((s, i) => {
            const isOpen = open === i;
            return (
              <li key={s.slug} className="border-b border-border">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`service-${s.slug}`}
                  onClick={() => setOpen(i)}
                  onMouseEnter={() => setOpen(i)}
                  className="grid w-full cursor-pointer grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-2 py-6 text-left lg:grid-cols-[14rem_minmax(0,1fr)_auto] lg:py-8"
                >
                  <span className="text-[0.66rem] tabular-nums tracking-[0.2em] text-muted-foreground">
                    0{i + 1}
                  </span>
                  <span
                    className={cn(
                      "display text-[2.1rem] transition-colors duration-500 sm:text-5xl lg:text-7xl",
                      isOpen ? "text-foreground" : "text-foreground/40",
                    )}
                  >
                    {s.title}
                  </span>
                  <Plus
                    strokeWidth={1}
                    className={cn(
                      "size-7 transition-transform duration-500 lg:size-9",
                      isOpen && "rotate-45 text-primary",
                    )}
                  />
                </button>
                <div
                  id={`service-${s.slug}`}
                  className={cn(
                    "grid transition-[grid-template-rows] duration-700 ease-[var(--ease-out-expo)]",
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                  )}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <div className="grid gap-6 pb-10 lg:grid-cols-[14rem_minmax(0,1fr)_minmax(0,26rem)] lg:gap-0 lg:pb-14">
                      <span className="hidden lg:block" />
                      <div className="max-w-md lg:pr-10">
                        <p className="display text-3xl italic text-primary">“{s.quote}”</p>
                        <p className="mt-4 leading-relaxed text-muted-foreground">{s.text}</p>
                        <Link
                          to="/services"
                          hash={s.slug}
                          className="link-line mt-6 inline-flex items-center gap-2 pb-1 text-sm text-primary"
                        >
                          Explore more <ArrowRight className="size-4" />
                        </Link>
                      </div>
                      <img
                        src={s.image}
                        alt={s.title}
                        loading="lazy"
                        width={1600}
                        height={1000}
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Four promises; the photo on the left follows the one being read. */
function WhyUs() {
  const [active, setActive] = useState(0);

  return (
    <section className="mx-auto max-w-[96rem] px-5 py-24 lg:px-10 lg:py-40">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">Why choose us</p>
          <h2 className="mt-4 text-5xl sm:text-6xl lg:text-7xl">
            The Chavala name is synonymous with <em>trust</em>.
          </h2>
          <p className="mt-6 max-w-md text-muted-foreground">
            Here's why we are positive that you will be proud of your decision to choose us.
          </p>
          <div className="relative mt-10 hidden aspect-[4/3] overflow-hidden lg:block">
            {REASONS.map((r, i) => (
              <img
                key={r.title}
                src={r.image}
                alt=""
                loading="lazy"
                width={725}
                height={530}
                className={cn(
                  "absolute inset-0 size-full object-cover grayscale transition-[opacity,scale] duration-700 ease-[var(--ease-out-expo)]",
                  active === i ? "scale-100 opacity-100" : "scale-110 opacity-0",
                )}
              />
            ))}
            <div className="absolute inset-0 bg-primary/25 mix-blend-multiply" />
          </div>
        </div>

        <ol className="border-t border-border">
          {REASONS.map((r, i) => (
            <li key={r.title} className="border-b border-border">
              <Reveal delay={i * 60}>
                <div
                  tabIndex={0}
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={cn(
                    "grid grid-cols-[2.5rem_minmax(0,1fr)] gap-2 py-9 outline-hidden transition-opacity duration-500 lg:grid-cols-[5rem_minmax(0,1fr)] lg:py-12",
                    active === i ? "opacity-100" : "lg:opacity-45",
                  )}
                >
                  <span className="pt-2 text-[0.66rem] tabular-nums tracking-[0.2em] text-primary">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-4xl sm:text-5xl">{r.title}</h3>
                    <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">{r.text}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Connect() {
  const featured = PROJECTS[0];
  return (
    <section className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-[96rem] gap-14 px-5 py-24 lg:grid-cols-2 lg:gap-24 lg:px-10 lg:py-40">
        <Reveal>
          <p className="eyebrow">Let's connect</p>
          <h2 className="mt-4 text-[3.4rem] leading-[0.92] sm:text-7xl lg:text-[6.5rem]">
            Homes are walls with <em>happiness</em> inside.
          </h2>
          <p className="mt-7 max-w-md text-muted-foreground">
            Choose yours now. Leave your number and we'll call you back, or start a WhatsApp chat
            and get answers right away.
          </p>
          <dl className="mt-12 grid gap-8 border-t border-border pt-8 sm:grid-cols-2">
            <div>
              <dt className="eyebrow">Call us</dt>
              <dd className="mt-2">
                <a href={SITE.phoneHref} className="display text-4xl hover:text-primary">
                  {SITE.whatsappDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Ask about {featured?.name}</dt>
              <dd className="mt-3">
                <a
                  href={whatsappLink(projectWhatsappMessage(featured?.name ?? "your projects"))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line inline-flex items-center gap-2 pb-1 text-whatsapp"
                >
                  <WhatsAppIcon className="size-4" /> Message us on WhatsApp
                </a>
              </dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={120}>
          <EnquiryForm idPrefix="home" />
        </Reveal>
      </div>
    </section>
  );
}
