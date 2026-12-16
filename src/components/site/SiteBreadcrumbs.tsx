import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { getProject } from "@/lib/projects";
import { cn } from "@/lib/utils";

const PAGE_NAMES: Record<string, string> = {
  projects: "Projects",
  services: "What we do",
  about: "Our story",
  testimonials: "Testimonials",
  careers: "Careers",
  contact: "Contact",
};

export function SiteBreadcrumbs({ className }: { className?: string }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const parts = pathname.split("/").filter(Boolean);
  const section = parts[0];
  if (!section || !PAGE_NAMES[section]) return null;
  const project = section === "projects" && parts[1] ? getProject(parts[1]) : undefined;

  return (
    <nav aria-label="Breadcrumb" className={cn("text-sm text-foreground/80", className)}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <li><Link to="/" className="transition-colors hover:text-primary">Home</Link></li>
        <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
        {project ? (
          <>
            <li><Link to="/projects" className="transition-colors hover:text-primary">Projects</Link></li>
            <li aria-hidden="true"><ChevronRight className="size-3.5" /></li>
            <li aria-current="page" className="font-medium text-foreground">{project.name}</li>
          </>
        ) : (
          <li aria-current="page" className="font-medium text-foreground">{PAGE_NAMES[section]}</li>
        )}
      </ol>
    </nav>
  );
}