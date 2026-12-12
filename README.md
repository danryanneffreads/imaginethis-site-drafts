# ImagineThis.Site — Drafts

A staging repo for concept sites in progress. **Not connected to
Cloudflare Pages.** Nothing here goes live unless it is explicitly
copied into the production
[imaginethis-site](https://github.com/danryanneffreads/imaginethis-site)
repo and pushed from there.

## What's here

- `src/pages/concept/common-room-sandhaven/` — A complete concept
  site for **The Common Room at Sandhaven**, a fictional college-town
  inn on Lake Michigan with five song-themed rooms. Built as
  reference material for outreach to local inns and B&Bs.

## Run locally

```bash
nvm use            # Node 22.12.0 (or use a compatible version)
npm install
npm run dev        # http://localhost:4321
```

The first build downloads Astro, Tailwind, and the Cloudflare
adapter. Subsequent runs are quick.

## Build & preview

```bash
npm run build      # → dist/
npm run preview    # serve dist/ locally
```

## Promote a concept to production

1. Copy the relevant `src/pages/concept/<name>/` folder (plus any
   new `src/layouts/<Name>Layout.astro` and
   `src/components/<name>/`) into the production repo at the same
   paths.
2. Add the new concept to the home page concepts list in
   `src/pages/index.astro` if it should appear publicly.
3. Push from the production repo. Cloudflare auto-deploys.

## Why no Cloudflare connection?

Two-repo model:
- **imaginethis-site** — production, Cloudflare-connected, ships vetted work.
- **imaginethis-site-drafts** — sandbox, no Cloudflare, builds new ideas.

The sandbox is where Machine builds and where Dan iterates before
promoting a concept. The two never auto-sync. There is no path from
this repo to the live site except a deliberate file copy.

## Shared concept framework

New concepts use `src/layouts/ConceptLayout.astro` with named `header`, `footer`, and optional `head` slots. The shared `ConceptBar` identifies fictional sites and provides the return link. `ThemeToggle` is the only theme control; use `theme={false}` for intentionally light-only designs. The Common Room now uses the shared wrapper without changing its palette. See [AGENTS.md](AGENTS.md). When promoting a concept, include its required data, imagery and styles (do not replace production global CSS); remove the draft-specific return URL override.
