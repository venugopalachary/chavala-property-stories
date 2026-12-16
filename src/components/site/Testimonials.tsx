import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { TESTIMONIALS } from "@/lib/projects";
import { cn } from "@/lib/utils";

function initials(name: string) {
  return name
    .replace(/^(Dr\.|C\.)\s*/, "")
    .split(" ")
    .slice(0, 2)
    .map((w) => w.charAt(0))
    .join("");
}

export function Portrait({ name, photo, className }: { name: string; photo?: string | undefined; className?: string }) {
  return photo ? (
    <img
      src={photo}
      alt={name}
      loading="lazy"
      width={400}
      height={500}
      className={cn("object-cover object-top grayscale", className)}
    />
  ) : (
    <span
      aria-hidden="true"
      className={cn("display flex items-center justify-center bg-card text-3xl text-primary", className)}
    >
      {initials(name)}
    </span>
  );
}

/** Customer letters: pick a face to read their words. */
export function Testimonials() {
  const [i, setI] = useState(0);
  const total = TESTIMONIALS.length;
  const t = TESTIMONIALS[i] ?? TESTIMONIALS[0];
  if (!t) return null;

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)] lg:gap-24">
      <div>
        <p className="eyebrow">Happy customers</p>
        <h2 className="mt-4 text-5xl sm:text-6xl">
          Testimonials of <em>trust</em>.
        </h2>
        <p className="mt-6 max-w-sm text-muted-foreground">
          Our customers gave us their trust and we are happy to report that we were able to respond
          in kind with transparency, dedication, and on-time delivery.
        </p>
        <Link to="/testimonials" className="link-line mt-8 inline-flex items-center gap-2 pb-1 text-sm text-primary">
          Read every letter <ArrowRight className="size-4" />
        </Link>
      </div>

      <div>
        <figure key={i} className="animate-in fade-in slide-in-from-bottom-3 duration-700" aria-live="polite">
          <blockquote className="display text-[2rem] leading-[1.08] sm:text-5xl sm:leading-[1.05]">
            “{t.quote}”
          </blockquote>
          <figcaption className="mt-8">
            <span className="block font-medium">{t.name}</span>
            <span className="eyebrow mt-1 block">{t.role}</span>
          </figcaption>
        </figure>

        <div className="mt-10 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4 border-t border-border pt-6">
          <ul className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-1">
            {TESTIMONIALS.map((p, idx) => (
              <li key={p.name} className="shrink-0">
                <button
                  type="button"
                  aria-label={`Read ${p.name}'s words`}
                  aria-pressed={i === idx}
                  onClick={() => setI(idx)}
                  className={cn(
                    "block size-14 cursor-pointer overflow-hidden transition-[opacity,outline-color] outline outline-1 outline-offset-2",
                    i === idx ? "opacity-100 outline-primary" : "opacity-45 outline-transparent hover:opacity-80",
                  )}
                >
                  <Portrait name={p.name} photo={p.photo} className="size-full text-lg" />
                </button>
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label="Previous testimonial"
              onClick={() => setI((v) => (v - 1 + total) % total)}
              className="flex size-12 cursor-pointer items-center justify-center border border-input transition-colors hover:border-primary hover:text-primary"
            >
              <ArrowLeft className="size-4" />
            </button>
            <button
              type="button"
              aria-label="Next testimonial"
              onClick={() => setI((v) => (v + 1) % total)}
              className="flex size-12 cursor-pointer items-center justify-center border border-input transition-colors hover:border-primary hover:text-primary"
            >
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
