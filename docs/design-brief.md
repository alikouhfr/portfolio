# Design brief — “Girih: structure before surface”

Portfolio of Ali Kouhfar — 2026 edition. Everything below was derived from the content itself
(six projects, three employers, an architectural engineering degree, Persian as a first
language, three locales, maps and spatial tools, and his own line *“Structure before surface.”*).

## 1. Content-derived vibe directions

**A. GIRIH — Structure before surface (chosen).**
A page *drawn on* Persian eight-fold geometry (girih): the octagon-and-star strapwork is a real
grid system, not ornament, and it is literally the thing he says he cares about — the structure
that exists before any surface is applied. Deep lapis night, lime plaster, turquoise, one
saffron spot; Archivo (expanded) as the structural voice, Literata as the reading/surface voice,
Vazirmatn for Persian. Motion follows the thesis: the strapwork draws first, colour fills after.
*Why it fits:* it joins his degree, his nationality, his “grid systems” practice and his own
tagline into one formal idea that cannot be swapped in from a template.

**B. FEHREST — the finding aid.**
The site as an archive index: series, scope notes, box lists, buff paper + stamp red +
typewriter labels. *Why it fits:* almost every project is an archive or catalogue (bookstore,
209-painter archive, film journal, country encyclopedia, travel wishlist). *Why rejected:* it
stays close to the retired “monograph/index” surface (numbering, plates, hairlines on paper) and
would read as a reskin rather than a new product.

**Recommended and built: A.** Rationale in one line: Girih turns his sentence into a form —
and the last layer it adds is the only 3D moment, a miniature of his own GeoSphere.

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
(`scripts/qa.mjs` also checks every rendered text node live: 415 nodes, 0 failures).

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
| Reading / surface | **Literata** 400 + 400 italic | a screen-first book face; carries the three-beat briefs, project titles, the signature line and pull emphasis. The italic is the “surface” voice inside the structural page. |
| Persian | **Vazirmatn** (self-hosted subsets, 100–900) | neutral contemporary Persian with proper Persian digits; replaces both stacks under `html[lang='fa']`, leading loosened (body 1.9, headings 1.36), tracking and uppercase switched off. |

No monospace anywhere (the retired build used JetBrains Mono for stacks/labels). Stacks are set in
Archivo 12.5 px; metadata labels are Archivo 11.5 px / 0.16em tracking.

Fluid scale (`:root`): `--t-display clamp(3.1rem, 8.6vw, 8.25rem)` · `--t-h2 clamp(2.05rem, 4.6vw, 4.25rem)` ·
`--t-h3 clamp(1.5rem, 2.5vw, 2.15rem)` · `--t-lead clamp(1.18rem, 1.6vw, 1.5rem)` ·
`--t-body clamp(1rem, .55vw + .85rem, 1.125rem)` · labels 0.72rem. Hero H1 line-height 0.84
(FA 1.14); H2 0.98; body 1.62 (FA 1.88); measure 42–62ch depending on role.

Type-layout ideas worth naming: the H1’s second line is indented; section headers put the title
on the structural left and a right-anchored deck beside it; every project title is set in Literata
against Archivo metadata; the principle rows in About pair an italic serif architectural term
with a bold Archivo engineering term separated by an arrow (`Load distribution → State ownership`).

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
| 00 | **Hero** `#top` | night-900 | two columns: eyebrow → H1 “Frontend Developer” (Archivo expanded) → italic Literata signature + note → lead → two CTAs; the girih medallion sits complete and right-aligned in its own column. Under a rule: one-line role statement + “Scroll to work” and a 5-cell spec strip (Focus, Experience, Availability, Location + coordinates, Local time with live clock). |
| 01 | **Capabilities** | plaster | title left / deck right; DISCIPLINES ruled label; three equal columns staggered by 3rem/6rem (D-01 engineering, D-02 spatial, D-03 systems & accessibility), each with code, title, summary, ruled 2-col skill grid. |
| 02 | **Work** | plaster | six ruled records: sticky metadata column (ghost lapis numeral, Literata title, category, scope marker + status badge, stack, visit link) | vertical rule | three-beat brief (Challenge / Approach / Outcome). Record 05 (GeoSphere) drops the dark interactive figure across the full record width. |
| 03 | **Experience** | night-900 | sticky period rail (current dot) | vertical rule | Organisation kicker, company name at display size, italic role + scope, “Delivered work” rows with title (linked when live), status badge and stack. |
| 04 | **Lab** | plaster-2 | two staggered notes R-01 (cols 1–7) and R-02 (cols 7–12, dropped 3.5rem) with bordered mono-free tags. |
| 05 | **About & approach** | plaster | portrait (4:5, chamfered corner) + lead paragraph on the left; principles 01–03 + two-column facts list on the right; section note under a full-width rule. |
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
| **GeoSphere study** (signature 2, real 3D) | Work record 05 | The project itself puts the same 250 countries on a flat map and a 3D globe with one shared selection. The figure is a working miniature: the globe is real geometry from GeoSphere's dataset, and the Flat/Globe toggle keeps the selected country. | Three.js r187 (`WebGLRenderer`, `PerspectiveCamera`, groups for tilt/spin) + `GLTFLoader`; `public/models/globe.glb` (194 KB: UV sphere, graticule, 4 711 simplified boundary segments, separate `hi-IRN/DEU/JPN/BRA/ZAF` nodes, unlit materials). Dynamic `import()` of `src/lib/globe.ts` only after an IntersectionObserver (240 px margin) — zero bytes in the initial load. Drag / pinch-less pointer drag rotates (damped), arrow keys nudge when focused, country buttons slerp-free exponential ease to centroid and toggle the highlight node + marker; 2D mode swaps to `world-2d.svg` + inline highlight overlay + centroid marker. Render-on-demand rAF (stops when settled), DPR capped 1.75, ResizeObserver camera fit. | No WebGL / context creation fails / `saveData` / deviceMemory ≤ 2 GB / ≤ 2 cores: the globe never loads; the figure opens directly in Flat mode with the flat SVG, the same selectable country list and facts, plus a note explaining why. Before the GLB arrives a static `globe-still.svg` poster is shown. Reduced motion: selection jumps without easing, no auto-rotation (there is none). A11y: canvas `role="img"` + labelled instructions, countries are real `<button aria-pressed>`, facts in a `<dl>`, polite live region announces the selected country, both posters carry alt text in the locale. |
| Quiet transitions (≤240 ms) | everywhere | Feedback only: hover colour, underline colour, arrow nudge, row tint, chamfered button face, rail tooltip, globe/flat layer swap, copy-email label. | `--ease-out cubic-bezier(.16,1,.3,1)`; `--dur 240ms`; all disabled under reduced motion in the components that define them. | Instant state change. |

