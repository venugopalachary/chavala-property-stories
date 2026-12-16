import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEnquiry } from "@/components/site/EnquiryDialog";
import { WhatsAppIcon } from "@/components/site/icons";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { Portrait } from "@/components/site/Testimonials";
import { TESTIMONIALS } from "@/lib/projects";
import { GENERAL_WHATSAPP_MESSAGE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const TITLE = "Testimonials — Chavala Ventures";
const DESCRIPTION =
  "Letters from Chavala Ventures home owners, tenants and partners in Hyderabad on quality of construction, transparency and on-time delivery.";

export const Route = createFileRoute("/testimonials")({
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
  component: TestimonialsPage,
});

function TestimonialsPage() {
  const enquiry = useEnquiry();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Happy customers"
        title={
          <>
            Testimonials of <em>trust</em>.
          </>
        }
      >
        <p>
          Our customers gave us their trust and we are happy to report that we were able to respond
          in kind with transparency, dedication, and on-time delivery. Some of them were kind enough
          to share their happiness with us. Read on!
        </p>
      </PageHero>

      <section className="mx-auto max-w-[96rem] px-5 py-10 lg:px-10 lg:py-20">
        <ol>
          {TESTIMONIALS.map((t, i) => {
            const isOpen = open === i;
            const long = t.letter.length > 1;
            return (
              <li key={t.name} className="border-b border-border">
                <Reveal>
                  <article className="grid gap-6 py-12 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-0 lg:py-16">
                    <div className="grid grid-cols-[5rem_minmax(0,1fr)] items-center gap-4 lg:block">
                      <Portrait name={t.name} photo={t.photo} className="aspect-[4/5] w-20 lg:w-36" />
                      <div className="lg:mt-5">
                        <p className="font-medium">{t.name}</p>
                        <p className="eyebrow mt-1.5 lg:max-w-[11rem]">{t.role}</p>
                      </div>
                    </div>
                    <div className="max-w-4xl">
                      <blockquote className="display text-[2rem] leading-[1.08] sm:text-5xl sm:leading-[1.05]">
                        “{t.quote}”
                      </blockquote>
                      {long && (
                        <>
                          <div
                            id={`letter-${i}`}
                            className={cn(
                              "grid transition-[grid-template-rows] duration-700 ease-[var(--ease-out-expo)]",
                              isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                            )}
                          >
                            <div className="overflow-hidden" inert={!isOpen}>
                              <div className="grid gap-4 pt-8 leading-relaxed text-muted-foreground">
                                {t.letter.map((p) => (
                                  <p key={p.slice(0, 28)}>{p}</p>
                                ))}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={`letter-${i}`}
                            onClick={() => setOpen(isOpen ? null : i)}
                            className="link-line mt-7 inline-flex cursor-pointer items-center gap-2 pb-1 text-sm text-primary"
                          >
                            {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                            {isOpen ? "Close the letter" : "Read the full letter"}
                          </button>
                        </>
                      )}
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-[96rem] gap-8 px-5 py-20 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:px-10 lg:py-28">
          <h2 className="max-w-3xl text-5xl sm:text-6xl lg:text-7xl">
            Homes are walls with <em>happiness</em> inside. Choose yours now.
          </h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" onClick={() => enquiry.open()}>
              Request a call back
            </Button>
            <Button asChild size="lg" variant="whatsapp">
              <a href={whatsappLink(GENERAL_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /> Chat on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
