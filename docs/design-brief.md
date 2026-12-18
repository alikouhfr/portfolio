# Design brief — “Girih: structure before surface”

Portfolio of Ali Kouhfar — 2026 edition. Everything below was derived from the content itself
(six projects, three employers, an architectural engineering degree, Persian as a first
language, three locales, maps and spatial tools, and his own line *“Structure before surface.”*).

## 1. Content-derived vibe directions

**A. GIRIH — Structure before surface (chosen).**
A page *drawn on* Persian eight-fold geometry (girih): the octagon-and-star strapwork is a real
grid system, not ornament, and it is literally the thing he says he cares about — the structure
that exists before any surface is applied. Deep lapis night, lime plaster, turquoise, one
saffron spot; Archivo (expanded) as the structural voice, Instrument Sans as the reading voice,
Instrument Serif as the surface accent, Peyda for Persian. Motion follows the thesis: the
strapwork draws first, colour fills after.
*Why it fits:* it joins his degree, his nationality, his “grid systems” practice and his own
tagline into one formal idea that cannot be swapped in from a template.

**B. FEHREST — the finding aid.**
The site as an archive index: series, scope notes, box lists, buff paper + stamp red +
typewriter labels. *Why it fits:* almost every project is an archive or catalogue (bookstore,
209-painter archive, film journal, country encyclopedia, travel wishlist). *Why rejected:* it
stays close to the retired “monograph/index” surface (numbering, plates, hairlines on paper) and
would read as a reskin rather than a new product.

**Recommended and built: A.** Rationale in one line: Girih turns his sentence into a form —
and the last layer it adds is a working miniature of his own GeoSphere plus a second live relief
built from the same girih geometry (Lab, R-01).

### Anti-references (things this design refuses to look like)

- Purple-gradient SaaS starter, glassmorphism cards, centred hero + three feature cards.
- The retired build: uncoated paper `#F2EFE7`, Newsreader/Inter/ JetBrains Mono, burnt sienna
  spot, “Sheet 00 / Fig. 01 / Plate C—01 / blueprint” chrome, alternating SVG project covers,
  fade-up-on-every-section motion.
- Generic “big brutalist caps + mono labels” developer portfolio, particle fields, floating
  blobs, spinning logos, auto-rotating carousels, 3D as wallpaper.

## 2. Palette — tokens and contrast

Each section declares a `data-tone`; the tone sets the semantic tokens so components never hard-code
colour. Ratios are WCAG 2.1 relative luminance, computed against the actual flat background
(`scripts/qa.mjs` also checks every rendered text node live: 475 nodes, 0 failures).

| Token | Hex | Role | Contrast |
| --- | --- | --- | --- |
| `--c-night-950` | `#0b1524` | rail, footer, viewport | — (bg) |
| `--c-night-900` | `#0f1b30` | hero + experience ground | bone 14.74 · mist 8.22 · slate 6.06 |
| `--c-night-800` | `#182a46` | raised on night | mist 6.88 · saffron 7.44 · slate 5.07 |
| `--c-bone` | `#f2ede1` | text on night / lapis | night-900 14.74 · lapis-field 9.03 |
| `--c-mist` | `#a8b4c8` | secondary text on night | 8.22 on night-900 |
| `--c-slate` | `#8b9ab5` | tertiary text on night | 6.44 on night-950 · 6.06 on night-900 |
| `--c-lapis-bright` | `#8fa9ee` | links / accent on night | 7.44 on night-900 |
| `--c-turquoise` | `#5bc8bd` | data accent, globe, girih ring | 8.56 on night-900 |
| `--c-saffron` | `#f0ae45` | **the one spot**: selection, availability, highlights, girih fills | 8.89 on night-900 · 5.45 on lapis-field · night text on saffron 8.89 |
| `--c-lapis` | `#1f3f8f` | links / accent / primary button on plaster | 8.07 on plaster · 7.43 on plaster-2 |
| `--c-lapis-field` | `#1b3a85` | contact ground | bone 9.03 · lapis-light 7.05 · white 10.55 |
| `--c-teal-deep` | `#0c6a64` | spot on plaster-2 (Lab) | 5.36 on plaster |
| `--c-saffron-deep` | `#8a5a00` | spot text on plaster | 4.93 on plaster |
| `--c-plaster` | `#efeadd` | main light ground | — (bg) |
| `--c-plaster-2` | `#e7e1d2` | Lab band | ink 13.77 · muted 4.59 · lapis 7.43 |
| `--c-ink` | `#121720` | text on plaster | 14.95 on plaster |
| `--c-ink-muted` | `#5a6474` | secondary on plaster | 4.98 on plaster · 4.59 on plaster-2 |
| `--c-ink-soft` | `#3d4656` | (legacy token, kept for reference) | 7.92 on plaster |
| lines on night | `rgba(242,237,225,.20 / .46)` | hairline / strong rule | decorative; controls use solid borders ≥ 3:1 |
| lines on plaster | `rgba(18,23,32,.20 / .40)` | hairline / strong rule | decorative |
| focus ring | `--focus`: lapis on plaster (8.07), saffron on night (8.89), bone on lapis-field (9.03) | 2px outline, 3px offset | ≥ 3:1 everywhere |

