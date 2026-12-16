import { createServerFn } from "@tanstack/react-start";
import { notifyOwner } from "@lovable.dev/email-js";
import { enquirySchema } from "./enquiry";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => {
    const id = crypto.randomUUID();
    const isBot = data.company.length > 0;
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("enquiries").insert({
      id,
      name: data.name,
      phone: data.phone,
      email: data.email || null,
      interest: data.interest,
      project: data.project || null,
      message: data.message || null,
      source_page: data.sourcePage || null,
      flagged_as_bot: isBot,
    });
    if (error) {
      console.error("enquiry insert failed", error.message);
      return { ok: false as const };
    }
    if (isBot) return { ok: true as const };

    const lines = [
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      data.email ? `Email: ${data.email}` : null,
      `Enquiring as: ${data.interest}`,
      data.project ? `Project: ${data.project}` : null,
      data.sourcePage ? `Sent from: ${data.sourcePage}` : null,
      "",
      data.message || "(no message)",
    ].filter((l): l is string => l !== null);

    const result = await notifyOwner(
      {
        subject: "New enquiry from the Chavala Ventures website",
        text: lines.join("\n"),
        ...(data.email ? { replyTo: data.email } : {}),
      },
      { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `enquiry-${id}` },
    );
    console.log("owner notification", JSON.stringify(result));
    return { ok: true as const };
  });
