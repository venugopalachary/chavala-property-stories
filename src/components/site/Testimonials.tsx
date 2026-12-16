import { useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TESTIMONIALS } from "@/lib/projects";

export function Testimonials() {
  const [i, setI] = useState(0);
  const total = TESTIMONIALS.length;
  const t = TESTIMONIALS[i] ?? TESTIMONIALS[0];

  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-20">
      <div>
        <p className="eyebrow">Happy customers</p>
        <h2 className="mt-4 text-4xl sm:text-5xl">Trust, returned in kind.</h2>
        <p className="mt-5 max-w-sm text-muted-foreground">
          Our customers gave us their trust and we responded with transparency, dedication and
          on-time delivery.
        </p>
        <div className="mt-8 flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            aria-label="Previous testimonial"
            onClick={() => setI((v) => (v - 1 + total) % total)}
          >
            <ArrowLeft />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Next testimonial"
            onClick={() => setI((v) => (v + 1) % total)}
          >
            <ArrowRight />
          </Button>
          <span className="ml-2 text-sm tabular-nums text-muted-foreground">
            {String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>
        </div>
      </div>

      <figure key={i} className="animate-in fade-in slide-in-from-right-4 duration-500" aria-live="polite">
        <Quote className="size-10 text-primary" />
        <blockquote className="mt-6 font-display text-2xl leading-snug sm:text-3xl lg:text-4xl lg:leading-tight">
          {t.quote}
        </blockquote>
        <figcaption className="mt-8 flex items-center gap-4">
          <span className="h-px w-10 bg-primary" />
          <span>
            <span className="block font-semibold">{t.name}</span>
            <span className="block text-sm text-muted-foreground">{t.role}</span>
          </span>
        </figcaption>
      </figure>
    </div>
  );
}
