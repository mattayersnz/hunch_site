# CLAUDE.md

The page at https://hunch.tech. Usually checked out as the submodule `web/` inside the Hunch
app repo. **A push to `main` is a production release**: Vercel deploys it. Push here first,
then record the new commit in the Hunch repo.

## What the page is for

**The problem.** Someone keeps their work in a Markdown file. Then there are more people, more
AI agents and more moving parts, and the file becomes too much to work with. This is Matt's own
experience of using Hunch, and it is what the page is about.

**The answer.** An HTML page made for that one note arranges the work in a way that suits the
project. What matters is brought up and the rest is quiet, so there is time for it.

**Markdown is half of the answer.** Each line of the note is a small piece of information that
any app, person, script or agent can read and change, and the HTML page works straight from it.
That is what “a micro database” means here, Matt's own words for it. The opening says it and the
second part explains it, so nobody expects tables or queries.

**Intuition is the reason, not the headline.** Good decisions come from staying with what matters
long enough to sense what it needs. An agent can arrange a page; what matters is the person's to
say. The opening is one short paragraph that gives each file one job: the Markdown file holds the
work, the HTML page shows it in the way that makes sense for you, and Hunch links the two. Matt
took intuition out of it on 22 December 2026, so that is the fourth part's to say. Never say that
intuition guides you: it helps you figure out what's needed. Versions that led with feeling and
ones that led with the feature were both turned down: lead with the problem.

**Keep it short.** The page is five parts: the problem and answer beside a working Hunch window,
the note as a micro database, a page for each project and how to get one, taking your time with
what matters, and why Markdown keeps it open. Each idea is said once. Detail belongs in the docs.

**Words on the left, the live thing on the right.** Headings are left-aligned, with a hairline
between sections. A centred version was tried and turned down the same day.

**Say “HTML page”, not “map”.** “Map” was too abstract. Say it is an HTML file, that it can be made
into anything, and that it is linked to the note. `/html` appears once, as the command you type.
The app and the docs say the same since 19.5.5, when the command stopped being `/map`. Only the
code, and the addresses under `/maps/`, still use the old word.

Say only what the app does. It runs on Mac and iPhone. Command-line agents are Mac only.

## How it fits together

- `site/app/page.tsx` is the page. `globals.css` holds the whole look: near-black, one yellow,
  system sans for reading and monospace for labels. Squared shapes with rounded
  corners (`--radius`, `--radius-control`), hairlines, no shadows, no circles or arcs.
- `site/app/pages.tsx` is “Every project can have its own page”: six ways to arrange work, as
  unlike each other as possible. Show only pages that would run in Hunch.
- `site/app/hunch-window.tsx` is the working window at the top. Its corners, button sizes and
  pixel icons are the app's own (`HeaderLayout`, `HeaderPixels` and `MenuGlyph` there), so keep
  them in step. It opens on the note and turns to the page once, by itself, unless someone has
  touched it or asked for less motion. Hide a side with opacity and `inert`, never
  `visibility`, which stops the browser drawing the frame.
- `site/app/linked-demo.tsx` is the side-by-side view, which the app doesn't have: it shows one
  side at a time. A changed line is lit in both. “Add the next message” writes a line from a
  person or an agent into the note; `site/lib/garden.ts` holds the messages and where each goes.
- `site/app/linked-note.ts` joins a note to its page for both demos. The frame mounts after it is
  listening, because the map asks for the note as it loads. `site/lib/hunch-shim.ts` gives the
  map the same `window.hunch` the app does (`HTMLMapBridge.swift` there), so keep names and the
  `conflict` rule in step with it. Only `read`, `write` and `onChange` exist here.
- `site/public/maps/garden.{md,html}` is the example in both demos: a community garden, all
  invented, and long enough to show the problem. Bringing a job up adds ` !`, Hunch's own focus
  marker. `studio.{md,html}` is the one the docs link to. Both are real Hunch notes and
  maps. Each map must stay one offline file using only the documented API, and must change only
  the line being changed. `npm test` checks that.
- `site/public/docs.md` is the docs for agents making maps. `site/app/docs` renders it, so
  https://hunch.tech/docs and `/docs.md` are the same words. Keep it in step with “HTML pages”
  in `hunch/Resources/config-README.md` in the Hunch repo. `npm test` checks its example.
- `site/content/privacy.md` and `support.md` are https://hunch.tech/privacy and `/support`. The
  App Store listing and the app's Settings link to them. When the app changes what it stores,
  who an agent can send notes to or how it asks, change the privacy page and its date too.
- The frame is `sandbox="allow-scripts"` with a no-network policy, as in the app. Keep both.

Needs Node 22.18+. Vercel's Root Directory is `site`. There are no environment variables.

Until December 2026 this repo was hunch_models, a site, API and database for publishing notes
as scenes. That was removed; the history has it.
