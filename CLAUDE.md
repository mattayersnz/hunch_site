# CLAUDE.md

The page at https://hunch.tech. Usually checked out as the submodule `web/` inside the Hunch
app repo. **A push to `main` is a production release**: Vercel deploys it. Push here first,
then record the new commit in the Hunch repo.

## What the page is for

Intuition, a sense felt in the body, is key to the creative process. Notes and maps (`.md`
and `.html`) are not that sense, and the page says so. They prompt it: you see an idea in
words or in a shape you can move, and notice how you respond. An agent can make a map; it has
no body, so the sensing stays the person's.

**Keep it short.** The page is four parts: the headline beside a live map, how it works in
three steps, six things a page can be, and what the app is. Each idea is said once. It was about 900 words
in six sections, with the note and its map explained four ways, until 18 December 2026. Detail
belongs in the docs.

**Say “HTML page”, not “map”.** The app and the docs call it a map, and on this page that was
too abstract: say it is an HTML file, that it can be made into anything, and that it is linked to
the note. `/map` appears once, as the command you type.

Say only what the app does. It runs on Mac and iPhone. Command-line agents are Mac only.

## How it fits together

- `site/app/page.tsx` is the page. `globals.css` holds the whole look: near-black, one yellow,
  system sans for reading and monospace for labels. Squared shapes with rounded
  corners (`--radius`, `--radius-control`), hairlines, no shadows, no circles or arcs.
- `site/app/pages.tsx` is “The page can be anything”: six pictures as unlike each other as
  possible. Show only pages that would run in Hunch.
- `site/app/note-map-demo.tsx` is the demo. It opens on the map, with the note’s
  lines under it. The frame mounts after the page is listening, because the map asks for the note
  as it loads. `site/lib/hunch-shim.ts` gives the map the same
  `window.hunch` the app does (`HTMLMapBridge.swift` there), so keep names and the `conflict`
  rule in step with it. Only `read`, `write` and `onChange` exist here.
- `site/public/maps/studio.{md,html}` are a real Hunch note and map, linked from the docs. The map
  must stay one offline file using only the documented API, and must change only the line being
  moved. `npm test` checks that.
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