Rules: saffron never carries body text on light ground (use `--c-saffron-deep`); turquoise lives
only in data/decoration (kicker, globe, girih); no gradients (except none at all — the only
`linear-gradient` in the repo is inside the OG-card generator); no glow, no glass blur, no shadows.

## 3. Typography

| Role | Family | Reasoning |
| --- | --- | --- |
| Display / structure | **Archivo** variable, `wdth` axis + `wght` — `font-stretch` 108–116 %, weights 650–800 | an engineering grotesque that can be *widened*: headlines read like structural sections rather than a UI heading font. Used for H1, H2, company names, numerals, labels, buttons. |
| Reading / interface | **Instrument Sans** variable 400–700 (+ italic) | a contemporary screen grotesque with quiet character: carries the three-beat briefs, navigation, metadata and every paragraph. Replaced Literata in the 2026 review — the bookish serif read as generic "editorial portfolio". |
| Surface accent | **Instrument Serif** 400 + italic | a high-contrast display serif used the way an italic is used in a technical drawing: signature line, project titles (Work, Experience, Lab), the emphasis clause in the hero, the structural terms in About. Never body copy. |
| Persian | **Peyda** (FaNum, self-hosted subsets, 400/600/700/800) | the user's chosen Persian face; proper Persian digits; replaces both stacks under `html[lang='fa']`, leading loosened (body 1.9, headings 1.36), tracking and uppercase switched off. Latin strings inside `/fa` use Peyda's own Latin glyphs. |

No monospace anywhere. Stacks are set in Instrument Sans (and Archivo for labels); metadata
labels are Archivo 11.5 px / 0.16em tracking.

Fluid scale (`:root`): `--t-display clamp(3.1rem, 8.6vw, 8.25rem)` · `--t-h2 clamp(2.05rem, 4.6vw, 4.25rem)` ·
`--t-h3 clamp(1.5rem, 2.5vw, 2.15rem)` · `--t-lead clamp(1.18rem, 1.6vw, 1.5rem)` ·
`--t-body clamp(1rem, .55vw + .85rem, 1.125rem)` · labels 0.72rem. Hero H1 line-height 0.84
(FA 1.14); H2 0.98; body 1.62 (FA 1.88); measure 42–62ch depending on role.

Type-layout ideas worth naming: the H1’s second line is indented; section headers put the title
on the structural left and a right-anchored deck beside it; every project title is set in
Instrument Serif against Archivo metadata; the principle rows in About pair an italic serif
architectural term with a bold Archivo engineering term separated by an arrow
(`Load distribution → State ownership`).

## 4. Space, grid, radii, borders

- 12-column mental model realized as explicit CSS grids per section (never a blanket 12-col
  utility). Gutters `clamp(1.25rem, 2.2vw, 2rem)`; page gutter `clamp(1.25rem, 4.5vw, 4rem)`;
  max width 1320 px; section padding `clamp(4.5rem, 8vw, 8rem)`.
- A fixed 84 px **index rail** owns the inline-start edge at ≥1080 px; the page body is padded by
  the rail, and below 1080 px a 60 px top bar takes over (36 px of breathing room is never asked
  to do navigation).
- Rhythm: 4-pt base scale; asymmetric offsets are deliberate — capabilities columns stagger
  0 / 3rem / 6rem; lab notes stagger 0 / 3.5rem and overlap by 1 column step; hero H1’s second
  line is indented.
- **Radii: zero.** The only rounding is a single 14 px (26–34 px on figures) 45° chamfer cut from
  the octagon — on primary buttons, the Portrait, and the GeoSphere figure panel; it mirrors in RTL.
