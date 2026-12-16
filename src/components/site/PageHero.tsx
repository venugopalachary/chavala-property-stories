import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SiteBreadcrumbs } from "./SiteBreadcrumbs";

export function PageHero({
  eyebrow,
  title,
  children,
  image,
  imageAlt = "",
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  /** Optional photo behind the title. */
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section
      {...(image ? { "data-dark-top": "" } : {})}
      className={cn("relative isolate overflow-hidden border-b border-border bg-surface-deep", image && "on-dark")}
    >
      {image && (
        <>
          <img
            src={image}
            alt={imageAlt}
            fetchPriority="high"
            width={1600}
            height={900}
            className="animate-slow-zoom absolute inset-0 -z-20 size-full object-cover opacity-45"
          />
          <div className="scrim absolute inset-0 -z-10" />
        </>
      )}
      <div className="mx-auto max-w-[96rem] px-5 pb-12 pt-40 lg:px-10 lg:pb-16 lg:pt-56">
        <SiteBreadcrumbs className="mb-8" />
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-5xl text-[3.4rem] leading-[0.94] sm:text-7xl lg:text-[7.5rem]">
          {title}
        </h1>
        {children && <div className="mt-8 max-w-xl text-muted-foreground">{children}</div>}
      </div>
    </section>
  );
}
