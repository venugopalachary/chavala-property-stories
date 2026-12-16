import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { X } from "lucide-react";
import logoCream from "@/assets/chavala-logo-light.png.asset.json";
import logoNavy from "@/assets/chavala-logo-dark.png.asset.json";
import { Button } from "@/components/ui/button";
import { HERO_IMAGE, getProject, TESTIMONIALS } from "@/lib/projects";
import { FOUNDER, INFRA_WORKS } from "@/lib/company";
import { GENERAL_WHATSAPP_MESSAGE, SITE, whatsappLink } from "@/lib/site";
import { useEnquiry } from "./EnquiryDialog";
import { EditionSwitch } from "./EditionSwitch";
import { WhatsAppIcon } from "./icons";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Home", image: HERO_IMAGE },
  { to: "/projects", label: "Projects", image: getProject("chavala-capitol")?.image ?? HERO_IMAGE },
  { to: "/services", label: "What we do", image: INFRA_WORKS[1].image },
  { to: "/about", label: "Our story", image: FOUNDER.photo },
  { to: "/testimonials", label: "Testimonials", image: TESTIMONIALS[0]?.photo ?? HERO_IMAGE },
  { to: "/careers", label: "Careers", image: getProject("exciga")?.image ?? HERO_IMAGE },
  { to: "/contact", label: "Contact", image: getProject("chavala-hedgewoods")?.image ?? HERO_IMAGE },
] as const;

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cn("block shrink-0", className)} aria-label="Chavala Ventures home">
      <img src={logoCream.url} alt="Chavala Ventures" width={1000} height={320} className="logo-on-dark h-9 w-auto lg:h-10" />
      <img src={logoNavy.url} alt="Chavala Ventures" width={1000} height={320} className="logo-on-light h-9 w-auto lg:h-10" />
    </Link>
  );
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [preview, setPreview] = useState(0);
  const lastY = useRef(0);
  const enquiry = useEnquiry();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      // Step aside while reading down the page, return on the first scroll up.
      setHidden(y > 500 && y > lastY.current);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-at-top={!scrolled}
      className={cn(
        "fixed inset-x-0 top-0 z-40 text-foreground transition-[background-color,transform,padding] duration-500",
        scrolled ? "bg-background/80 py-3 backdrop-blur-md" : "py-5",
        hidden && !menuOpen && "-translate-y-full",
      )}
    >
      <div className="mx-auto grid max-w-[96rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 lg:px-10">
        <Logo />

        <div className="flex items-center gap-2">
          <a
            href={SITE.phoneHref}
            className="link-line mr-4 hidden text-sm text-foreground/85 lg:inline"
          >
            {SITE.whatsappDisplay}
          </a>
          <Button className="hidden sm:inline-flex" onClick={() => enquiry.open()}>
            Let's talk
          </Button>

          <EditionSwitch compact />

          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger asChild>
              <button
                type="button"
                className="group flex h-10 cursor-pointer items-center gap-3 rounded-full border border-input px-4 text-sm transition-colors hover:border-primary"
              >
                Menu
                <span aria-hidden="true" className="grid gap-[5px]">
                  <span className="block h-px w-5 bg-current transition-transform group-hover:translate-x-1" />
                  <span className="block h-px w-5 bg-current transition-transform group-hover:-translate-x-1" />
                </span>
              </button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content
                aria-describedby={undefined}
                className="fixed inset-0 z-50 overflow-y-auto bg-surface-deep text-foreground outline-hidden data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-4 data-[state=open]:duration-500"
              >
                <Dialog.Title className="sr-only">Menu</Dialog.Title>
                <div className="mx-auto flex min-h-full max-w-[96rem] flex-col px-5 pb-8 pt-5 lg:px-10">
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4">
                    <span onClick={() => setMenuOpen(false)}>
                      <Logo />
                    </span>
                    <Dialog.Close className="flex h-10 cursor-pointer items-center gap-3 rounded-full border border-input px-4 text-sm transition-colors hover:border-primary">
                      Close <X className="size-4" />
                    </Dialog.Close>
                  </div>

                  <div className="grid flex-1 gap-10 py-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-20 lg:py-6">
                    <nav aria-label="Main" onMouseLeave={() => setPreview(0)}>
                      <ul>
                        {NAV.map((item, i) => (
                          <li key={item.to} className="border-b border-border">
                            <Link
                              to={item.to}
                              activeOptions={{ exact: item.to === "/" }}
                              onClick={() => setMenuOpen(false)}
                              onMouseEnter={() => setPreview(i)}
                              onFocus={() => setPreview(i)}
                              className="group grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline py-3 text-foreground/70 transition-colors hover:text-foreground data-[status=active]:text-primary lg:py-3.5"
                            >
                              <span className="text-[0.65rem] tabular-nums tracking-widest text-muted-foreground">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              <span className="display text-[2.6rem] transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-3 sm:text-6xl lg:text-[4.2rem]">
                                {item.label}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </nav>

                    <div className="grid gap-8">
                      <div className="relative hidden aspect-[4/3] overflow-hidden lg:block">
                        {NAV.map((item, i) => (
                          <img
                            key={item.to}
                            src={item.image}
                            alt=""
                            loading="lazy"
                            width={800}
                            height={600}
                            className={cn(
                              "absolute inset-0 size-full object-cover transition-[opacity,scale] duration-700 ease-[var(--ease-out-expo)]",
                              preview === i ? "scale-100 opacity-100" : "scale-110 opacity-0",
                            )}
                          />
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center gap-4">
                        <p className="eyebrow">Edition</p>
                        <EditionSwitch />
                      </div>
                      <div className="grid gap-6 sm:grid-cols-2">
                        <div>
                          <p className="eyebrow">Call us</p>
                          <a href={SITE.phoneHref} className="display mt-2 block text-3xl hover:text-primary">
                            {SITE.whatsappDisplay}
                          </a>
                          <a href={SITE.officePhoneHref} className="mt-1 block text-sm text-muted-foreground hover:text-foreground">
                            Office {SITE.officePhone}
                          </a>
                        </div>
                        <div className="grid content-start gap-2">
                          <Button asChild variant="whatsapp">
                            <a href={whatsappLink(GENERAL_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer">
                              <WhatsAppIcon /> Chat on WhatsApp
                            </a>
                          </Button>
                          <Button
                            variant="outline"
                            onClick={() => {
                              setMenuOpen(false);
                              enquiry.open();
                            }}
                          >
                            Request a call back
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