Deliberately absent: entrance fades on scroll, parallax, scroll-jacking, auto-rotating globe,
animated availability pulse, page-load overlays. Cap: exactly two signature moments.

## 7. Accessibility (WCAG 2.2 AA targets)

Semantic landmarks (`header/nav/main/footer`), one `h1` (accessible name from the `srOnly`
“Ali Kouhfar — Frontend Developer”, visual lines `aria-hidden`), `h2` per section via
`aria-labelledby`, `h3` per record/company/discipline, `h4` for employer projects and the study.
Skip link first in tab order; visible 2 px focus ring on every interactive element; dialog is
native modal with Esc + focus return; hit areas ≥ 34–48 px; `aria-current="location"` on the
active rail chapter and `aria-current="true"` on the active locale; external links
`rel="noopener noreferrer"`; copy-email feedback announced; `prefers-reduced-motion` honoured for
both signature moments; 415 rendered text nodes machine-checked for contrast (0 failures);
tests at 320/390/768/1024/1440/1920 across en/de/fa show no horizontal overflow; results in
`docs/qa/report.json`.

## 8. Performance and SEO decisions

- Fonts: all self-hosted in `public/fonts`, preloaded per locale via `Link` response headers
  (`proxy.ts`). Latin: Archivo variable wght+wdth (90 KB) + Literata static 400/400i (20/21 KB);
  Persian: Vazirmatn arabic (46 KB) + latin (34 KB) subsets, referenced only by `html[lang='fa']`.
  So `/en` and `/de` never download Vazirmatn and `/fa` never downloads Archivo/Literata
  (verified: only 3 requests on `/en`, 2 on `/fa`). Literata’s variable `opsz` face was dropped
  after Lighthouse showed it costing ~110 KB per style and 1 s of mobile LCP. `next/font` was
  replaced with hand-written `@font-face` rules when its per-route preloads proved impossible to
  scope by locale (they were hoisted onto every prerendered language).
- JS: React server components everywhere; only chrome (rail/dialog/clock/copy), the globe
  (lazy) and the image-free primitives ship client code. Measured from the served `/en` HTML:
  **193 KB gz** initial JS across 10 chunks (largest single chunk 71 KB gz); Three.js lives in a
  separate 154 KB gz chunk that is fetched only when the GeoSphere figure scrolls near.
- CSS: plain CSS Modules + one global token sheet, **7.4 KB gz** total, no utility framework.
- Images: hero has no image (text-only LCP); portrait is lazy `<picture>` AVIF/WebP/JPG at 560/880 w
  with width/height; posters are static SVGs; CLS 0 on all locales.
- SEO: per-locale title/description from `meta`, canonical + hreflang + x-default, OpenGraph +
  Twitter cards pointing at regenerated 1200×630 `/og/{locale}.png`, Person JSON-LD (legacy
  structured-data email retained), sitemap with alternates, manifest and new star icons.
  Lighthouse reported mobile scores of **en 94 / de 97 / fa 95 performance; 100 accessibility,
  100 best practices, 100 SEO** on all three (final JSON in `docs/qa/lighthouse-*.json`; median
  LCP 2.6–3.0 s, FCP 1.1 s, TBT 50–70 ms, CLS 0).
