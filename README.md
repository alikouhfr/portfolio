# Portfolio — 2026 edition

Ali Kouhfar's portfolio. A single-page, trilingual (EN / DE / FA, real RTL) Next.js 16 app
built from scratch: **Girih** — a design system drawn on Persian eight-fold geometry.
Night-lapis, lime plaster, one saffron spot; Archivo (expanded display), Instrument Sans
(reading), Instrument Serif (surface accent), Peyda for Persian (FaNum subsets); plain CSS
Modules + custom properties, no utility framework.

Two real 3D moments: a working slice of **GeoSphere** (a project in the work section) — a
Three.js globe loaded from a hand-built GLB with the project's actual country boundaries,
sharing one selection with a flat 2D map — and a **girih relief** in the Lab, an extruded
octagon–star rosette built from the same geometry as the hero medallion. Both lazy-load on
scroll and fall back to static artwork when WebGL is missing or the device is low-power.
Girih patterns run through every section, each matched to its subject: a lattice drafting field
in Capabilities, a rosette seal per Work record, the tessellation field in Experience, a teal
lattice worksheet in Lab, a rosette construction drawing in About, the static field in Contact —
and the animated medallion in the hero.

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
bun run portrait:build # studio portrait master + 560/880 avif/webp/jpg crops (PIL + sharp)
bun run make:assets    # icons + portrait crops from the studio master (sharp)
bun run scripts/make-og.ts   # OG cards (bun + puppeteer-core)
```

`next build` also runs TypeScript; there is no separate `tsc` script. Never commit without
permission; when given, the whole tree goes in (`git add -A`).

## Layout

```
content/                    # the single source of truth for every user-visible string
  dictionary.en|de|fa.json  # migrated verbatim from the legacy dictionaries
  projects.json             # 6 projects (3 locales: year, title, category, challenge/approach/outcome)
  experience.json           # 3 employers, 5 employer projects (NDA / cancelled / live)
  not-found.json            # trilingual 404 copy
  ui.json                   # interface microcopy (index drawer, globe study, girih relief, portrait alt)
  site.json                 # name, contact, socials, keywords, time zone
  geo/featured.json, highlights.json   # 5 countries from GeoSphere's dataset (facts + 2D paths)
docs/                       # design brief, content diff, QA artefacts (screenshots, Lighthouse, report)
scripts/
  build-geo.py  make-og.ts  make-assets.mjs  make-portrait.py  content-diff.ts  qa.mjs
  assets/                    # portrait-mask.png (vision mask) + portrait-studio.jpg (studio master)
