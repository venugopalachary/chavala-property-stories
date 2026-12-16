import { Link } from "@tanstack/react-router";
import { GENERAL_WHATSAPP_MESSAGE, mapsLink, SITE, whatsappLink } from "@/lib/site";
import { PROJECTS } from "@/lib/projects";
import { REPLAY_EVENT } from "./Intro";
import { Logo } from "./Header";
import { EditionSwitch } from "./EditionSwitch";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/services", label: "What we do" },
  { to: "/about", label: "Our story" },
  { to: "/testimonials", label: "Testimonials" },
  { to: "/careers", label: "Careers" },
  { to: "/contact", label: "Contact" },
] as const;

export function Footer() {
  return (
    <footer className="on-dark overflow-hidden border-t border-border bg-surface-deep pb-24 pt-16 lg:pb-10 lg:pt-24">
      <div className="mx-auto max-w-[96rem] px-5 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <a
              href={mapsLink(SITE.mapQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="display mt-8 block max-w-xs text-2xl leading-tight hover:text-primary"
            >
              Chavala Capitol, Guttala Begumpet, Hyderabad
            </a>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted-foreground">{SITE.address}</p>
          </div>

          <div>
            <p className="eyebrow">Chavala Ventures</p>
            <ul className="mt-4 grid gap-1">
              {LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="display link-line text-[1.7rem] text-foreground/90 hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Selected projects</p>
            <ul className="mt-4 grid gap-1">
              {PROJECTS.slice(0, 6).map((p) => (
                <li key={p.slug}>
                  <Link
                    to="/projects/$slug"
                    params={{ slug: p.slug }}
                    className="display link-line text-[1.7rem] text-foreground/90 hover:text-foreground"
                  >
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Call us</p>
            <a href={SITE.phoneHref} className="display mt-4 block text-4xl hover:text-primary sm:text-5xl">
              {SITE.whatsappDisplay}
            </a>
            <ul className="mt-5 grid gap-2 text-sm text-muted-foreground">
              <li>
                <a href={SITE.officePhoneHref} className="link-line hover:text-foreground">
                  Office {SITE.officePhone}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink(GENERAL_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-line text-whatsapp"
                >
                  Chat on WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className="link-line break-all hover:text-foreground">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="display pointer-events-none mt-16 select-none whitespace-nowrap text-center text-[23vw] leading-[0.8] text-foreground/[0.06] lg:mt-20"
        >
          Chavala
        </p>

        <div className="mt-10 border-t border-border pt-6">
          <p className="max-w-5xl text-[0.7rem] leading-relaxed text-muted-foreground">
            <span className="text-foreground/80">Disclaimer.</span> The information on this website,
            including images, details, brochures and marketing materials, is for informational
            purposes only and is subject to change. Nothing on this website constitutes advertising,
            marketing, booking, selling or an offer for sale, or invitation to purchase a unit in
            any project of the Company, as per the Real Estate (Regulation and Development) Act,
            2016 ("RERA"). Please contact our Sales Team for the latest updated sales and marketing
            information.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <p className="eyebrow">Edition</p>
            <EditionSwitch />
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} Chavala Ventures Pvt. Ltd. All rights reserved.</p>
            <button
              type="button"
              onClick={() => {
                try {
                  sessionStorage.removeItem("cv-intro");
                } catch {
                  // Storage unavailable: nothing to clear.
                }
                window.dispatchEvent(new Event(REPLAY_EVENT));
              }}
              className="link-line cursor-pointer hover:text-foreground"
            >
              Replay intro
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