- Borders: hairline 1 px at 20 % ink/bone; strong rule 1 px at 40–46 % for record boundaries and
  axes. No shadows, no cards; grouping is done with rules and vertical column guides.
- States: hover = colour shift (solid button face `--btn-bg-hover`, ghost gets 9 % tint, visit
  links widen gap, arrow nudges 4 px, list rows tint); active/pressed = saffron face or amber bar;
  focus-visible = 2 px `--focus` outline offset 3 px on the unclipped host element (chamfered
  faces are painted by an inner span so the outline stays rectangular and never gets clipped);
  disabled/low-power note in place of unavailable 3D. Selection colour: saffron on night-900.

## 5. Information architecture and page composition

One route per locale, same anchors as before (`capabilities`, `work`, `experience`, `lab`,
`approach`, `contact`, plus `#top`).

| # | Section | Tone | Composition (desktop) |
| --- | --- | --- | --- |
| — | **Chrome** | night-950 | index rail: star mark + name, 01–06 chapter numbers with hover labels and active square, locale stack, status dot. Mobile: top bar + full-screen `<dialog>` index (six large rows, locales, email). |
| 00 | **Hero** `#top` | night-900 | two columns: eyebrow → H1 “Frontend Developer” (Archivo expanded) → Instrument Serif italic signature + note → lead → two CTAs; the girih medallion sits complete and right-aligned in its own column. Under a rule: one-line role statement + “Scroll to work” and a 5-cell spec strip (Focus, Experience, Availability, Location + coordinates, Local time with live clock). |
| 01 | **Capabilities** | plaster | title left / deck right; DISCIPLINES ruled label; three equal columns staggered by 3rem/6rem (D-01 engineering, D-02 spatial, D-03 systems & accessibility), each with code, title, summary, ruled 2-col skill grid. A lapis girih lattice field bleeds in from the top-right, masked behind the header/disciplines — no bottom ornament. |
| 02 | **Work** | plaster | six ruled records: sticky metadata column in clear tiers (outline numeral 01 + PROJECT / year stack → Instrument Serif title → brighter category → scope marker + status badge → TECHNOLOGIES ruled two-column ledger closed with a rule → full-width VISIT row; a faint girih rosette seal sits behind the index) | vertical rule | numbered three-beat ledger (gold serif-italic 01/02/03 + muted label in a 7rem rail, copy capped at 50ch, hairline rules). Record 05 (GeoSphere) drops the dark interactive figure across the full record width. |
| 03 | **Experience** | night-900 | sticky rail (outline index → period → current dot) | vertical rule | head in four steps (ORGANISATION kicker → company name → Instrument Serif italic role → ruled scope line), then "Delivered work" as a numbered ledger: gold italic index column | serif title with outlined status badge beneath | note + outlined technology chips. A large lapis girih tessellation field (scale 1.6, 960 px box, radial mask) bleeds in behind the top right. |
| 04 | **Lab** | plaster-2 | two staggered notes R-01 (cols 1–7) and R-02 (cols 7–12, dropped 3.5rem) with bordered tags; R-01 carries the **live girih relief** panel — a lazily mounted Three.js extrusion with a drag/keyboard turn and a static rosette fallback; a teal girih lattice worksheet field (masked, inset from the footer) fills the empty lower-right quadrant. |
| 05 | **About & approach** | plaster | studio portrait (4:5, chamfered corner) + lead paragraph on the left; principles 01–03 + two-column facts list on the right; a girih rosette construction drawing (guide ring + dashed axes, lapis) sits in the empty header quadrant. |
| 06 | **Contact** | lapis-field | large heading, `contact --priority=high` + big underlined email + copy button + hint, `connect` GitHub/LinkedIn, facts list (whoami, availability, location, languages) and the six-item index nav; a static girih field bleeds into the lower-left, under empty space, never under text. |
| — | **Footer** | night-950 | star + name → role · Portfolio / 2026 · italic tagline · © rights + back-to-top. |

**Nav pattern:** on desktop the rail is a *chapter index* — just numbers until hovered/focused
(tooltip label) with the active chapter marked by a saffron square (IntersectionObserver on a
mid-viewport band). On mobile the same index opens as a native `<dialog>` (showModal → inert
background, native focus trap, Esc, focus returns to the trigger) with large numbered rows.
Every section is also repeated in the contact index and reachable from the hero CTA.

**Routes:** `/en`, `/de`, `/fa` (static), `/` → 302 by `accept-language` (en default), 404 for
anything else, `sitemap.xml` with hreflang alternates, `robots.txt`, `manifest.webmanifest`,
`/og/{locale}.png`, `/icon.svg`, `/apple-icon.png`.

