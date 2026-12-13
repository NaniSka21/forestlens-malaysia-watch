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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## ForestLens architecture
- Keep each workspace section in its own TanStack route; shared navigation wraps the root Outlet so links remain independently addressable.
- Environmental reads live in environment.functions.ts and environment.server.ts; query keys include country and window, and provider failures return explicit unavailable status instead of fabricated values.
- Dynamically import Leaflet inside effects; use EPSG4326 for EOX WGS84 mosaics and Web Mercator for public OpenStreetMap tiles to preserve alignment without a keyed basemap.
- Community writes validate server-side and force unverified/self_reported status; researcher profile and AI functions use requireSupabaseAuth to protect private data and inference.
- Keep the decorative forest landscape separate from geographic evidence; its SVG uses shared semantic tokens and represents no measured environmental data.
- Start the workspace in the light green theme with a matching server-rendered document, retaining the dark-mode toggle to avoid a theme flash.

- AfterMath routes share the ForestLens shell and recovery query; pilot provenance stays in Cloud case/event fields so historical sources remain inspectable.
- Recovery currency uses source publication dates, never import timestamps; source classifications do not establish independently verified completion.
- Pilot rows use the reserved zero UUID as an editorial identifier, not a real account; approximate OSM campus points never imply entrances or measured damage footprints.
