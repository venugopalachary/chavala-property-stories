import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import founder from "@/assets/founder-ce-gupta.jpg.asset.json";
import jaikumar from "@/assets/jaikumar-gupta.jpg.asset.json";
import anirudh from "@/assets/anirudh-gupta.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";

const TITLE = "About — Chavala Ventures";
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

const TIMELINE = [
  { year: "1984", text: "Late C. E. Gupta ventures into real estate and builds our first apartments in Banjara Hills — a 4-floor marvel housing 50 residents." },
  { year: "1988", text: "Krishna, Srivas and Srikar Apartments are handed over in Banjara Hills and Tarnaka." },
  { year: "1996", text: "Ville Babuji Residency brings deluxe flats to Begumpet." },
  { year: "2001", text: "Technopolis IT Park and Galada Towers open as commercial landmarks in Begumpet." },
  { year: "2011", text: "Exciga, a corporate office on Road No. 9, Jubilee Hills, is handed over." },
  { year: "Today", text: "Chavala Hedgewoods — 31 urban villas in Kompally — takes shape under the third generation." },
];

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="Our roots" title={<>He filled hollow bricks with life, barren lands with <em className="text-primary">dreams</em>.</>} />

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[22rem_minmax(0,1fr)] lg:gap-20 lg:px-8 lg:py-28">
        <Reveal>
          <img
            src={founder.url}
            alt="Late C. E. Gupta, founder of Chavala Ventures"
            fetchPriority="high"
            width={720}
            height={1144}
            className="shadow-lift w-full max-w-xs rounded-lg object-cover lg:max-w-none"
          />
          <p className="mt-4 font-display text-2xl">Late C. E. Gupta</p>
          <p className="text-sm text-muted-foreground">Founder</p>
        </Reveal>
        <Reveal delay={100} className="grid content-start gap-6 text-lg leading-relaxed text-foreground/85">
          <p>
            Chavala Ventures (previously Babuji Estates) started as a vision, an opportunity to
            convert Hyderabad into the landmark real estate hub that it is today. Our Founder, Late
            C. E. Gupta, upon moving to this great city post-retirement, saw into the future – a
            future in which Hyderabad bustled with happy occupants living in their dream homes.
          </p>
          <p>
            He was a gold medalist in Textile Engineering at Anna University, Chennai, and went on
            to spearhead a textile manufacturing revolution in South India as the Manager at The
            Volkart Brothers. He retired with great dignity and respect as the General Manager of
            Voltas Limited.
          </p>
          <p>
            It was the year 1984 (the pre-Hi-Tech City times) and our Founder just couldn't stop
            thinking about Hyderabad and the enormous real estate potential it held. He built our
            first apartments in Banjara Hills and executed multiple layout developments in Madhapur
            and Guttala Begumpet, which are presently the most premium areas of Cyberabad.
          </p>
          <p className="text-muted-foreground">
            To this day, we continue to draw inspiration from our Founder's future-first thinking
            and eagerness to simplify living.
          </p>
        </Reveal>
      </section>

      <section className="border-y border-border bg-surface-deep">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <p className="eyebrow">The journey</p>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {TIMELINE.map((t, i) => (
              <li key={t.year} className="bg-surface-deep">
                <Reveal delay={(i % 3) * 80} className="p-7 lg:p-9">
                  <p className="font-display text-5xl text-primary">{t.year}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
        <Reveal>
          <p className="eyebrow">Our present</p>
          <h2 className="mt-4 max-w-4xl text-4xl sm:text-5xl">
            A family-run business, with Late C. E. Gupta's son and grandson taking charge and
            propelling it to unprecedented heights.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {[
            {
              img: jaikumar.url,
              name: "Chavala Jaikumar Gupta",
              role: "Managing Director",
              text: "Armed with great knowledge in financial strategy and business development, our MD sets the direction for the company. He comes with almost 5 decades of real estate experience and expertise, from layouts to the construction of IT buildings, residential complexes, and Government contracts. He has twice served as President of the Rotary Club of Jubilee Hills.",
            },
            {
              img: anirudh.url,
              name: "Chavala Anirudh Gupta",
              role: "Director",
              text: "The grandson of our Founder, Anirudh carries the company's vision forward into its third generation. He served as the District Rotaract Representative in 2014-15 and remains an active Rotary member.",
            },
          ].map((d, i) => (
            <Reveal key={d.name} delay={i * 100}>
              <article className="grid grid-cols-[7rem_minmax(0,1fr)] gap-6 rounded-lg border border-border bg-card p-6 sm:grid-cols-[10rem_minmax(0,1fr)] sm:p-8">
                <img src={d.img} alt={d.name} loading="lazy" width={350} height={502} className="aspect-[3/4] w-full rounded-md object-cover" />
                <div>
                  <h3 className="text-2xl sm:text-3xl">{d.name}</h3>
                  <p className="mt-1 text-sm text-primary">{d.role}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{d.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-px bg-border md:grid-cols-2">
          {[
            { title: "Our Mission", text: "To ensure our customers enjoy the journey of owning a space by applying our vast experience coupled with innovative and technologically-advanced solutions." },
            { title: "Our Vision", text: "To become the best real estate firm in the country that meets the requirements of customers built on the pillars of trust, quality, and innovative projects." },
          ].map((m) => (
            <Reveal key={m.title} className="bg-card px-5 py-16 lg:px-12 lg:py-24">
              <p className="eyebrow">{m.title}</p>
              <p className="mt-5 font-display text-2xl leading-snug sm:text-3xl">{m.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-20 text-center lg:py-28">
        <Reveal>
          <p className="eyebrow">CSR · Journey of Rotary</p>
          <h2 className="mt-4 text-4xl sm:text-5xl">Everyone deserves a better life.</h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">
            Since inception, every team member at Chavala Ventures Pvt. Ltd. has dedicated time and
            effort in helping the society. Our partnership with Rotary International is
            multi-generational and we aim to continue the good work, helping the society in every
            way possible.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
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
      </section>
    </>
  );
}
