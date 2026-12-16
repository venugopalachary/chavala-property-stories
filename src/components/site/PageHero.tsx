import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-border bg-surface-deep">
      <div className="mx-auto max-w-7xl px-5 pb-14 pt-36 lg:px-8 lg:pb-20 lg:pt-48">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-5 max-w-4xl text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">{title}</h1>
        {children && <div className="mt-6 max-w-2xl text-muted-foreground">{children}</div>}
      </div>
    </section>
  );
}
