import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/site/EnquiryForm";
import { WhatsAppIcon } from "@/components/site/icons";
import { PageHero } from "@/components/site/PageHero";
import { JOBS } from "@/lib/company";
import { SITE, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

const TITLE = "Careers — Chavala Ventures";
const DESCRIPTION =
  "Job openings at Chavala Ventures, Hyderabad: Project Manager, Site Supervisor and MEP Engineer. Apply online or message us on WhatsApp.";

export const Route = createFileRoute("/careers")({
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
  component: CareersPage,
});

function CareersPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title={
          <>
            Making dreams come true is a <em>team</em> effort.
          </>
        }
      >
        <p>
          We at Chavala Ventures boast of a vibrant team that contributes immensely to each of our
          projects. Personal growth and professional satisfaction go hand-in-hand here, and if
          that's what you are looking for, you might fit perfectly with us!
        </p>
      </PageHero>

      <section className="mx-auto max-w-[96rem] px-5 py-16 lg:px-10 lg:py-28">
        <div className="grid gap-6 lg:grid-cols-[14rem_minmax(0,1fr)]">
          <p className="eyebrow lg:pt-3">Open roles · 0{JOBS.length}</p>
          <ul className="border-t border-border">
            {JOBS.map((job, i) => {
              const isOpen = open === i;
              return (
                <li key={job.title} className="border-b border-border">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`job-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-7 text-left"
                  >
                    <span>
                      <span className={cn("display block text-4xl transition-colors sm:text-6xl", !isOpen && "text-foreground/55")}>
                        {job.title}
                      </span>
                      <span className="eyebrow mt-2 block">{job.openings} · Hyderabad</span>
                    </span>
                    <Plus strokeWidth={1} className={cn("size-8 transition-transform duration-500", isOpen && "rotate-45 text-primary")} />
                  </button>
                  <div
                    id={`job-${i}`}
                    className={cn(
                      "grid transition-[grid-template-rows] duration-700 ease-[var(--ease-out-expo)]",
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                    )}
                  >
                    <div className="overflow-hidden" inert={!isOpen}>
                      <div className="grid gap-12 pb-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
                        <div>
                          <p className="eyebrow">The role</p>
                          <ul className="mt-4 grid gap-3 text-foreground/85">
                            {job.duties.map((d) => (
                              <li key={d} className="grid grid-cols-[1.5rem_minmax(0,1fr)] leading-relaxed">
                                <span className="text-primary">—</span> {d}
                              </li>
                            ))}
                          </ul>
                          <p className="eyebrow mt-8">Qualification</p>
                          <p className="mt-3 leading-relaxed text-foreground/85">{job.qualification}</p>
                          <Button asChild variant="whatsapp" className="mt-8">
                            <a
                              href={whatsappLink(`Hi Chavala Ventures, I'd like to apply for the ${job.title} role.`)}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <WhatsAppIcon /> Apply on WhatsApp
                            </a>
                          </Button>
                        </div>
                        <div className="border border-border bg-card p-6 sm:p-8">
                          <p className="display text-3xl">Apply for {job.title}</p>
                          <p className="mt-2 text-sm text-muted-foreground">
                            Leave your details and a line about your experience. We'll call you, or you
                            can email your résumé to{" "}
                            <a href={`mailto:${SITE.email}`} className="text-primary underline underline-offset-4">
                              {SITE.email}
                            </a>
                            .
                          </p>
                          <div className="mt-7">
                            <EnquiryForm
                              idPrefix={`job-${i}`}
                              defaultInterest={`Job applicant: ${job.title}`}
                              hideInterest
                              submitLabel="Send application"
                              compact
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
