# Content inventory — checklist

Source of truth: `content/`. Every string was migrated verbatim from the legacy app on `main`.
The automated proof lives in `docs/content-diff.md` (**839 legacy string leaves → 839 present,
615 unique, 0 missing, 0 altered**).

## 1. Dictionaries — `content/dictionary.{en,de,fa}.json`

Same shape and keys as the legacy dictionaries (reformatted JSON only; no key added, removed or
renamed). `Dictionary` is derived from `dictionary.en.json`; `de` and `fa` are typed against it.

| File | SHA-256 |
| --- | --- |
| `dictionary.en.json` | `d86bf362…785a` |
| `dictionary.de.json` | `87b69bce…708e` |
| `dictionary.fa.json` | `7e87af1d…e862` |

Contents, per locale:

- `nav` — 15 keys (brand, role, six section labels, availability, openMenu, closeMenu,
  skipToContent, primaryLabel, mobileLabel, portfolio).
- `hero` — 23 keys (eyebrow, name, role, title1/title2, subtitle tri-part, CTAs, coordinates,
  localTime, labels, scrollHint, status…).
- `capabilities` — eyebrow, heading, desc, note, 2 labels, **3 disciplines** (D-01/D-02/D-03) with
  codes, titles, summaries and **17 skills** in total (7 + 5 + 5).
- `selectedWork` — eyebrow, heading, desc, count (`06 projects`), note, 11 labels.
- `experience` — eyebrow, heading, desc, count (`03 companies`), note, 8 labels.
- `lab` — eyebrow, heading, desc, count (`02 experiments`), `stack` label, 2 experiments
  (code, title, description, 3 tags each), note.
- `approach` — eyebrow, heading, lead, 5 facts, 3 principles (code / structural / applied /
  description), signature, signatureNote, sectionNote.
- `contact` — eyebrow, heading, 2 prompt labels, whoami + value, status/location/languages labels
  and values, email hint, copy/copied labels, index label, backToTop, rights.
- `meta` — title, description, tagline.

Checks:

- [x] All keys and arrays identical in the three locales (shape checked before migration).
- [x] Persian copy untouched (authored Persian, Persian digits).
- [x] Six labels preserved but intentionally not printed (retired layout chrome):
      `hero.fig`, `hero.sheet`, `hero.blueprint`, `contact.colophon` (names the retired type
      system), `experience.labels.plate`, `experience.labels.period`.
- [x] Two conditional labels stay in the templates but no data triggers them:
      `selectedWork.labels.nda`, `selectedWork.labels.underNda`.

## 2. Projects — `content/projects.json` (6 records, 39 stack tokens, 2 live links)

| # | Cover key | Scope | Visibility | Link | Stack | English title |
| --- | --- | --- | --- | --- | --- | --- |
| 01 | `books` | client | public | https://shiraliniabooks.com | 6 | Shiralinia Books — The Author’s Bookstore |
| 02 | `art` | client | public | https://martexart.com | 6 | MARTEX — Iranian Women Painters |
| 03 | `portfolio` | personal | public | — | 4 | Portfolio — Studio Gallery |
| 04 | `watchLog` | personal | public | — | 8 | Chronicle — Film & TV Journal |
| 05 | `geosphere` | personal | public | — | 7 | GeoSphere — Geographical Encyclopedia |
| 06 | `wayfare` | personal | public | — | 8 | Wayfare — Travel Wishlist & Map |

Each record: `id`, `link?`, `cover`, `scope`, `visibility`, `stack[]` and `copy` for en/de/fa with
`year`, `title`, `category`, `challenge`, `approach`, `outcome` (18 prose fields per project =
108 prose strings in total).

- [x] All links kept exactly; no URL invented for the four personal products.
- [x] `cover` kept as a legacy data key only — no legacy cover SVG is reused or shipped.
- [x] GeoSphere's id is the hook for the 3D study (`GLOBE_PROJECT_ID` in `src/shared/config/site.ts`).

## 3. Experience — `content/experience.json` (3 employers, 5 employer projects)

