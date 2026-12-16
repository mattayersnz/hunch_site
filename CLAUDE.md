# CLAUDE.md

The page at https://hunch.tech. Usually checked out as the submodule `web/` inside the Hunch
app repo. **A push to `main` is a production release**: Vercel deploys it. Push here first,
then record the new commit in the Hunch repo.

## What the page is for

Hunch is for forming your own intuition: a felt sense, beyond words, that guides creative,
design and engineering decisions. A language model does not have yours. The page says that
first, then shows how a note and its map (`.md` and `.html`) help you work with it.

Say only what the app does. It runs on Mac and iPhone. Command-line agents are Mac only.

## How it fits together

- `site/app/page.tsx` is the page. `globals.css` holds the whole look: near-black, one yellow,
  system sans for reading and monospace for labels. Squared shapes with rounded
  corners (`--radius`, `--radius-control`), hairlines, no shadows, no circles or arcs.
- `site/app/note-map-demo.tsx` is the demo. `site/lib/hunch-shim.ts` gives the map the same
  `window.hunch` the app does (`HTMLMapBridge.swift` there), so keep names and the `conflict`
  rule in step with it. Only `read`, `write` and `onChange` exist here.
- `site/public/maps/studio.{md,html}` are a real Hunch note and map, offered for download. The
  map must stay one offline file using only the documented API, and must change only the line
  being moved. `npm test` checks that.
- The frame is `sandbox="allow-scripts"` with a no-network policy, as in the app. Keep both.

Needs Node 22.18+. Vercel's Root Directory is `site`. There are no environment variables.

Until December 2026 this repo was hunch_models, a site, API and database for publishing notes
as scenes. That was removed; the history has it.