## 6. Motion + 3D inventory

| What | Where | Why it exists | How | Fallback |
| --- | --- | --- | --- | --- |
| **Girih construction** (signature 1) | Hero medallion | Makes the brand thesis visible: the octagon/star strapwork draws outward from the centre in radial buckets (`.14s` per 100 px), then the five coloured octagon “surfaces” fade in — *structure before surface*, once per page load. | CSS keyframes only, inside `@media (prefers-reduced-motion: no-preference)`; `pathLength="1"` + `stroke-dashoffset`; per-path `--d` delay; nothing runs in JS. | Reduced motion / no CSS animation: the same SVG renders in its finished state. Contact repeats the motif as a **static** field (`still`). |
| **GeoSphere study** (signature 2, real 3D) | Work record 05 | The project itself puts the same 250 countries on a flat map and a 3D globe with one shared selection. The figure is a working miniature: the globe is real geometry from GeoSphere's dataset, and the Flat/Globe toggle keeps the selected country. | Three.js r187 (`WebGLRenderer`, `PerspectiveCamera`, groups for tilt/spin) + `GLTFLoader`; `public/models/globe.glb` (194 KB: UV sphere, graticule, 4 711 simplified boundary segments, separate `hi-IRN/DEU/JPN/BRA/ZAF` nodes, unlit materials). Dynamic `import()` of `src/features/portfolio/lib/globe.ts` only after an IntersectionObserver (240 px margin) — zero bytes in the initial load. Drag / pinch-less pointer drag rotates (damped), arrow keys nudge when focused, country buttons slerp-free exponential ease to centroid and toggle the highlight node + marker; 2D mode swaps to `world-2d.svg` + inline highlight overlay + centroid marker. Render-on-demand rAF (stops when settled), DPR capped 1.75, ResizeObserver camera fit. | No WebGL / context creation fails / `saveData` / deviceMemory ≤ 2 GB / ≤ 2 cores: the globe never loads; the figure opens directly in Flat mode with the flat SVG, the same selectable country list and facts, plus a note explaining why. Before the GLB arrives a static `globe-still.svg` poster is shown. Reduced motion: selection jumps without easing, no auto-rotation (there is none). A11y: canvas `role="img"` + labelled instructions, countries are real `<button aria-pressed>`, facts in a `<dl>`, polite live region announces the selected country, both posters carry alt text in the locale. |
| **Section patterns** (pattern layer, 2026 review) | One expression per section, matched to its subject | Hero: the animated girih medallion (its own row above). Capabilities: lapis lattice drafting field, top-right (`GirihField`, scale 0.92, 14 % opacity, radial mask). Work: a per-record rosette seal behind the index plate (`GirihMark`, 104–136 px, 19 % lapis, radial mask). Experience: lapis-bright tessellation field top-right on night (12 %, scale 1.6, min(78vw, 960px) box, inset-inline-end -12 %, radial mask 26%→68 %). Lab: teal-deep lattice worksheet, inset above the footer rule in the lower-right quadrant (16 %). About: girih rosette construction drawing with guide ring + dashed axes (`GirihMark guides`, 230–400 px, 16 % lapis). Contact: static girih field lower-left. All use the medallion's own geometry (`buildGirihTile` / `buildGirihMotif`) — no decorative strips bolted to section bottoms. | Static SVG patterns/marks; `aria-hidden`; `pointer-events: none`; strokes via `vector-effect: non-scaling-stroke` (1.2 field, 1.15 mark, 0.85 dashed guide); CSS radial masks; zero JS. |
| **Girih relief study** (second 3D model, 2026 review) | Lab note R-01 (Three.js & WebGL) | The lab note is literally about Three.js/WebGL, so its illustration is a real extruded girih rosette: octagon plate, sixteen-point star and saffron inlay built with `ExtrudeGeometry` in `lib/tile.ts`. Drag / arrow keys rotate (damped, auto-drift 0.16 rad/s); lazy `import()` after an IntersectionObserver; shares the Three.js chunk with the GeoSphere study so nothing joins the initial load. | Poster rosette SVG rendered before WebGL arrives; no WebGL / low-power / `saveData` → `flat` state with the poster and a translated note; reduced motion: instant rotation, no drift, no easing. |
| Quiet transitions (≤240 ms) | everywhere | Feedback only: hover colour, underline colour, arrow nudge, row tint, chamfered button face, rail tooltip, globe/flat layer swap, copy-email label, tile/globe fade-in. | `--ease-out cubic-bezier(.16,1,.3,1)`; `--dur 240ms`; all disabled under reduced motion in the components that define them. | Instant state change. |

