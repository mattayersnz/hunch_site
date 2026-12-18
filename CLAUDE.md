# CLAUDE.md

The page at https://hunch.tech. Usually checked out as the submodule `web/` inside the Hunch
app repo. **A push to `main` is a production release**: Vercel deploys it. Push here first,
then record the new commit in the Hunch repo.

## What the page is for

Intuition, a sense felt in the body, is key to the creative process. Notes and maps (`.md`
and `.html`) are not that sense, and the page says so. They prompt it: you see an idea in
words or in a shape you can move, and notice how you respond. The page says what intuition
is first, then shows how a note and its map prompt it. An agent can make a map; it has no
body, so the sensing stays the person's.

Say only what the app does. It runs on Mac and iPhone. Command-line agents are Mac only.

## How it fits together

- `site/app/page.tsx` is the page. `globals.css` holds the whole look: near-black, one yellow,
  system sans for reading and monospace for labels. Squared shapes with rounded
  corners (`--radius`, `--radius-control`), hairlines, no shadows, no circles or arcs.
- `site/app/shapes.tsx` is the figure in “Why maps”: one note and four maps of it, each showing
  what a line of text can't. The figures use the note's own numbers, to scale.
- `site/app/uses.tsx` is “When it helps”: a situation, the note's lines, the map of them and
  the `/map` request. Show only maps Hunch can make.
- `site/app/note-map-demo.tsx` is the demo. `site/lib/hunch-shim.ts` gives the map the same
  `window.hunch` the app does (`HTMLMapBridge.swift` there), so keep names and the `conflict`
  rule in step with it. Only `read`, `write` and `onChange` exist here.
- `site/public/maps/studio.{md,html}` are a real Hunch note and map, offered for download. The
  map must stay one offline file using only the documented API, and must change only the line
  being moved. `npm test` checks that.
- `site/public/docs.md` is the docs for agents making maps. `site/app/docs` renders it, so
  https://hunch.tech/docs and `/docs.md` are the same words. Keep it in step with “HTML maps”
  in `hunch/Resources/config-README.md` in the Hunch repo. `npm test` checks its example.
- `site/content/privacy.md` and `support.md` are https://hunch.tech/privacy and `/support`. The
  App Store listing and the app's Settings link to them. When the app changes what it stores,
  who an agent can send notes to or how it asks, change the privacy page and its date too.
- The frame is `sandbox="allow-scripts"` with a no-network policy, as in the app. Keep both.

Needs Node 22.18+. Vercel's Root Directory is `site`. There are no environment variables.

Until December 2026 this repo was hunch_models, a site, API and database for publishing notes
as scenes. That was removed; the history has it.
