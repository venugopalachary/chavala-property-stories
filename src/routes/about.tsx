import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { WordReveal } from "@/components/site/WordReveal";
import { BOARD, CSR, FOUNDER, JOURNEY, MD_MESSAGE, MISSION, VISION } from "@/lib/company";
import { cn } from "@/lib/utils";

const TITLE = "Our story — Chavala Ventures";
const DESCRIPTION =
  "The story of Chavala Ventures (previously Babuji Estates): founded by Late C. E. Gupta in 1984 and run today by three generations of the family.";

export const Route = createFileRoute("/about")({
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
  component: AboutPage,
});

function AboutPage() {
  const [member, setMember] = useState(0);
  const current = BOARD[member] ?? BOARD[0];

  return (
    <>
      <PageHero
        eyebrow="Our roots"
        title={
          <>
            He filled hollow bricks with life, barren lands with <em>dreams</em>.
          </>
        }
      />

      {/* Founder */}
      <section className="mx-auto grid max-w-[96rem] gap-12 px-5 py-20 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] lg:gap-24 lg:px-10 lg:py-32">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <img
            src={FOUNDER.photo}
            alt="Late C. E. Gupta, founder of Chavala Ventures"
            fetchPriority="high"
            width={720}
            height={1144}
            className="w-full max-w-xs object-cover lg:max-w-none"
          />
          <p className="display mt-5 text-4xl">{FOUNDER.name}</p>
          <p className="eyebrow mt-2">{FOUNDER.role}</p>
        </Reveal>
        <Reveal delay={100} className="grid max-w-3xl content-start gap-7 text-lg leading-relaxed text-foreground/85">
          <p className="display text-4xl leading-[1.05] text-foreground sm:text-5xl">
            Chavala Ventures (previously Babuji Estates) started as a vision, an opportunity to
            convert Hyderabad into the landmark real estate hub that it is today.
          </p>
          <p>
            Our Founder, Late C. E. Gupta, upon moving to this great city post-retirement, saw into
            the future – a future in which Hyderabad bustled with happy occupants living in their
            dream homes.
          </p>
          <p>
            Late C. E. Gupta showed sparks of genius right from his youth. He was a gold medalist in
            Textile Engineering at Anna University, Chennai, and went on to spearhead a textile
            manufacturing revolution in South India as the Manager at The Volkart Brothers. He
            retired with great dignity and respect as the General Manager of Voltas Limited.
          </p>
          <p>
            It was the year 1984 (the pre-Hi-Tech City times) and our Founder just couldn't stop
            thinking about Hyderabad and the enormous real estate potential it held. He decided to
            venture into this space and built our first apartments in Banjara Hills – a 4-floor
            marvel housing 50 residents that instantly upgraded the living experience in the city.
            He also executed multiple layout developments in Madhapur and Guttala Begumpet, which
            are presently the most premium areas of Cyberabad. It wouldn't be wrong to say that his
            retirement years were the most fruitful and satisfying for him as he turned barren lands
            into dreams-come-true and removed the stress of house hunting in Hyderabad.
          </p>
          <p className="text-muted-foreground">
            To this day, we continue to draw inspiration from our Founder's future-first thinking
            and eagerness to simplify living. By walking on the path laid out by him, Chavala
            Ventures has seen incredible success and we strive to stay on his visionary path with
            his blessings as the guiding light.
          </p>
        </Reveal>
      </section>

      {/* Journey: a strip you drag or swipe through */}
      <section className="border-y border-border bg-surface-deep py-20 lg:py-32">
        <div className="mx-auto grid max-w-[96rem] gap-4 px-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:px-10">
          <div>
            <p className="eyebrow">Our journey</p>
            <h2 className="mt-4 text-5xl sm:text-6xl lg:text-7xl">
              1984 <span className="text-muted-foreground">→</span> today
            </h2>
          </div>
          <p className="eyebrow">Swipe or scroll sideways →</p>
        </div>
        <ol
          data-cursor="Drag"
          className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 lg:gap-8 lg:px-10"
        >
          {JOURNEY.map((j) => (
            <li key={j.title} className="w-[76vw] shrink-0 snap-start sm:w-[24rem]">
              <p className="display border-b border-border pb-4 text-7xl text-primary">{j.year}</p>
              <img
                src={j.image}
                alt={j.title}
                loading="lazy"
                width={1600}
                height={1200}
                className="mt-5 aspect-[4/3] w-full object-cover"
              />
              <h3 className="mt-5 text-3xl">{j.title}</h3>
              <p className="eyebrow mt-2">{j.place}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{j.text}</p>
              {j.slug && (
                <Link
                  to="/projects/$slug"
                  params={{ slug: j.slug }}
                  className="link-line mt-4 inline-flex items-center gap-1.5 pb-1 text-sm text-primary"
                >
                  View project <ArrowUpRight className="size-4" />
                </Link>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* MD's message */}
      <section className="mx-auto grid max-w-[96rem] gap-10 px-5 py-20 lg:grid-cols-[14rem_minmax(0,1fr)] lg:px-10 lg:py-32">
        <p className="eyebrow lg:pt-3">MD's message</p>
        <Reveal className="max-w-4xl">
          <p className="display text-5xl sm:text-6xl">Dear Friends!</p>
          <div className="mt-8 gap-10 leading-relaxed text-foreground/85 sm:columns-2 [&>p]:mb-5 [&>p]:break-inside-avoid">
            {MD_MESSAGE.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <p className="mt-8">Regards,</p>
          <p className="display mt-1 text-3xl">Chavala Jaikumar Gupta</p>
          <p className="eyebrow mt-2">Managing Director</p>
        </Reveal>
      </section>

      {/* Board */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-[96rem] px-5 py-20 lg:px-10 lg:py-32">
          <Reveal>
            <p className="eyebrow">Board of directors · Our present</p>
            <h2 className="mt-4 max-w-5xl text-4xl sm:text-5xl lg:text-6xl">
              Chavala Ventures is now a family-run business with Late C. E. Gupta's sons and
              grandson taking charge and propelling it to unprecedented heights.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)_minmax(0,1.3fr)] lg:gap-14">
            <ul role="tablist" aria-label="Board members" className="border-t border-border lg:self-start">
              {BOARD.map((m, i) => (
                <li key={m.name} className="border-b border-border">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={member === i}
                    onClick={() => setMember(i)}
                    onMouseEnter={() => setMember(i)}
                    className={cn(
                      "grid w-full cursor-pointer grid-cols-[2.5rem_minmax(0,1fr)] items-baseline py-5 text-left transition-colors",
                      member === i ? "text-foreground" : "text-foreground/45 hover:text-foreground/80",
                    )}
                  >
                    <span className="text-[0.66rem] tabular-nums tracking-[0.2em] text-muted-foreground">
                      0{i + 1}
                    </span>
                    <span>
                      <span className="display block text-3xl">{m.name}</span>
                      <span className="eyebrow mt-1.5 block">{m.role}</span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            {current && (
              <>
                <img
                  key={current.photo}
                  src={current.photo}
                  alt={current.name}
                  loading="lazy"
                  width={350}
                  height={502}
                  className="aspect-[3/4] w-full max-w-sm object-cover object-top animate-in fade-in-0 duration-700"
                />
                <div key={current.name} role="tabpanel" className="animate-in fade-in-0 slide-in-from-bottom-2 duration-700">
                  {"highlight" in current && (
                    <p className="display mb-6 border-b border-border pb-6 text-4xl text-primary">
                      {current.highlight}
                    </p>
                  )}
                  <div className="grid gap-4 leading-relaxed text-foreground/85">
                    {current.bio.map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="mx-auto max-w-[96rem] px-5 py-20 lg:px-10 lg:py-36">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="eyebrow">Our mission</p>
            <WordReveal text={MISSION} className="mt-5 text-4xl leading-[1.06] sm:text-5xl" />
          </div>
          <div>
            <p className="eyebrow">Our vision</p>
            <WordReveal text={VISION} className="mt-5 text-4xl leading-[1.06] sm:text-5xl" />
          </div>
        </div>
      </section>

      {/* CSR */}
      <section className="border-t border-border bg-surface-deep">
        <div className="mx-auto grid max-w-[96rem] gap-10 px-5 py-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-24 lg:px-10 lg:py-32">
          <Reveal>
            <p className="eyebrow">CSR · Journey of Rotary</p>
            <h2 className="mt-4 text-5xl sm:text-6xl lg:text-7xl">
              Everyone deserves a better <em>life</em>!
            </h2>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link to="/projects">
                  See our projects <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/contact">Get in touch</Link>
              </Button>
            </div>
          </Reveal>
          <Reveal delay={100} className="grid content-start gap-5 leading-relaxed text-muted-foreground">
            {CSR.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
