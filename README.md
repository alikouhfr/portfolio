# Portfolio — 2026 edition

Ali Kouhfar's portfolio. A single-page, trilingual (EN / DE / FA, real RTL) Next.js 16 app
built from scratch: **Girih** — a design system drawn on Persian eight-fold geometry.
Night-lapis, lime plaster, one saffron spot; Archivo (expanded display), Literata (reading),
Vazirmatn (Persian); plain CSS Modules + custom properties, no utility framework.

One real 3D moment: a working slice of **GeoSphere** (a project in the work section) — a
Three.js globe loaded from a hand-built GLB with the project's actual country boundaries,
sharing one selection with a flat 2D map. It lazy-loads on scroll and falls back to the
static flat map when WebGL is missing or the device is low-power.

## Commands

```bash
bun install
bun run dev            # next dev --turbopack, http://localhost:3000
bun run lint           # eslint src --max-warnings=0
bun run build          # next build (this is the typecheck)
bun run start -p 3100  # production server (use 3100; 3000 is chronicle/resume-builder)
bun run content:diff   # proof that every legacy string survived into content/
node scripts/qa.mjs    # QA harness against the running app on :3100 (see docs/qa/)
bun run geo:build      # rebuild public/models/globe.glb + SVG fallbacks from GeoSphere data
bun run scripts/make-og.ts && node scripts/make-assets.mjs   # OG cards, icons, portrait crops
```

`next build` also runs TypeScript; there is no separate `tsc` script. Never commit without
permission; when given, the whole tree goes in (`git add -A`).

## Layout

```
content/                 # the single source of truth for every user-visible string
  dictionary.en|de|fa.json   # migrated verbatim from the legacy dictionaries
  projects.json              # 6 projects (3 locales: year, title, category, challenge/approach/outcome)
  experience.json            # 3 employers, 5 employer projects (NDA / cancelled / live)
  not-found.json             # trilingual 404 copy
  ui.json                    # new interface microcopy (index drawer, 2D/3D study, alt text)
  site.json                  # name, contact, socials, keywords, time zone
  geo/featured.json, highlights.json   # 5 countries from GeoSphere's dataset (facts + 2D paths)
docs/                    # design brief, content diff, QA artefacts (screenshots, Lighthouse, report)
public/
  models/globe.glb           # ~194 KB: sphere + graticule + simplified country lines + 5 highlight nodes
  geo/globe-still.svg, world-2d.svg   # static fallbacks (also the 2D map)
  fonts/vazirmatn-arabic.woff2, vazirmatn-latin.woff2   # Persian subsets
  fonts/archivo-latin.woff2, literata{,-italic}-latin.woff2  # Latin subsets
  images/portrait.png + images/portrait/portrait-{560,880}.{avif,webp,jpg}
  og/{en,de,fa}.png, icons/*, icon.svg
scripts/
  build-geo.py   make-og.ts   make-assets.mjs   content-diff.ts   qa.mjs
src/
  app/
    globals.css          # @font-face, tokens, tone system, reset, shared utilities
    [lang]/layout.tsx    # <html lang dir>, Archivo + Literata font vars, metadataBase
    [lang]/page.tsx      # generateMetadata, Person JSON-LD, composes chrome + sections
    not-found.tsx        # trilingual static 404 (own html)
    sitemap.ts robots.ts manifest.ts icon.svg apple-icon.png
  components/
    chrome/      SiteChrome (rail + mobile bar + <dialog> index), SiteFooter, LocalClock, CopyEmail
    primitives/  Girih, SectionIntro, Action, Arrow, Star
    sections/    Hero, Capabilities, Work, GlobeStudy, Experience, Lab, Approach, Contact
  lib/           content.ts (loaders), girih.ts (pattern generator), globe.ts (Three.js scene),
                 format.ts (Intl number helpers), nav.ts
  config/site.ts # LOCALES, SITE_URL, CONTACT_EMAIL, GITHUB/LINKEDIN, GLOBE_PROJECT_ID
  types/         # content.ts, props.ts
  proxy.ts       # locale redirect by accept-language + per-locale font preload `Link` headers
```

## Design system at a glance

Tokens live in `src/app/globals.css`; `docs/design-brief.md` has the reasoning and contrast table.

- **Tones** (`data-tone`): `night` (hero, experience), `plaster` (capabilities, work, approach),
  `plaster-2` (lab), `lapis` (contact), `deep` (footer). Each tone sets `--bg --fg --muted
  --faint --accent --spot --line --line-strong --focus --btn-* --ghost-border`.
- **Colour**: night `#0f1b30`, bone `#f2ede1`, lapis `#1f3f8f` / field `#1b3a85` / bright
  `#8fa9ee`, turquoise `#5bc8bd`, saffron `#f0ae45` (the single spot), plaster `#efeadd`,
  ink `#121720`. Every text pair in use is checked in `scripts/qa.mjs` (415 nodes, 0 failures).
- **Type**: Archivo variable with the `wdth` axis — `font-stretch: 88%…116%` is the structural
  voice (headline, section titles, numerals). Literata 400 (+ italic) carries reading copy,
  project titles, the signature line. Persian (`html[lang='fa']`) swaps both stacks to
  self-hosted Vazirmatn, loosens leading and drops tracking/case. No mono face anywhere.
