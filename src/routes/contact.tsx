import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Navigation, Phone } from "lucide-react";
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
      <PageHero eyebrow="Get in touch" title={<>We are always at your <em className="text-primary">service</em>.</>}>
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

      <section className="mx-auto grid max-w-7xl gap-14 px-5 py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20 lg:px-8 lg:py-24">
        <div>
          <p className="eyebrow">Head office</p>
          <ul className="mt-6 grid gap-px overflow-hidden rounded-lg border border-border bg-border">
            <li className="bg-background p-5">
              <a href={mapsLink(SITE.mapQuery)} target="_blank" rel="noopener noreferrer" className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 hover:text-primary">
                <MapPin className="mt-0.5 size-5 text-primary" />
                <span>{SITE.address}</span>
              </a>
            </li>
            <li className="bg-background p-5">
              <a href={SITE.officePhoneHref} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 hover:text-primary">
                <Phone className="size-5 text-primary" /> <span>Office: {SITE.officePhone}</span>
              </a>
            </li>
            <li className="bg-background p-5">
              <a href={SITE.phoneHref} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 hover:text-primary">
                <Phone className="size-5 text-primary" /> <span>Sales: {SITE.whatsappDisplay}</span>
              </a>
            </li>
            <li className="bg-background p-5">
              <a href={`mailto:${SITE.email}`} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4 break-all hover:text-primary">
                <Mail className="size-5 text-primary" /> <span>{SITE.email}</span>
              </a>
            </li>
          </ul>

          <div className="mt-6 overflow-hidden rounded-lg border border-border">
            <iframe
              title="Chavala Ventures head office on the map"
              src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&output=embed`}
              loading="lazy"
              className="aspect-[4/3] w-full grayscale"
            />
          </div>
          <Button asChild variant="outline" className="mt-4">
            <a href={mapsLink(SITE.mapQuery)} target="_blank" rel="noopener noreferrer">
              <Navigation /> Get directions
            </a>
          </Button>
        </div>

        <div>
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:px-0" role="tablist" aria-label="Who are you?">
            {AUDIENCES.map((a, i) => (
              <button
                key={a.key}
                type="button"
                role="tab"
                aria-selected={tab === i}
                onClick={() => setTab(i)}
                className={cn(
                  "shrink-0 rounded-full border px-4 py-2.5 text-sm transition-colors",
                  tab === i
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border text-muted-foreground hover:text-foreground",
                )}
              >
                {a.label}
              </button>
            ))}
          </div>

          <div className="mt-6 rounded-lg border border-border bg-card p-6 sm:p-8">
            <h2 className="text-3xl sm:text-4xl">{audience.heading}</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{audience.text}</p>
            <div className="mt-7">
              <EnquiryForm key={audience.key} idPrefix={`contact-${audience.key}`} defaultInterest={audience.interest} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
