import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useLocation } from "@tanstack/react-router";
import { CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { enquirySchema, INTERESTS } from "@/lib/enquiry";
import { projectWhatsappMessage, GENERAL_WHATSAPP_MESSAGE, whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";
import { cn } from "@/lib/utils";

interface Props {
  /** Unique prefix so several forms on one page keep distinct field ids. */
  idPrefix: string;
  project?: string;
  defaultInterest?: string;
  compact?: boolean;
}

export function EnquiryForm({ idPrefix, project = "", defaultInterest, compact = false }: Props) {
  const pathname = useLocation({ select: (l) => l.pathname });
  const send = useServerFn(submitEnquiry);
  const [interest, setInterest] = useState<string>(defaultInterest ?? INTERESTS[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failed, setFailed] = useState(false);

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => setFailed(!res.ok),
    onError: () => setFailed(true),
  });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (mutation.isPending) return;
    const fd = new FormData(e.currentTarget);
    const read = (k: string) => {
      const v = fd.get(k);
      return typeof v === "string" ? v : "";
    };
    const parsed = enquirySchema.safeParse({
      name: read("name"),
      phone: read("phone"),
      email: read("email"),
      interest,
      project,
      message: read("message"),
      sourcePage: pathname,
      company: read("company"),
    });
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setFailed(false);
    mutation.mutate({ data: parsed.data });
  };

  const waHref = whatsappLink(project ? projectWhatsappMessage(project) : GENERAL_WHATSAPP_MESSAGE);

  if (mutation.isSuccess && !failed) {
    return (
      <div className="flex flex-col items-start gap-4 py-6" role="status">
        <CheckCircle2 className="size-10 text-primary" />
        <h3 className="text-2xl">Thank you — we have your enquiry.</h3>
        <p className="text-sm text-muted-foreground">
          Our team will get in touch with you on the number you shared. Prefer to chat right away?
        </p>
        <Button asChild variant="whatsapp" size="lg">
          <a href={waHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> Chat on WhatsApp
          </a>
        </Button>
      </div>
    );
  }

  const field = (name: string) => `${idPrefix}-${name}`;

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-4">
      <div role="radiogroup" aria-label="I am a" className="flex flex-wrap gap-2">
        {INTERESTS.map((opt) => (
          <button
            key={opt}
            type="button"
            role="radio"
            aria-checked={interest === opt}
            onClick={() => setInterest(opt)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
              interest === opt
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground",
            )}
          >
            {opt}
          </button>
        ))}
      </div>

      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <div className="grid gap-1.5">
          <Label htmlFor={field("name")}>Name</Label>
          <Input id={field("name")} name="name" autoComplete="name" aria-invalid={!!errors["name"]} />
          {errors["name"] && <p className="text-xs text-destructive">{errors["name"]}</p>}
        </div>
        <div className="grid gap-1.5">
          <Label htmlFor={field("phone")}>Phone</Label>
          <Input
            id={field("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91"
            aria-invalid={!!errors["phone"]}
          />
          {errors["phone"] && <p className="text-xs text-destructive">{errors["phone"]}</p>}
        </div>
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor={field("email")}>
          Email <span className="text-muted-foreground">(optional)</span>
        </Label>
        <Input
          id={field("email")}
          name="email"
          type="email"
          autoComplete="email"
          aria-invalid={!!errors["email"]}
        />
        {errors["email"] && <p className="text-xs text-destructive">{errors["email"]}</p>}
      </div>

      <div className="grid gap-1.5">
        <Label htmlFor={field("message")}>
          Message <span className="text-muted-foreground">(optional)</span>
        </Label>
        <Textarea
          id={field("message")}
          name="message"
          rows={compact ? 2 : 3}
          placeholder={project ? `I'd like to know more about ${project}` : "Tell us what you are looking for"}
        />
      </div>

      {/* Hidden from people; bots fill it in. */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={field("company")}>Company</label>
        <input id={field("company")} name="company" tabIndex={-1} autoComplete="off" />
      </div>

      {failed && (
        <p className="text-sm text-destructive" role="alert">
          We couldn't send your enquiry. Please try again, or message us on WhatsApp.
        </p>
      )}

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button type="submit" size="lg" disabled={mutation.isPending} className="sm:flex-1">
          {mutation.isPending && <Loader2 className="animate-spin" />}
          Request a call back
        </Button>
        <Button asChild variant="whatsapp" size="lg" className="sm:flex-1">
          <a href={waHref} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon /> WhatsApp instead
          </a>
        </Button>
      </div>
    </form>
  );
}
