import { useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

/** Full-screen image viewer with arrow-key and button navigation. */
export function Lightbox({
  images,
  index,
  onIndex,
}: {
  images: LightboxImage[];
  index: number | null;
  onIndex: (index: number | null) => void;
}) {
  const total = images.length;
  const current = index === null ? undefined : images[index];

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onIndex((index + 1) % total);
      if (e.key === "ArrowLeft") onIndex((index - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, total, onIndex]);

  return (
    <Dialog.Root open={index !== null} onOpenChange={(open) => !open && onIndex(null)}>
      <Dialog.Portal>
        <Dialog.Overlay className="on-dark fixed inset-0 z-[75] bg-surface-deep/95 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="on-dark fixed inset-0 z-[76] flex flex-col p-4 outline-hidden data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:p-8"
        >
          <div className="flex items-center justify-between gap-4">
            <Dialog.Title className="eyebrow font-sans">
              {index !== null && `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`}
              {current?.caption && <span className="ml-3 text-foreground">{current.caption}</span>}
            </Dialog.Title>
            <Dialog.Close
              aria-label="Close viewer"
              className="flex size-11 cursor-pointer items-center justify-center border border-border transition-colors hover:border-primary hover:text-primary"
            >
              <X className="size-5" />
            </Dialog.Close>
          </div>

          <div className="relative mt-4 min-h-0 flex-1">
            {current && (
              <img
                key={current.src}
                src={current.src}
                alt={current.alt}
                className="absolute inset-0 size-full object-contain animate-in fade-in-0 duration-300"
              />
            )}
          </div>

          {total > 1 && index !== null && (
            <div className="mt-4 flex justify-center gap-3">
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => onIndex((index - 1 + total) % total)}
                className="flex size-12 cursor-pointer items-center justify-center border border-border transition-colors hover:border-primary hover:text-primary"
              >
                <ArrowLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => onIndex((index + 1) % total)}
                className="flex size-12 cursor-pointer items-center justify-center border border-border transition-colors hover:border-primary hover:text-primary"
              >
                <ArrowRight className="size-5" />
              </button>
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
