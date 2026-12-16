import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { GENERAL_WHATSAPP_MESSAGE, mapsLink, SITE, whatsappLink } from "@/lib/site";
import { PROJECTS } from "@/lib/projects";
import { Logo } from "./Header";
import { WhatsAppIcon } from "./icons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-deep pb-24 pt-16 lg:pb-12">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr] lg:px-8">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
            A three-generation family of builders shaping homes and workspaces in Hyderabad since
            1984.
          </p>
        </div>

        <div>
          <h2 className="eyebrow font-sans">Explore</h2>
          <ul className="mt-5 grid gap-3 text-sm text-foreground/80">
            <li><Link to="/projects" className="hover:text-primary">All projects</Link></li>
            <li><Link to="/about" className="hover:text-primary">About us</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="eyebrow font-sans">Featured</h2>
          <ul className="mt-5 grid gap-3 text-sm text-foreground/80">
            {PROJECTS.slice(0, 4).map((p) => (
              <li key={p.slug}>
                <Link to="/projects/$slug" params={{ slug: p.slug }} className="hover:text-primary">
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="eyebrow font-sans">Head office</h2>
          <ul className="mt-5 grid gap-4 text-sm text-foreground/80">
            <li>
              <a href={mapsLink(SITE.mapQuery)} target="_blank" rel="noopener noreferrer" className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 hover:text-primary">
                <MapPin className="mt-0.5 size-4 text-primary" /> <span>{SITE.address}</span>
              </a>
            </li>
            <li>
              <a href={SITE.officePhoneHref} className="flex items-center gap-3 hover:text-primary">
                <Phone className="size-4 text-primary" /> {SITE.officePhone}
              </a>
            </li>
            <li>
              <a href={whatsappLink(GENERAL_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-primary">
                <WhatsAppIcon className="size-4 text-whatsapp" /> {SITE.whatsappDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 break-all hover:text-primary">
                <Mail className="size-4 shrink-0 text-primary" /> {SITE.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl border-t border-border px-5 pt-8 lg:px-8">
        <p className="text-xs leading-relaxed text-muted-foreground">
          <span className="font-semibold text-foreground/80">Disclaimer.</span> The information on
          this website, including images, details, brochures and marketing materials, is for
          informational purposes only and is subject to change. Nothing on this website constitutes
          advertising, marketing, booking, selling or an offer for sale, or invitation to purchase a
          unit in any project of the Company, as per the Real Estate (Regulation and Development)
          Act, 2016 ("RERA"). Please contact our Sales Team for the latest updated sales and
          marketing information.
        </p>
        <p className="mt-6 text-xs text-muted-foreground">
          © {new Date().getFullYear()} Chavala Ventures Pvt. Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
