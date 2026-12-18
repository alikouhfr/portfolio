# QA report — portfolio 2026

Run on 2026-12-18 against the production build (`bun run build && bun run start -p 3100`), after the
2026 review pass (fonts, experience redesign, patterns, girih relief, studio portrait). Raw data:
`docs/qa/report.json` (structure/behaviour), `docs/qa/lighthouse-{en,de,fa}.json` (Lighthouse 12.8.2,
mobile emulation, simulated throttling). Reproduce with `node scripts/qa.mjs`.

## 1. Lighthouse (mobile)

| Page | Performance | Accessibility | Best practices | SEO | LCP | FCP | TBT | CLS | Weight |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/en` | **93** | 100 | 100 | 100 | 3.3 s | 1.1 s | 50 ms | 0 | 361 KiB |
| `/de` | **91** | 100 | 100 | 100 | 3.4 s | 1.2 s | 50 ms | 0 | 363 KiB |
| `/fa` (RTL) | **91** | 100 | 100 | 100 | 3.4 s | 1.4 s | 50 ms | 0 | 365 KiB |

Budget notes: 206 KB gz initial JS across 13 chunks (largest single chunk 71 KB gz), 11.2 KB gz CSS.
Fonts (subset with `fontTools.subset`): Latin pages preload Archivo (80 KB), Instrument Sans (27 KB)
and Instrument Serif italic (14 KB); Instrument Serif roman (13 KB) and Instrument Sans italic
(29 KB) load on discovery. `/fa` preloads Peyda regular / semibold / extrabold (34 KB each) and
loads bold (34 KB) on discovery. Three.js (154 KB gz) and the 194 KB GLB are fetched only when the
GeoSphere figure approaches the viewport; the Lab relief reuses the same lazy Three.js chunk. Hero
has no image; LCP is text.

Journey after the review: first pass with the new fonts scored **91 / 91 / 88** (LCP 3.5–3.8 s) and
Lighthouse flagged the ghost button's label at 1.79:1 because the border was painted as a solid
`--ghost-border` face — fixing the ghost outline construction (corner-square diagonal stroke, no
solid layer under the text), trimming the preload list to the LCP faces and subsetting the Latin
and Peyda woff2 files brought it to **en 93 / de 91 / fa 91** (de and fa fluctuate 91–92 run to
run), a11y 100 on all three. The earlier delivery's 94/97/95 predates the type change; the user's
Lighthouse target (≥ 90 mobile) holds on every locale. A second pass (patterns per section, Work
and Experience redesign) added 0.5 KB gz CSS and no JS; one regression caught on the way — the
live status badge's tinted fill dropped its label to 4.11:1 at 9.6 px, so the badge went back to a
clean saffron outline (transparent fill), and `qa.mjs`'s colour parser learned `color(srgb …)`
syntax so `color-mix` fills are measured truthfully. A third pass added the shared
`.chamfer-frame` outline helper (diagonal border on every clipped bordered element, including the
Lab 3D stage) and fixed the RTL clip-path polygons of `.stage`, `.portrait` and `.study`
(+0.1 KB gz CSS, no JS change).

## 2. Responsive (Puppeteer)

3 locales × 6 widths (320, 390, 768, 1024, 1440, 1920) = 18 loads.

- `scrollWidth === clientWidth` and zero bleeding elements on all 18 (including the new girih
  friezes, the Experience field and the Lab relief panel).
- `lang`/`dir` correct: `en` ltr, `de` ltr, `fa` rtl.
- Heading outline: one `h1`, 6 `h2` (the six sections), 14 `h3` (disciplines, projects, employers,
  lab notes), `h4` for employer projects and the GeoSphere study. No skipped levels.
- Per page: title + description + canonical + hreflang (en/de/fa + x-default) + OG image
  `/og/{locale}.png` + Person JSON-LD.

## 3. Accessibility

- **Contrast:** every visible text node on `/en` measured in-browser against its effective
  background: **475 nodes, 0 failures** (WCAG AA: 4.5:1 normal, 3:1 large). The ghost button's
  chamfered border is a corner-square diagonal stroke over a transparent face, so the computed
  background under the label is the hero ground (14.74:1); axe/Lighthouse now agree.
- Images: 3, all with locale alt text (studio portrait, globe poster, flat-map poster; lazy so
  `naturalWidth` is 0 until scrolled). Links without accessible name: 0. Buttons without
  accessible name: 0 (10 buttons on `/en`).
- Landmarks: header/nav/main/footer present; skip link is the first tab stop.
- Keyboard: tab sequence on mobile starts `Skip to content → Ali Kouhfar → Index — Open menu →
  View selected work → Let’s talk → Scroll to work → …`. Opening the index puts focus inside the
  native `<dialog>`, locks `html` scroll, 10 links; **Esc closes it and returns focus to the
  trigger**; choosing a section closes the dialog and lands on `#lab` (top 68 px under the 60 px
  bar).
