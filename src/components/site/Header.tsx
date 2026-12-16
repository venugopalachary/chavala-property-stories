import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { GENERAL_WHATSAPP_MESSAGE, SITE, whatsappLink } from "@/lib/site";
import { useEnquiry } from "./EnquiryDialog";
import { RoofMark, WhatsAppIcon } from "./icons";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("flex flex-col leading-none", className)} aria-label="Chavala Ventures home">
      <RoofMark className="-mb-0.5 ml-[18%] h-3.5 w-9 text-primary" />
      <span className="font-display text-2xl tracking-[0.2em]">CHAVALA</span>
      <span className="mt-1 text-[0.5rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground">
        {SITE.tagline}
      </span>
    </Link>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const enquiry = useEnquiry();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,padding] duration-300",
        scrolled
          ? "border-b border-border bg-background/85 py-3 backdrop-blur-md"
          : "border-b border-transparent py-5",
      )}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 lg:grid-cols-[auto_1fr_auto] lg:px-8">
        <Logo />

        <nav className="hidden justify-center gap-9 lg:flex" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className="relative py-1 text-sm text-foreground/75 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-primary after:transition-transform hover:text-foreground hover:after:scale-x-100 data-[status=active]:text-foreground data-[status=active]:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={SITE.phoneHref}
            className="hidden items-center gap-2 px-2 text-sm text-foreground/80 hover:text-foreground xl:flex"
          >
            <Phone className="size-4 text-primary" /> {SITE.whatsappDisplay}
          </a>
          <Button className="hidden lg:inline-flex" onClick={() => enquiry.open()}>
            Enquire now
          </Button>

          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[86vw] flex-col gap-0 border-border bg-background sm:max-w-sm">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav className="mt-10 flex flex-col" aria-label="Mobile">
                {NAV.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    activeOptions={{ exact: item.to === "/" }}
                    onClick={() => setMenuOpen(false)}
                    className="border-b border-border py-4 font-display text-3xl text-foreground/80 data-[status=active]:text-primary"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto grid gap-3 pb-4">
                <Button
                  size="lg"
                  onClick={() => {
                    setMenuOpen(false);
                    enquiry.open();
                  }}
                >
                  Enquire now
                </Button>
                <Button asChild variant="whatsapp" size="lg">
                  <a href={whatsappLink(GENERAL_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon /> WhatsApp us
                  </a>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <a href={SITE.phoneHref}>
                    <Phone /> Call {SITE.whatsappDisplay}
                  </a>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
