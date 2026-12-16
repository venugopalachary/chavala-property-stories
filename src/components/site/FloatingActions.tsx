import { useLocation } from "@tanstack/react-router";
import { MessageSquareText, Phone } from "lucide-react";
import { getProject } from "@/lib/projects";
import { GENERAL_WHATSAPP_MESSAGE, projectWhatsappMessage, SITE, whatsappLink } from "@/lib/site";
import { useEnquiry } from "./EnquiryDialog";
import { WhatsAppIcon } from "./icons";

/** WhatsApp, call and enquiry always within reach: a bottom bar on phones, a floating button on desktop. */
export function FloatingActions() {
  const enquiry = useEnquiry();
  const pathname = useLocation({ select: (l) => l.pathname });
  const slug = pathname.startsWith("/projects/") ? pathname.split("/")[2] : undefined;
  const project = slug ? getProject(slug) : undefined;
  const waHref = whatsappLink(
    project ? projectWhatsappMessage(project.name) : GENERAL_WHATSAPP_MESSAGE,
  );

  return (
    <>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group fixed bottom-6 right-6 z-40 hidden items-center gap-3 lg:flex"
      >
        <span className="pointer-events-none translate-x-2 rounded-full bg-card px-4 py-2 text-sm opacity-0 shadow-lift transition-all group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100">
          Chat on WhatsApp
        </span>
        <span className="animate-pulse-ring flex size-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground transition-transform group-hover:scale-105">
          <WhatsAppIcon className="size-7" />
        </span>
      </a>

      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      >
        <a href={SITE.phoneHref} className="flex flex-col items-center gap-1 py-2.5 text-[0.7rem] font-medium">
          <Phone className="size-5 text-primary" /> Call
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 bg-whatsapp py-2.5 text-[0.7rem] font-semibold text-whatsapp-foreground"
        >
          <WhatsAppIcon className="size-5" /> WhatsApp
        </a>
        <button
          type="button"
          onClick={() => enquiry.open(project?.name)}
          className="flex flex-col items-center gap-1 py-2.5 text-[0.7rem] font-medium"
        >
          <MessageSquareText className="size-5 text-primary" /> Enquire
        </button>
      </nav>
    </>
  );
}