- **Geometry**: an eight-fold girih (octagon + extended-edge star + diamond gaps) is generated
  in `src/lib/girih.ts`; the hero disc draws itself once (lines, then colour fills — "structure
  before surface"). The same motif returns as a static field in the contact section. One
  chamfered corner (`--chamfer: 14px`) is the only "rounding" in the system.

## Internationalisation and RTL

- Content is authored per locale in `content/*.json`; `src/lib/content.ts` is the only loader.
  `Dictionary` is derived from `dictionary.en.json` (widened) so a missing key fails the build.
- Locales: `en`, `de`, `fa` (RTL). `proxy.ts` redirects `/` by `accept-language` and adds
  Vazirmatn `Link: rel=preload` headers on `/fa` responses only.
- Layout uses logical properties throughout (`margin-inline-*`, `inset-inline-*`,
  `border-inline-*`, `text-align: start/end`), `dir`-aware arrow flips via the global `.flipRtl`
  helper and `:global(html[dir='rtl'])` module overrides for the chamfer and rail.
- Latin strings inside RTL pages (emails, coordinates, clock) carry `dir="ltr"`.
- `/fa` never loads Archivo/Literata glyph files it cannot use — it loads only Vazirmatn.

## Motion + 3D

Two signature moments on the page, everything else is quiet (hover colour shifts, underline
draws). Details and justifications: `docs/design-brief.md` → "Motion + 3D inventory".

1. **Hero girih construction** — CSS keyframes inside `@media (prefers-reduced-motion: no-preference)`
   only: `stroke-dashoffset` draws the strapwork bucket by bucket (path `--d` delays), then colour
   fills fade in. Static/instant under reduced motion (no running animations).
2. **GeoSphere study** (`GlobeStudy.tsx` + `lib/globe.ts`) — lazy `import()` of Three.js and the
   GLB behind an IntersectionObserver (240px margin). Drag / arrow keys rotate; country buttons
   ease the globe to the centroid and toggle the matching `hi-XXX` node; the Flat/Globe toggle
   swaps to the SVG world map and moves the same selection. Falls back to the flat map
   (aria-pressed, facts, source note) when WebGL is missing or `saveData`/low-memory/≤2 cores.
   Reduced motion skips easing (the selection jumps) and never auto-rotates.

## Pitfalls

- `@content/*` alias (tsconfig) points at repo-root `content/`. Read JSON only through
  `src/lib/content.ts` (server components); client components receive serialisable props.
- Three.js must stay out of the initial bundle: the only import of `@/lib/globe` is the dynamic
  `import()` inside `GlobeStudy`'s effect. Never import `globe.ts` at module scope in a server
  component.
- All five font files live in `public/fonts` and are declared in globals.css `@font-face` with
  unicode-range subsets (`Archivo Web` variable wght+wdth, `Literata Web` 400 + 400 italic,
  `Vazirmatn Web` arabic + latin). Preload headers are per locale in `proxy.ts`: `/en` and `/de`
  preload Archivo + Literata roman/italic, `/fa` preloads the two Vazirmatn files — so Latin pages
  never fetch Vazirmatn and Persian pages never fetch Archivo/Literata. `next/font` is no longer
  used; do **not** add `<link rel="preload">` tags inside `[lang]/layout.tsx` (Next hoists them
  onto every prerendered locale — that leaked Vazirmatn onto `/en` and cost fa 7 perf points).
- Vazirmatn has no italic face; `html[lang='fa']` rules set `font-style: normal` wherever the
  Latin design uses italic (signature, marks, roles, meta).
- `font-stretch` only works because `Archivo Web` is loaded with `font-stretch: 62.5% 125%` in its
  `@font-face` descriptor. Literata is intentionally static 400 + 400 italic (the variable opsz
  face cost ~110 KB per style and pushed mobile LCP from 3.0 s to 4.1 s — measured with Lighthouse).
- `html.menuOpen { overflow: hidden }` is toggled by `SiteChrome` while the `<dialog>` is open;
  Escape closes natively and focus returns to the Index button.
- The hero H1's visible lines are `aria-hidden`; the accessible name comes from the `srOnly`
  span ("Ali Kouhfar — Frontend Developer"). Keep both in sync if the hero copy changes.
- Section notes (Work / Experience / Approach) wrap their text in a `<span>` with
  `max-inline-size: 72ch`, so the top hairline spans the full column while the text stays
  measurable.
- `scripts/build-geo.py` reads GeoSphere from `../geosphere/...` (run `bun run geo:build` from
  this repo). Regenerating rewrites `public/models/globe.glb`, `public/geo/*.svg` and
  `content/geo/*.json`; keep the palette hexes in the script in sync with globals.css.
- OG cards and icons are committed artefacts: re-run `bun run scripts/make-og.ts` and
  `node scripts/make-assets.mjs` after changing copy or the star mark.
- Content rules: `content/*.json` is never edited by hand for wording fixes; `docs/content-diff.md`
  and `scripts/qa.mjs` (parity section) will catch drift. `scripts/qa.mjs` lists the strings that
  are kept verbatim but intentionally not rendered (retired layout chrome + unused conditionals).

## Verification

```bash
bun run lint && bun run build
bun run start -p 3100   # tracked background process
bun run content:diff    # legacy strings → 0 missing
node scripts/qa.mjs     # responsive 320–1920 (en/de/fa), contrast, keyboard, globe, fallbacks, routes
```

QA evidence lives in `docs/qa/`: `report.json` (+ `report.md`), Lighthouse JSON for en/de/fa,
`before/` and `after/` screenshots, state shots (menu dialog, globe flat/3D/no-WebGL, reduced
motion, focus ring).

## Deploy

Any Node host that runs `next start` (Vercel included) — set `NEXT_PUBLIC_SITE_URL`,
`NEXT_PUBLIC_EMAIL`, `NEXT_PUBLIC_GITHUB`, `NEXT_PUBLIC_LINKEDIN` or keep the defaults in
`content/site.json`. Every font is self-hosted in `public/fonts` (Archivo, Literata, Vazirmatn) —
no request leaves the origin for type.
