import puppeteer from 'puppeteer-core'
import { mkdir } from 'node:fs/promises'
import { buildGirih } from '../src/shared/lib/girih'
import enDict from '../content/dictionary.en.json'
import deDict from '../content/dictionary.de.json'
import faDict from '../content/dictionary.fa.json'
import type { Dictionary, Locale } from '../src/features/portfolio/types'

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const OUT = 'public/og'
const SITE = 'https://alikouhfar.runflare.run'

const dicts: Record<Locale, Dictionary> = { en: enDict, de: deDict, fa: faDict }
const locales: Array<Locale> = ['en', 'de', 'fa']

await mkdir(OUT, { recursive: true })

const pattern = buildGirih()
const girihSvg = `<svg class="girih" viewBox="0 0 ${pattern.view} ${pattern.view}" xmlns="http://www.w3.org/2000/svg">
  <g fill="none" stroke="#8fa9ee" stroke-width="2.2" stroke-linejoin="round" opacity="0.8">
    ${pattern.groups.map((g) => `<path d="${g.d}"/>`).join('')}
  </g>
  <g>
    ${pattern.fills
      .map(
        (f) =>
          `<path d="${f.d}" fill="${f.tone === 'lapis' ? '#8fa9ee' : f.tone === 'turquoise' ? '#5bc8bd' : '#f0ae45'}" opacity="0.26"/>`,
      )
      .join('')}
  </g>
  <circle cx="${pattern.center}" cy="${pattern.center}" r="${pattern.disc}" fill="none" stroke="#5bc8bd" stroke-width="2.4" opacity="0.9"/>
  <circle cx="${pattern.center}" cy="${pattern.center}" r="${pattern.disc - 16}" fill="none" stroke="#8fa9ee" stroke-width="1.4" opacity="0.5"/>
</svg>`

const html = (locale: Locale) => {
  const d = dicts[locale]
  const rtl = locale === 'fa'
  const serifFont = rtl
    ? `'Vazirmatn', sans-serif`
    : `'Literata', Georgia, serif`
  return `<!doctype html>
<html lang="${locale}" dir="${rtl ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8"/>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62.5..125,100..900&family=Literata:ital,opsz,wght@0,7..72,200..900;1,7..72,200..900&family=Vazirmatn:wght@100..900&display=swap" rel="stylesheet"/>
<style>
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #0b1524; color: #f2ede1; font-family: 'Archivo', sans-serif; position: relative; }
  .frame { position: absolute; inset: 0; padding: 54px 64px; display: flex; flex-direction: column; justify-content: space-between; }
  .top { display: flex; align-items: center; justify-content: space-between; gap: 24px; position: relative; z-index: 2; }
  .brand { display: flex; align-items: center; gap: 14px; }
  .star { width: 34px; height: 34px; color: #f0ae45; }
  .brandName { font-size: 17px; font-weight: 650; letter-spacing: 0.16em; text-transform: uppercase; }
  .edition { font-size: 12px; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase; color: #a8b4c8; }
  .main { position: relative; z-index: 2; max-width: 780px; ${rtl ? 'text-align: right;' : ''} }
  .signature { font-family: ${serifFont}; font-style: ${rtl ? 'normal' : 'italic'}; font-weight: ${rtl ? 700 : 400}; font-size: ${rtl ? '78px' : '92px'}; line-height: 1.14; letter-spacing: ${rtl ? '0' : '-0.02em'}; }
  .rule { width: 96px; height: 2px; background: #3d5a94; margin-block: 26px; }
  .role { font-size: 20px; font-weight: 500; color: #a8b4c8; max-width: 640px; line-height: 1.5; ${rtl ? 'margin-inline-start: auto;' : ''} }
  .foot { display: flex; align-items: center; justify-content: space-between; gap: 24px; position: relative; z-index: 2; }
  .meta { font-size: 13px; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: #8b9ab5; }
  .url { font-size: 15px; font-weight: 600; letter-spacing: 0.08em; color: #f0ae45; direction: ltr; }
  .girih { position: absolute; right: ${rtl ? 'auto' : '-240px'}; ${rtl ? 'left: -240px;' : ''} top: 50%; transform: translateY(-50%); width: 760px; height: 760px; z-index: 1; }
  .tone { position: absolute; inset-block-start: 0; inset-inline-start: 0; width: 100%; height: 6px; background: linear-gradient(90deg, #f0ae45 0 28%, #1b3a85 28% 100%); }
</style>
</head>
<body>
  <div class="tone"></div>
  ${girihSvg}
  <div class="frame">
    <div class="top">
      <div class="brand">
        <svg class="star" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M5.4 5.4h21.2v21.2H5.4z"/><path fill="currentColor" d="M16 1.06 30.94 16 16 30.94 1.06 16z"/></svg>
        <span class="brandName">${d.nav.brand}</span>
      </div>
      <span class="edition">${d.nav.portfolio}</span>
    </div>
    <div class="main">
      <div class="signature">${d.approach.signature}</div>
      <div class="rule"></div>
      <div class="role">${d.hero.role}</div>
    </div>
    <div class="foot">
      <span class="meta">${d.nav.role} · ${d.hero.focusValue}</span>
      <span class="url">${SITE.replace('https://', '')}/${locale}</span>
    </div>
  </div>
</body>
</html>`
}

const browser = await puppeteer.launch({ executablePath: CHROME, headless: true })

for (const locale of locales) {
  const page = await browser.newPage()
  await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 })
  await page.setContent(html(locale), { waitUntil: 'load', timeout: 60000 })
  await page.evaluate(async () => {
    await document.fonts.ready
  })
  await new Promise((resolve) => setTimeout(resolve, 900))
  await page.screenshot({ path: `${OUT}/${locale}.png`, type: 'png' })
  console.log('og', locale)
  await page.close()
}

await browser.close()
