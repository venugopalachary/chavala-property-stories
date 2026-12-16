<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Site content (projects, testimonials) lives in `src/lib/projects.ts` and contact details/WhatsApp helpers in `src/lib/site.ts`; pages read from there. Why: one place to update a number or project.
- Every enquiry form uses `EnquiryForm` and the `submitEnquiry` server function, which stores the row in `enquiries` then calls `notifyOwner`. Why: no lead may depend on WhatsApp or email alone.
- WhatsApp links are built with `whatsappLink()`; project pages prefill the project name. Why: consistent number and message.
- Shared chrome (Header, Footer, FloatingActions, EnquiryProvider) is mounted in `src/routes/__root.tsx`. Colours are tokens in `src/styles.css`.
- Two editions: `:root` holds the light tokens, `.dark` on `<html>` the black ones; `useEdition`/`EditionSwitch` flip the class and the head script in `__root.tsx` applies the saved choice before paint. Why: no flash and one source of truth.
- Any section with text over a photo gets `on-dark` (dark tokens in both editions), plus `data-dark-top` when it is the first thing on the page so the floating header turns light over it. Why: text over photos must stay readable in the light edition.
- Scroll animations use `Reveal`; nothing auto-advances on a timer.

- Inner page breadcrumbs use `SiteBreadcrumbs` and derive labels from the active route and project content. Why: one consistent, non-empty navigation trail.
- Primary action fills use the logo-aligned brand token; text links use contrast-adjusted primary tokens in each edition. Why: brand consistency without sacrificing readability.
- Footer stone lettering uses a bounded canvas reveal, suspends off-screen, and settles immediately for reduced motion. Why: architectural interaction without an always-running particle library.
