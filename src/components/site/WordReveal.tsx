import { useScrollProgress } from "@/hooks/use-scroll-progress";
import { cn } from "@/lib/utils";

/** A sentence whose words light up one by one as it scrolls up the screen. */
export function WordReveal({ text, className }: { text: string; className?: string }) {
  const ref = useScrollProgress<HTMLParagraphElement>("enter");
  const words = text.split(" ");

  return (
    <p ref={ref} className={cn("display", className)}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          style={{ opacity: `clamp(0.16, calc(var(--p) * ${words.length + 4} - ${i}), 1)` }}
        >
          {word}{" "}
        </span>
      ))}
    </p>
  );
}