public/
  models/globe.glb           # ~194 KB: sphere + graticule + simplified country lines + 5 highlight nodes
  geo/globe-still.svg, world-2d.svg   # static fallbacks (also the 2D map)
  fonts/                     # archivo-latin, instrument-{sans,serif}(-italic)-latin, peyda-{regular,semibold,bold,extrabold}
  images/portrait.png        # untouched original photo (source for make-portrait.py)
  images/portrait/portrait-{560,880}.{avif,webp,jpg}   # studio portrait crops
  og/{en,de,fa}.png, icons/*, icon.svg
src/
  app/
    globals.css              # @font-face, tokens, tone system, reset, shared utilities
    [lang]/layout.tsx        # <html lang dir>, metadataBase, generateStaticParams
    [lang]/page.tsx          # generateMetadata, Person JSON-LD, composes chrome + sections
    not-found.tsx            # trilingual static 404 (own html)
    sitemap.ts robots.ts manifest.ts icon.svg apple-icon.png
  features/portfolio/        # the one feature: everything the page needs (Constitution Article III)
    components/chrome/       # SiteChrome (rail + mobile bar + <dialog> index), SiteFooter, LocalClock, CopyEmail
    components/sections/     # Hero, Capabilities, Work, GlobeStudy, Experience, Lab, GirihTile, Approach, Contact
    lib/                     # content.ts (loaders), globe.ts (GeoSphere scene), tile.ts (girih relief), nav.ts
    types.ts                 # all feature types: content models + component props
    index.ts                 # public barrel — app routes import only from '@/features/portfolio'
  shared/                    # design-system primitives + generic helpers (no feature awareness)
    components/              # Action, Arrow, Girih, GirihField, GirihMark, SectionIntro, Star (+ CSS modules)
    config/site.ts           # LOCALES, SITE_URL, CONTACT_EMAIL, GITHUB/LINKEDIN, GLOBE_PROJECT_ID, GLOBE_MODEL_URL
    lib/                     # format.ts (Intl helpers), girih.ts (pattern/tile/motif generators)
    types.ts  index.ts
  proxy.ts                   # locale redirect by accept-language + per-locale font preload `Link` headers
```

Architecture rules (`.hermes/CONSTITUTION.md`): `type` never `interface`, arrow functions only,
named React type imports, `PropsWithChildren` for children, type files hold only types, component
files hold only the component (props/status types live in `types.ts`), features are self-contained
with a barrel (`src/features/portfolio/index.ts`) and are imported only through it, `src/shared`
never imports the feature or app. CSS Modules stay co-located with PascalCase component files.

## Design system at a glance

Tokens live in `src/app/globals.css`; `docs/design-brief.md` has the reasoning and contrast table.

- **Tones** (`data-tone`): `night` (hero, experience), `plaster` (capabilities, work, approach),
  `plaster-2` (lab), `lapis` (contact), `deep` (footer). Each tone sets `--bg --fg --muted
  --faint --accent --spot --line --line-strong --focus --btn-* --ghost-border`.
- **Colour**: night `#0f1b30`, bone `#f2ede1`, lapis `#1f3f8f` / field `#1b3a85` / bright
  `#8fa9ee`, turquoise `#5bc8bd`, saffron `#f0ae45` (the single spot), plaster `#efeadd`,
  ink `#121720`. Every text pair in use is checked in `scripts/qa.mjs` (475 nodes, 0 failures).
- **Type**: Archivo variable with the `wdth` axis — `font-stretch: 88%…116%` is the structural
  voice (headline, section titles, numerals, labels). Instrument Sans 400–700 (+ italic) carries
  every paragraph, note and metadata value. Instrument Serif (roman + italic) is the surface
  accent — signature line, project titles, pull emphasis — never body copy. Persian
  (`html[lang='fa']`) swaps all three to self-hosted **Peyda** (FaNum) at 400/600/700/800,
  loosens leading and drops tracking/case. No mono face anywhere.
- **Geometry**: an eight-fold girih (octagon + extended-edge star + diamond gaps) is generated
  in `src/shared/lib/girih.ts`; the hero disc draws itself once (lines, then colour fills —
  "structure before surface"). `GirihField` renders the seamless `<pattern>` lattice (Capabilities
  top-right field, Experience field, Lab teal worksheet, plus the Contact field via `Girih`);
  `GirihMark` renders the single rosette motif from `buildGirihMotif` with optional construction
  guides (`ring` + `axis` dashed) — used as the per-record seal in Work and the large
  construction drawing in About's header; `buildGirihMotif`'s solid shapes are also the poster for
  the Lab 3D relief. One chamfered corner (`--chamfer: 14px`) is the only "rounding" in the
  system; ghost buttons paint their diagonal chamfer stroke with a corner square so the outline
  closes without a solid layer behind the label.
- **Naming (Constitution Art. V)**: component files PascalCase, logic files camelCase, every CSS
  class (global helpers and CSS-module classes, e.g. `.project-title`, `.skip-link`, `.flip-rtl`)
  and custom property kebab-case, keyframes kebab-case. Module classes are accessed as
  `styles['project-title']`; dynamic lookups (`styles[variant]`, `styles[fill.tone]`) only use the
  single-word keys `solid/ghost` and `lapis/turquoise/saffron`. Docs and assets are kebab-case
  (`content/inventory.md`, `docs/design-brief.md`).
- **Chamfered borders**: any positioned element that cuts a corner with `clip-path` and draws a
  border must also carry the global `.chamfer-frame` class (globals.css) — its `::after` corner
  square paints the 1px diagonal stroke the clip removes, above children (`z-index 2`), sized by
  `--chamfer-width`, offset to the outer border box via `--chamfer-border` (1px when the element
  uses `border`), coloured by `--chamfer-color` (default `--line-strong`). Current users: ghost
  `Action` face (`--chamfer-width: var(--chamfer)`, `--chamfer-color: var(--ghost-border)`) and the
  Lab `.stage` (`--chamfer-width: 18px`, `--chamfer-border: 1px`). In RTL keep `inset-inline-end:
  0` (logical = left edge) and only flip the gradient to 135deg. RTL `clip-path` polygons must
  start with the chamfer offset (`polygon(18px 0, 100% 0, 100% 100%, 0 100%, 0 18px)`), not
  `0 0` — `.stage`, `.portrait`, `.study` were fixed.

## Internationalisation and RTL

- Content is authored per locale in `content/*.json`; `src/features/portfolio/lib/content.ts`
  is the only loader. `Dictionary` is derived from `dictionary.en.json` (widened).
- Locales: `en`, `de`, `fa` (RTL). `proxy.ts` redirects `/` by `accept-language` and adds
  per-locale font preload `Link` headers: Latin pages preload Archivo + Instrument Sans +
  Instrument Serif italic; `/fa` preloads Peyda regular/semibold/extrabold.
- Layout uses logical properties throughout (`margin-inline-*`, `inset-inline-*`,
  `border-inline-*`, `text-align: start/end`), `dir`-aware arrow flips via the global `.flipRtl`
  helper and `:global(html[dir='rtl'])` module overrides for the chamfer, rail and ghost corner.
- Latin strings inside RTL pages (emails, coordinates, clock) carry `dir="ltr"`.
- `/fa` never loads Archivo/Instrument; Latin pages never load Peyda.

## Motion + 3D

Three moments on the page, everything else is quiet (hover colour shifts, underline draws).
Details and justifications: `docs/design-brief.md` → "Motion + 3D inventory".

1. **Hero girih construction** — CSS keyframes inside `@media (prefers-reduced-motion: no-preference)`
   only: `stroke-dashoffset` draws the strapwork bucket by bucket (path `--d` delays), then colour
   fills fade in. Static/instant under reduced motion.
2. **GeoSphere study** (`GlobeStudy.tsx` + `features/portfolio/lib/globe.ts`) — lazy `import()` of
   Three.js and the GLB behind an IntersectionObserver (240px margin). Drag / arrow keys rotate;
   country buttons ease the globe to the centroid and toggle the matching `hi-XXX` node; the
   Flat/Globe toggle swaps to the SVG world map and moves the same selection. Falls back to the
   flat map when WebGL is missing or `saveData`/low-memory/≤2 cores.
3. **Girih relief study** (`GirihTile.tsx` + `features/portfolio/lib/tile.ts`) — Lab R-01 gets a
   real extruded octagon–star rosette (octagon plate, 16-point star, saffron inlay) built with
  `ExtrudeGeometry`. Lazy dynamic import after an IntersectionObserver; drag / arrow keys rotate
  (auto-drift 0.16 rad/s); poster SVG before load; `flat` poster + note when WebGL is missing.
  Reduced motion: no drift, no easing.

## Pitfalls

- **Fonts are subset.** `archivo-latin`, `instrument-{sans,serif}-latin*` and `peyda-*` woff2 files
  were subset with `python3 -m fontTools.subset <file> --unicodes=... --flavor=woff2 --layout-features='*'`.
  Latin files keep Basic Latin + Latin-1 + general punctuation; Peyda keeps Arabic + Basic Latin.
  If new copy introduces a character outside those ranges, re-subset or add the range.
- All fonts live in `public/fonts` and are declared in globals.css `@font-face`. `next/font` is
  not used and `src/fonts.ts` is gone; do **not** add `<link rel="preload">` tags inside
  `[lang]/layout.tsx` (Next hoists them onto every prerendered locale). Preloads live in
  `proxy.ts` per locale — the LCP font set is: Archivo, Instrument Sans, Instrument Serif italic
  (Latin) / Peyda regular, semibold, extrabold (fa). The sans-italic face is **not** preloaded
  (only used below the fold; preloading it cost Lighthouse points).
- Weight mapping: Archivo variable 100–900 + stretch 62.5–125 % (needed for `font-stretch`),
  Instrument Sans variable 400–700 + italic, Instrument Serif static 400 + italic (never body
  copy), Peyda static 400/600/700/800 (500 requests resolve to 400; Peyda medium is not shipped).
  Vazirmatn is no longer used anywhere; do not re-add it.
- Typography roles in CSS: body text uses `var(--font-body)` (Instrument Sans); italic/display
  accents (signature, hero mark, project titles, role, structural terms, footer tagline, country
  capitals) use `var(--font-accent)`; headline/structural voice + labels use `var(--font-display)`.
  Under `html[lang='fa']` all three point at Peyda and italic is reset to normal per component.
- `@content/*` alias (tsconfig) points at repo-root `content/`. Read JSON only through
  `features/portfolio/lib/content.ts` (server components); client components receive serialisable props.
- Three.js must stay out of the initial bundle: the only imports of `globe.ts`/`tile.ts` are the
  dynamic `import()` calls inside `GlobeStudy`'s and `GirihTile`'s effects. Both modules import
  the same `three` package so WebGL code is one lazily fetched chunk.
- `html.menuOpen { overflow: hidden }` is toggled by `SiteChrome` while the `<dialog>` is open;
  Escape closes natively and focus returns to the Index button.
- The hero H1's visible lines are `aria-hidden`; the accessible name comes from the `srOnly`
  span ("Ali Kouhfar — Frontend Developer"). Keep both in sync if the hero copy changes.
- Section notes (Work / Experience / Approach) wrap their text in a `<span>` with
  `max-inline-size: 72ch`, so the top hairline spans the full column while the text stays
  measurable.
- Portrait: `scripts/make-portrait.py` composites the original `public/images/portrait.png`
  with `scripts/assets/portrait-mask.png` (macOS Vision person mask) onto a warm plaster seamless
  and writes `scripts/assets/portrait-studio.jpg` (2400×3000); `scripts/make-assets.mjs` derives
  the 560/880 avif/webp/jpg crops from it. Re-run both after changing the source photo or mask.
  The mask was produced with `VNGeneratePersonSegmentationRequest` (accurate).
- `scripts/build-geo.py` reads GeoSphere from `../geosphere/...` (run `bun run geo:build`). It
  rewrites `public/models/globe.glb`, `public/geo/*.svg` and `content/geo/*.json`; keep the
  palette hexes in the script in sync with globals.css.
- OG cards and icons are committed artefacts: re-run `bun run scripts/make-og.ts` and
  `node scripts/make-assets.mjs` after changing copy or the star mark.
- Content rules: `content/*.json` is never edited by hand for wording fixes; `docs/content-diff.md`
  and `scripts/qa.mjs` (parity section) will catch drift.
- `scripts/qa.mjs` resolves contrast for buttons by reading the `[class*="face"]` layer (and its
  `::after` fill if present). If you change the button construction, update that lookup so the
  computed background stays truthful (axe/Lighthouse flagged an earlier solid-face ghost at 1.79:1).
- CSS Modules are co-located with components and keep `Component.module.css` names; all other
  files follow Article V (components PascalCase, logic camelCase, assets/docs kebab-case).

## Verification

```bash
bun run lint && bun run build
bun run content:diff
bun run start -p 3100   # tracked background process
node scripts/qa.mjs     # responsive 320–1920 (en/de/fa), contrast, keyboard, globe, tile, fonts, fallbacks, routes
```

QA evidence lives in `docs/qa/`: `report.json` (+ `report.md`), Lighthouse JSON for en/de/fa,
`before/` and `after/` screenshots, state shots (menu dialog, globe flat/3D/no-WebGL, tile
3D/no-WebGL, reduced motion, focus ring).

## Deploy

Any Node host that runs `next start` (Vercel included) — set `NEXT_PUBLIC_SITE_URL`,
`NEXT_PUBLIC_EMAIL`, `NEXT_PUBLIC_GITHUB`, `NEXT_PUBLIC_LINKEDIN` or keep the defaults in
`content/site.json`. Every font is self-hosted in `public/fonts` (Archivo, Instrument Sans,
Instrument Serif, Peyda) — no request leaves the origin for type.
