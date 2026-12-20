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

- The instrument catalog (names, prices, condition, photos) and the shop name live only in `src/lib/instruments.ts`; pages read from it. Why: one place to change stock or rename the shop.
- Product photos are Lovable asset pointers in `src/assets/*.asset.json`, never binaries in the repo. Why: keeps the repository light.
- Format prices with `formatPrice`, not `toLocaleString`. Why: locale formatting can differ between server and browser and break hydration.
- Requests and card orders go through the server functions in `src/lib/purchase-requests.functions.ts`, which call `storePurchaseRequest` (`purchase-requests.server.ts`): it stores a row in `purchase_requests` with the server admin client, then emails the project owner with `notifyOwner`. The table has no visitor-facing policies. Why: visitors must never read other people's requests.
- Form validation rules live in `src/lib/purchase-requests.ts` and are shared by the forms and the server.
- Card payment is simulated: card details are validated in the browser with `cardProblem` and are never sent to the server, stored or logged. Why: the shop is fictional and has no payment provider.
- Company details for the footer live only in `src/lib/company.ts`.
