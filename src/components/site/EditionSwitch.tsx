import { Moon, Sun } from "lucide-react";
import { setEdition, useEdition, type Edition } from "@/hooks/use-edition";
import { cn } from "@/lib/utils";

const OPTIONS: { value: Edition; label: string; Icon: typeof Sun }[] = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "black", label: "Black", Icon: Moon },
];

/** Chooses between the light and black editions of the site. `compact` is the single header button. */
export function EditionSwitch({ compact = false, className }: { compact?: boolean; className?: string }) {
  const edition = useEdition();

  if (compact) {
    const next: Edition = edition === "black" ? "light" : "black";
    const Icon = edition === "black" ? Sun : Moon;
    return (
      <button
        type="button"
        onClick={() => setEdition(next)}
        aria-label={`Switch to ${next} edition`}
        title={`Switch to ${next} edition`}
        className={cn(
          "flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-input transition-colors hover:border-primary",
          className,
        )}
      >
        <Icon className="size-4" strokeWidth={1.5} />
      </button>
    );
  }

  return (
    <div role="radiogroup" aria-label="Edition" className={cn("inline-flex overflow-hidden rounded-full border border-input", className)}>
      {OPTIONS.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          role="radio"
          aria-checked={edition === value}
          onClick={() => setEdition(value)}
          className={cn(
            "flex h-10 cursor-pointer items-center gap-2 px-4 text-sm transition-colors",
            edition === value
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground",
          )}
        >
          <Icon className="size-4" strokeWidth={1.5} /> {label}
        </button>
      ))}
    </div>
  );
}