Deliberately absent: entrance fades on scroll, parallax, scroll-jacking, auto-rotating globe,
animated availability pulse, page-load overlays. Three moments total (hero girih draw, GeoSphere
globe, Lab girih relief); everything else is quiet.

## 7. Accessibility (WCAG 2.2 AA targets)

Semantic landmarks (`header/nav/main/footer`), one `h1` (accessible name from the `sr-only`
“Ali Kouhfar — Frontend Developer”, visual lines `aria-hidden`), `h2` per section via
`aria-labelledby`, `h3` per record/company/discipline, `h4` for employer projects and the study.
Skip link first in tab order; visible 2 px focus ring on every interactive element; dialog is
native modal with Esc + focus return; hit areas ≥ 34–48 px; `aria-current="location"` on the
active rail chapter and `aria-current="true"` on the active locale; external links
`rel="noopener noreferrer"`; copy-email feedback announced; `prefers-reduced-motion` honoured for
every signature moment; **475** rendered text nodes machine-checked for contrast (0 failures; the
ghost button's chamfered border is painted by a corner square so no solid layer sits behind its
label — axe and Lighthouse agree); the girih relief is a focusable `role="img"` canvas with arrow
controls; tests at 320/390/768/1024/1440/1920 across en/de/fa show no horizontal overflow;
results in `docs/qa/report.json`.

## 8. Performance and SEO decisions