- Focus ring: 2 px current-tone outline, 3 px offset; never clipped by the chamfered button face
  (the face is a separate span behind the label). `docs/qa/after/focus-skip-link-1440.png`.
- 404: real 404 status, own title, three language links with `lang`/`dir`, `flipRtl` mirrors the
  arrows in Persian.

## 4. GeoSphere study — 3D, fallbacks, reduced motion

| Check | Result |
| --- | --- |
| Lazy | status `idle` before scroll, no `.glb` request; after scrolling the figure: `/geo/globe-still.svg 200` poster, `/models/globe.glb 200`, status `ready`, canvas 595×440, WebGL context present, opacity 1. |
| Selection | clicking **Germany** → `aria-pressed` moves to the Germany row and the Globe toggle stays; facts update to Berlin / Europe / 83,298,787 / 357,114 km² / 9 neighbours. |
| Flat mode | **Flat** → status `flat`, 2D map visible, exactly one country outline highlighted; **Globe** returns to `globe`. |
| Keyboard | canvas is focusable; `ArrowRight` rotates. Country rows are real buttons; `aria-pressed` doubles as the selected state. |
| Reduced motion | emulated `prefers-reduced-motion: reduce`: 0 running animations page-wide, girih `stroke-dashoffset: 0` (finished state), globe still becomes `ready` but selection jumps without easing. |
| No WebGL | `getContext('webgl*')` forced to `null`: status `flat`, flat map + facts shown, fallback note mentions WebGL, no view toggle, canvas has no pointer events. Screenshot `docs/qa/after/globe-no-webgl-1440.png`. |

## 4b. Girih relief study (Lab R-01) — second Three.js model

| Check | Result |
| --- | --- |
| Lazy | stage `idle` before scroll; after scrolling R-01 into view status `ready`, canvas 680×288, WebGL context present, opacity 1, accessible label “A three-dimensional girih rosette rendered live in WebGL”. The canvas is `role="img"`, focusable; `ArrowRight` rotates it. |
| Poster | static rosette SVG (`buildGirihMotif`) with plate, star and inlay; shown until WebGL is ready. |
| Reduced motion / low power | auto-drift and easing are disabled under reduced motion; `saveData` / ≤2 GB / ≤2 cores skip WebGL and open in the `flat` poster state. |
| No WebGL | forced `getContext` null → status `flat`, poster shown, fallback note mentions WebGL, canvas inert. Screenshots `docs/qa/after/tile-3d-1440.png`, `docs/qa/after/tile-no-webgl-1440.png`. |

## 4c. Fonts

| Locale | body | display | accent | loaded faces |
| --- | --- | --- | --- | --- |
| en / de | Instrument Sans Web | Archivo Web | Instrument Serif Web | Archivo 100–900, Instrument Sans 400–700, Instrument Serif 400 |
| fa | Peyda Web | Peyda Web | Peyda Web | Peyda 400, 600, 700, 800 |

No locale downloads the other script's faces; no Vazirmatn/Literata anywhere.