- **Isiran** — Frontend Developer · Enterprise services & B2B platforms · 2025 — Present (current)
  - Keramat — Retirement Services — `nda` — React, TypeScript, Vite, Tailwind CSS, TanStack Query
  - Padin — B2B Administration Panel — `nda` — Angular, TypeScript, RxJS, Monorepo
- **Setigh Fara Ofogh** — Frontend Developer · Nationwide fleet telemetry · realtime · 2024 — 2025
  - Sepahtan — Live Fleet Operations — `cancelled` — React, TypeScript, Shadcn UI, SignalR, MapLibre GL
- **Isiran Institute** — Senior Frontend Developer · Commerce, recruitment & learning platforms · 2023 — 2024
  - TBAO — Storefront & Recruitment — `live` — https://tbao.ir — JavaScript, Webpack, Sass, .NET MVC
  - Isilearning — Learning Platform — `live` — https://isilearning.ir — Angular, RxJS, TypeScript

- [x] Employer work stays under Experience; Selected Work still holds only work built outside these companies.
- [x] NDA projects have no link; live projects keep their links.

## 4. Not-found copy and new interface copy

- `content/not-found.json` — 3 locales × 4 strings (`eyebrow`, `heading`, `description`, `home`).
  Rendered on the static 404 and on the unknown-locale fallback.
- `content/ui.json` — **new** (never replacing legacy copy): 25 strings × 3 locales for the index
  drawer, language/close labels, portrait alt text, the GeoSphere study (kicker, title, body,
  countries, drag hint, view toggle, five fact labels, source, fallback, two alt texts, selected
  label) and the Lab girih relief (label, hint, fallback).

## 5. Site metadata — `content/site.json`

- [x] Name, role, site URL (`https://alikouhfar.runflare.run`), email (`alikouhfr@gmail.com`),
      structured-data email (`hello@alikouhfar.com`), GitHub (`alikouhfar-work`), LinkedIn
      (`linkedin.com/in/alikouhfar`), city/country, time zone (`Asia/Tehran`).
- [x] The 9 keywords from the legacy layout are kept and emitted as `metadata.keywords`.
- [x] `NEXT_PUBLIC_*` env overrides still win, so the existing untracked `.env` keeps working.

## 6. Media and artwork

| Asset | Status |
| --- | --- |
| `public/images/portrait.png` | kept untouched (3024×4032 source) |
| `scripts/assets/portrait-mask.png` | **new** — macOS Vision person mask (1512×2016) of `portrait.png` |
| `scripts/assets/portrait-studio.jpg` | **new** — 2400×3000 studio master (`scripts/make-portrait.py`: cutout on plaster seamless, warm key, chin shadow, 4:5 crop) |
| `public/images/portrait/portrait-{560,880}.{avif,webp,jpg}` | **new** crops from the studio master (sharp; 4:5) |
| `public/og/{en,de,fa}.png` | **new** 1200×630 cards generated from the new design (`scripts/make-og.ts`) |
| `public/icons/*`, `src/app/icon.svg`, `src/app/apple-icon.png` | **new** eight-point star mark (`scripts/make-assets.mjs`) |
| `public/models/globe.glb` | **new** ~194 KB — built from GeoSphere's country dataset (`scripts/build-geo.py`) |
| `public/geo/globe-still.svg`, `public/geo/world-2d.svg` | **new** static globe + 2D map from the same data |
| legacy project-cover SVGs, old OG cards, old fonts, portrait beach crop | removed with the retired design (recoverable from `main`) |

## 7. GeoSphere study data — `content/geo/`

- `featured.json` — five countries (IRN, DEU, JPN, BRA, ZAF): names, capitals and regions in en/de/fa,
  real population, area, border count and centroid from GeoSphere's baked REST Countries dataset.
- `highlights.json` — equirectangular (1000×500) SVG paths for the same five outlines.
- Source note recorded in the file: “GeoSphere country dataset (REST Countries v5 facts,
  Natural Earth boundaries)”.

## 8. Rendered parity

`scripts/qa.mjs` (section `parity`) loads `/en`, `/de`, `/fa` and checks that every dictionary,
project and experience string expected on the page is present in the rendered DOM — 219 / 220 / 220
strings checked, **0 missing** after excluding the retired chrome and unused conditionals listed above.