- Fonts: all self-hosted in `public/fonts`, preloaded per locale via `Link` response headers
  (`proxy.ts`). Latin: Archivo variable wght+wdth (80 KB subset) + Instrument Sans variable
  400–700 (27 KB) + Instrument Serif italic (14 KB) preloaded; Instrument Serif roman (13 KB) and
  Instrument Sans italic (29 KB) load on discovery. Persian: four Peyda FaNum weights subset to
  Arabic + Basic Latin (33–34 KB each; regular/semibold/extrabold preloaded, bold on discovery),
  referenced only by `html[lang='fa']`. So `/en` and `/de` never download Peyda and `/fa` never
  downloads Archivo/Instrument (verified by the QA `fonts` section: loaded faces are exactly the
  locale's set). Every face was subset with `fontTools.subset` after the 2026 review — Archivo
  went from 90 KB to 80 KB; tooling note in README. `next/font` is not used; its per-route
  preloads could not be scoped by locale (hoisted onto every prerendered language).
- JS: React server components everywhere; only chrome (rail/dialog/clock/copy), the globe and
  girih relief (both lazy) and the image-free primitives ship client code. Measured from the
  served `/en` HTML: **206 KB gz** initial JS across 13 chunks (largest single chunk 71 KB gz);
  Three.js lives in a separate 154 KB gz chunk that is fetched only when either study scrolls near.
- CSS: plain CSS Modules + one global token sheet, **11.2 KB gz** total, no utility framework.
- Images: hero has no image (text-only LCP); portrait is a lazy `<picture>` AVIF/WebP/JPG at 560/880 w
  with width/height; posters are static SVGs; CLS 0 on all locales. The studio portrait is a
  derivative of the original shoreline photo (cutout, seamless backdrop, studio key, 4:5 crop) —
  see `scripts/makePortrait.py`.
- SEO: per-locale title/description from `meta`, canonical + hreflang + x-default, OpenGraph +
  Twitter cards pointing at regenerated 1200×630 `/og/{locale}.png`, Person JSON-LD (legacy
  structured-data email retained), sitemap with alternates, manifest and new star icons.
  Lighthouse reported mobile scores after the 2026 review of **en 93 / de 91 / fa 91 performance;
  100 accessibility, 100 best practices, 100 SEO** on all three (final JSON in
  `docs/qa/lighthouse-*.json`; LCP 3.3–3.4 s, FCP 1.1–1.4 s, TBT 0–50 ms, CLS 0, total 361–365 KiB).

## 9. 2026 review pass (post-delivery checklist)

- **Patterns**: bottom frieze ribbons removed. Every section now carries one pattern matched to its
  subject: Capabilities lattice field (top-right, lapis), a per-record girih rosette seal in Work,
  the Experience tessellation field, a teal lattice worksheet in Lab, the About rosette
  construction drawing (guide ring + dashed axes, lapis), the Contact field and the hero medallion.
  New shared `GirihMark` (motif + optional guides via `buildGirihMotif`'s `ring`/`axis`);
  `GirihField` simplified to the `<pattern>` field only (`GirihBand`/`buildGirihBand` removed).
- **Second 3D model**: `GirihTile` in Lab R-01 — Three.js `ExtrudeGeometry` rosette (octagon
  plate / 16-point star / saffron inlay) with drag + arrow-key rotation, auto-drift, poster SVG,
  IntersectionObserver lazy mount, `flat` fallback and reduced-motion path. Shares the lazy
  Three.js chunk with GeoSphere; nothing added to initial JS.
- **Experience hierarchy**: rail is now index → period → current; head is kicker → company →
  serif-italic role → ruled scope line; delivered work is a numbered ledger — gold italic project
  index column, serif title with outlined status badge beneath it, note + outlined technology
  chips; status badges differentiated (saffron outline for NDA, muted dashed for cancelled).
- **Experience ledger refinement (second pass)**: numbered project rows (serif-italic 01/02 in a
  2.4rem index column), badges as clean saffron outlines (no tint fill), technology stack as
  outlined chips; rail numerals brightened; badge/cancelled states kept legible on night.
- **Selected Work redesign**: metadata column rebuilt in four tiers — outline index + PROJECT /
  year stack, serif title, full-ink category, scope marker + status badge (live = saffron outline,
  published = muted outline), ruled two-column TECHNOLOGIES ledger closed with a rule,
  and a full-width VISIT row with arrow nudge; a faint girih rosette seal sits behind the index.
  The brief became a numbered ledger: gold Instrument Serif italic 01/02/03 + muted label in a
  fixed rail, hairline rules, copy capped at 50ch (≈65 characters).
- **Typography**: Literata/Vazirmatn replaced by Instrument Sans (reading), Instrument Serif
  (surface accent: signature, project titles, roles, structural terms) and Peyda for Persian;
  fonts subset and preloads trimmed to the LCP set.
- **Ghost button corner**: the chamfered outline is closed with a corner-square diagonal stroke
  (no solid layer behind the label; axe/Lighthouse read the true background) — since generalised
  into the shared `.chamfer-frame` helper below.
- **Chamfered borders everywhere**: the corner-square technique became one global helper,
  `.chamfer-frame` (globals.css) — add it to any positioned element that clips a corner with
  `clip-path` and draws a border; it paints the missing 1px 45° stroke above children (tunable
  via `--chamfer-width`, `--chamfer-border`, `--chamfer-color`; RTL flips the gradient, the
  logical inset already lands on the left edge). Applied to the ghost `Action` face and the Lab
  3D `.stage`; the pre-existing RTL clip-path polygons of `.stage`, `.portrait` and `.study`
  (missing their leading chamfer offset, so RTL never actually cut the corner) were fixed.
- **Hero title fit**: the desktop H1 (≥980) is sized `clamp(3.1rem, 7.3vw, 6.75rem)` (fa keeps
  `--t-display` via its locale override) so EN "Developer" and DE "Entwickler" stay inside the
  copy column and clear the medallion — previously the glyphs ran past the column into the
  girih svg, which (later in DOM order) painted its lines over the last letters.
- **Hero scroll-hint arrow (RTL)**: the vertical arrow no longer carries `flip-rtl` — `.down`
  alone rotates the right-pointing arrow 90° clockwise to point down in every locale. Flipping
  it first (scaleX(-1)) and then rotating +90° makes a left-pointing arrow, which points **up**
  in RTL (the old FA bug). Saved in `Hero.tsx`: `<Arrow className={styles.down} />`.
- **Studio portrait**: original photo cut out with a macOS Vision mask and composited onto a
  warm plaster seamless (`scripts/makePortrait.py` + `scripts/assets/portrait-mask.png`),
  exported at 4:5 for the About section; portrait alt copy updated in `content/ui.json`.
- **Constitution**: `src/features/portfolio` + `src/shared` feature layout with barrels, feature
  types in `types.ts`, shared primitives in `shared/components`, `PropsWithChildren`, explicit
  return types, component-file purity (Person JSON-LD built in `lib/structuredData.ts`), no
  `interface`/`any`/`function`; scripts use camelCase (`contentDiff.ts`, `makeOg.ts`,
  `makeAssets.mjs`, `makePortrait.py`, `buildGeo.py`), docs/assets/CSS kebab-case.