## 5. Content parity (the “nothing was lost” proof)

- Legacy vs `content/`: **839 → 839 string leaves, 615 unique, 0 missing, 0 altered**
  (`bun run content:diff`, table in `docs/content-diff.md`). Covers all three dictionaries,
  6 projects, 3 employers / 5 employer projects, both lab experiments, the 404 copy and all
  links; metadata and keywords are preserved in `content/site.json`.
- Rendered DOM parity (`scripts/qa.mjs` → `parity`): **219 / 220 / 220** expected strings found in
  `/en`, `/de`, `/fa`, **0 missing** (excluded: the six retired chrome labels and the two
  `selectedWork.labels.nda*` strings whose data state does not occur — listed in
  `content/inventory.md`).
- New copy is additive only: `content/ui.json` (index drawer, 2D/3D studies, girih relief labels,
  portrait alt) and `content/geo/*` (GeoSphere facts/paths). Nothing was rewritten, shortened or
  invented.

## 6. Routes and assets

| URL | Result |
| --- | --- |
| `/` | redirects to `/en` (or the `accept-language` match; final status 200) |
| `/en`, `/de`, `/fa` | 200, one `h1`, identical structure |
| `/en/does-not-exist` | 404 with the trilingual 404 page |
| `/sitemap.xml` | 200, three URLs with `xhtml:link` alternates |
| `/robots.txt`, `/manifest.webmanifest` | 200 |
| `/og/{en,de,fa}.png`, `/icon.svg`, `/apple-icon.png`, `/icons/icon-512.png` | 200 |
| `/models/globe.glb`, `/geo/globe-still.svg`, `/geo/world-2d.svg` | 200 |
| `/fonts/{archivo-latin,instrument-sans-latin,instrument-serif-italic-latin}.woff2` | 200 |
| `/fonts/peyda-{regular,semibold,bold,extrabold}.woff2` | 200 |
| `/images/portrait/portrait-880.avif` | 200 |

## 7. Screenshots

`docs/qa/before/` — legacy design (`en-1440.png` 10576 px tall, `en-768.png` 12819, `en-390.png`
16072, `fa-390.png` 14408).

`docs/qa/after/` — this build (2026 review):

| File | What |
| --- | --- |
| `en-1440.png` (12594 px), `en-768.png` (15360), `en-390.png` (17919) | full pages |
| `en-1440-hero.png`, `en-390-hero.png` (2×), `de-1440-hero.png` | above the fold, en/de |
| `fa-1440.png` (13968), `fa-390-hero.png` | RTL full page + hero in Peyda |
| `not-found-1440.png` | 404 |
| `menu-open-390.png` | mobile index dialog |
| `globe-3d-1440.png`, `globe-3d-south-africa-1440.png`, `globe-flat-1440.png`, `globe-no-webgl-1440.png` | GeoSphere study: 3D, another selection, flat, no-WebGL |
| `tile-3d-1440.png`, `tile-no-webgl-1440.png` | Lab girih relief: live WebGL, no-WebGL poster fallback |
| `reduced-motion-hero-1440.png` | completed girih, no animation |
| `focus-skip-link-1440.png` | skip link focused |

## 8. Known limits / notes

- Lighthouse numbers move a few points run to run (±2); the three runs above are the final ones
  against the current build.
- Fonts are subset (Basic Latin + Latin-1 + punctuation for Latin; Arabic + Basic Latin for
  Peyda). New copy with exotic characters needs a re-subset (README → Pitfalls).
- The studio portrait is a derivative of the original shoreline photo — cut out with macOS Vision,
  composited on a plaster seamless with a warm key, 4:5 crop — not a new photoshoot.
- The middleware-run `Link` preload headers are only present when served by `next start` (Vercel
  included). A plain static export would lose them; the fonts still load via `@font-face`.
- `next/font` is no longer used at all; `src/fonts.ts` was removed.
- `.idea/` and `tsconfig.tsbuildinfo` exist in the working tree as before; not part of the app.
