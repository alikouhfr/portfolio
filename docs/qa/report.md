# QA report — portfolio 2026

Run on 2026-12-18 against the production build (`bun run build && bun run start -p 3100`).
Raw data: `docs/qa/report.json` (structure/behaviour), `docs/qa/lighthouse-{en,de,fa}.json`
(Lighthouse 12, mobile emulation, simulated throttling). Reproduce with `node scripts/qa.mjs`.

## 1. Lighthouse (mobile)

| Page | Performance | Accessibility | Best practices | SEO | LCP | FCP | TBT | CLS | Weight |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/en` | **94** | 100 | 100 | 100 | 3.0 s | 1.1 s | 50 ms | 0 | 339 KiB |
| `/de` | **97** | 100 | 100 | 100 | 2.6 s | 1.1 s | 50 ms | 0 | 341 KiB |
| `/fa` (RTL) | **95** | 100 | 100 | 100 | 2.8 s | 1.1 s | 70 ms | 0 | 292 KiB |

Budget notes: 193 KB gz initial JS, 7.4 KB gz CSS, 132 KB fonts on Latin pages (Archivo 90 KB +
Literata 20 + 21 KB), 80 KB on Persian (Vazirmatn), Three.js (154 KB gz) and the 194 KB GLB fetched
only when the GeoSphere figure approaches the viewport. Hero has no image; LCP is text.

Journey: first run scored **87** (LCP 4.1 s, Literata variable-opsz font) → dropped Literata to
static 400/italic → **94**; `/fa` sat at 88–91 because next/font preloads from the shared layout
leaked Latin fonts onto it → moved all fonts to `public/fonts` with per-locale `Link` preload
headers in `proxy.ts` → **en 94 / de 97 / fa 95** with zero requests for unused faces
(verified: `/en` requests only `archivo-latin`, `literata-latin`, `literata-italic-latin`;
`/fa` only `vazirmatn-arabic`, `vazirmatn-latin`).

## 2. Responsive (Puppeteer)

3 locales × 6 widths (320, 390, 768, 1024, 1440, 1920) = 18 loads.

- `scrollWidth === clientWidth` and zero bleeding elements on all 18.
- `lang`/`dir` correct: `en` ltr, `de` ltr, `fa` rtl.
- Heading outline: one `h1`, 6 `h2` (the six sections), 14 `h3` (disciplines, projects, employers,
  lab notes), `h4` for employer projects and the GeoSphere study. No skipped levels.
- Per page: title + description + canonical + hreflang (en/de/fa + x-default) + OG image
  `/og/{locale}.png` + Person JSON-LD.

## 3. Accessibility

- **Contrast:** every visible text node on `/en` measured in-browser against its effective
  background: **415 nodes, 0 failures** (WCAG AA: 4.5:1 normal, 3:1 large).
- Images: 3, all with locale alt text (portrait, globe poster, flat-map poster; lazy so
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

## 5. Content parity (the “nothing was lost” proof)

- Legacy vs `content/`: **839 → 839 string leaves, 615 unique, 0 missing, 0 altered**
  (`bun run content:diff`, table in `docs/content-diff.md`). Covers all three dictionaries,
  6 projects, 3 employers / 5 employer projects, both lab experiments, the 404 copy and all
  links; metadata and keywords are preserved in `content/site.json`.
- Rendered DOM parity (`scripts/qa.mjs` → `parity`): **219 / 220 / 220** expected strings found in
  `/en`, `/de`, `/fa`, **0 missing** (excluded: the six retired chrome labels and the two
  `selectedWork.labels.nda*` strings whose data state does not occur — listed in
  `content/INVENTORY.md`).
- New copy is additive only: `content/ui.json` (index drawer, 2D/3D study labels, portrait alt)
  and `content/geo/*` (GeoSphere facts/paths). Nothing was rewritten, shortened or invented.

## 6. Routes and assets

| URL | Result |
| --- | --- |
| `/` | 302 → `/en` (or `accept-language` match) |
| `/en`, `/de`, `/fa` | 200, one `h1`, identical structure |
| `/en/does-not-exist` | 404 with the trilingual 404 page |
| `/sitemap.xml` | 200, three URLs with `xhtml:link` alternates |
| `/robots.txt`, `/manifest.webmanifest` | 200 |
| `/og/{en,de,fa}.png`, `/icon.svg`, `/apple-icon.png`, `/icons/icon-512.png` | 200 (new artwork) |
| `/models/globe.glb`, `/geo/globe-still.svg`, `/geo/world-2d.svg` | 200 |
| `/images/portrait/portrait-880.avif` | 200 |

## 7. Screenshots

`docs/qa/before/` — legacy design (`en-1440.png` 10576 px tall, `en-768.png` 12819, `en-390.png`
16072, `fa-390.png` 14408).

`docs/qa/after/` — this build:

| File | What |
| --- | --- |
| `en-1440.png` (12819 px), `en-768.png` (14915), `en-390.png` (17016) | full pages |
| `en-1440-hero.png`, `en-390-hero.png` (2×), `de-1440-hero.png` | above the fold, en/de |
| `fa-1440.png` (13370), `fa-390-hero.png` | RTL full page + hero |
| `not-found-1440.png` | 404 |
| `menu-open-390.png` | mobile index dialog |
| `globe-3d-1440.png`, `globe-3d-south-africa-1440.png`, `globe-flat-1440.png`, `globe-no-webgl-1440.png` | GeoSphere study: 3D, another selection, flat, no-WebGL |
| `reduced-motion-hero-1440.png` | completed girih, no animation |
| `focus-skip-link-1440.png` | skip link focused |

## 8. Known limits / notes

- Lighthouse numbers move a few points run to run (±2); the three runs above are the final ones
  against the current build.
- The middleware-run `Link` preload headers are only present when served by `next start` (Vercel
  included). A plain static export would lose them; the fonts still load via `@font-face`
  (just without the preload hint).
- `next/font` is no longer used at all; `src/fonts.ts` was removed.
- `.idea/` and `tsconfig.tsbuildinfo` exist in the working tree as before; not part of the app.
