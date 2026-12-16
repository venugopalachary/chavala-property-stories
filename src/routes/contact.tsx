import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Navigation, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { WhatsAppIcon } from "@/components/site/icons";
import { PageHero } from "@/components/site/PageHero";
import { GENERAL_WHATSAPP_MESSAGE, mapsLink, SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const TITLE = "Contact — Chavala Ventures";
const DESCRIPTION =
  "Call, WhatsApp or write to Chavala Ventures. Customers, landowners and channel partners can request a call back from our Hyderabad head office.";

export const Route = createFileRoute("/contact")({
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
  component: ContactPage,
});

const AUDIENCES = [
  {
    key: "customer",
    label: "Customer Connect",
    interest: "Home buyer",
    heading: "Want us to call you back? Please leave a message!",
    text: "Tell us what you are looking for — a villa, an apartment or a workspace — and our sales team will reach out.",
  },
  {
    key: "landowner",
    label: "Landowner Connect",
    interest: "Landowner",
    heading: "Behind every successful builder is a landowner.",
    text: "We are what we are today because of the landowners who have trusted us and offered their land for development. We hope to continue building long lasting relationships on our journey to new heights.",
  },
  {
    key: "partner",
    label: "Channel Partner Connect",
    interest: "Channel partner",
    heading: "What makes the dream come true is a dream team.",
    text: "Our heartfelt thanks to all channel partners who are an irreplaceable part of our team. Partner with us and help more families find their home.",
  },
] as const;

function ContactPage() {
  const [tab, setTab] = useState(0);
  const audience = AUDIENCES[tab] ?? AUDIENCES[0];

  return (
    <>
      <PageHero eyebrow="Get in touch" title={<>We are always at your <em>service</em>.</>}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button asChild size="lg" variant="whatsapp">
            <a href={whatsappLink(GENERAL_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon /> WhatsApp {SITE.whatsappDisplay}
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={SITE.phoneHref}>
              <Phone /> Call now
            </a>
          </Button>
        </div>
      </PageHero>

      <section className="mx-auto grid max-w-[96rem] gap-14 px-5 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-24 lg:px-10 lg:py-28">
        <div>
          <p className="eyebrow">Head office</p>
          <dl className="mt-6 grid gap-8 border-t border-border pt-8 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <dt className="eyebrow">Sales & WhatsApp</dt>
              <dd className="mt-2">
                <a href={SITE.phoneHref} className="display text-5xl hover:text-primary sm:text-6xl">
                  {SITE.whatsappDisplay}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Office</dt>
              <dd className="mt-2">
                <a href={SITE.officePhoneHref} className="display text-3xl hover:text-primary">
                  {SITE.officePhone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="eyebrow">Email</dt>
              <dd className="mt-3">
                <a href={`mailto:${SITE.email}`} className="link-line break-all pb-1 hover:text-primary">
                  {SITE.email}
                </a>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="eyebrow">Address</dt>
              <dd className="mt-3 max-w-md leading-relaxed text-foreground/85">
                <a href={mapsLink(SITE.mapQuery)} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                  {SITE.address}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-10 overflow-hidden">
            <iframe
              title="Chavala Ventures head office on the map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`}
              loading="lazy"
              className="aspect-[4/3] w-full grayscale dark:contrast-[0.9] dark:invert-[0.9]"
            />
          </div>
          <Button asChild variant="outline" className="mt-4">
            <a href={mapsLink(SITE.mapQuery)} target="_blank" rel="noopener noreferrer">
              <Navigation /> Get directions
            </a>
          </Button>
        </div>

        <div>
          <div className="no-scrollbar -mx-5 flex gap-7 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="tablist" aria-label="Who are you?">
            {AUDIENCES.map((a, i) => (
              <button
                key={a.key}
                type="button"
                role="tab"
                aria-selected={tab === i}
                onClick={() => setTab(i)}
                className={cn(
                  "shrink-0 cursor-pointer border-b pb-2 text-sm transition-colors",
                  tab === i
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {a.label}
              </button>
            ))}
          </div>

          <div key={audience.key} className="mt-10 animate-in fade-in-0 duration-500">
            <h2 className="text-4xl sm:text-6xl">{audience.heading}</h2>
            <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">{audience.text}</p>
            <div className="mt-10">
              <EnquiryForm key={audience.key} idPrefix={`contact-${audience.key}`} defaultInterest={audience.interest} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
