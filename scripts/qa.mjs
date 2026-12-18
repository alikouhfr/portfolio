/* QA harness for the 2026 portfolio. Run with the production server on :3100.
   Designed to be read alongside docs/qa/report.md. */
import puppeteer from 'puppeteer-core'
import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const ORIGIN = process.env.ORIGIN ?? 'http://localhost:3100'
const root = process.cwd()
const outDir = path.join(root, 'docs/qa')
await mkdir(outDir, { recursive: true })

const results = { checkedAt: new Date().toISOString(), origin: ORIGIN, sections: {} }
const log = (name, value) => {
  results.sections[name] = value
  console.log(name, JSON.stringify(value).slice(0, 400))
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--hide-scrollbars', '--force-color-profile=srgb'],
})

const newPage = async (width, height, opts = {}) => {
  const page = await browser.newPage()
  await page.setViewport({ width, height, deviceScaleFactor: opts.dpr ?? 1 })
  if (opts.reducedMotion) {
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  }
  if (opts.noWebgl) {
    await page.evaluateOnNewDocument(() => {
      const original = HTMLCanvasElement.prototype.getContext
      HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
        if (String(type).includes('webgl')) return null
        return original.call(this, type, ...rest)
      }
    })
  }
  return page
}

const settle = async (page) => {
  await page.evaluate(async () => {
    await document.fonts.ready
    document.documentElement.style.scrollBehavior = 'auto'
  })
  await new Promise((resolve) => setTimeout(resolve, 400))
}

// ---------------------------------------------------------------------------
// 1. responsive: no horizontal overflow, headings, lang/dir, meta tags
// ---------------------------------------------------------------------------
const responsive = {}
for (const locale of ['en', 'de', 'fa']) {
  responsive[locale] = {}
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    const page = await newPage(width, 900)
    await page.goto(`${ORIGIN}/${locale}`, { waitUntil: 'networkidle0', timeout: 90000 })
    await settle(page)
    responsive[locale][width] = await page.evaluate(() => {
      const overflow = [...document.querySelectorAll('body *')]
        .filter((el) => {
          if (el.closest('nav[aria-label]') && getComputedStyle(el).position === 'fixed') return false
          if (el.closest('[aria-hidden="true"]')) return false
          const style = getComputedStyle(el)
          if (style.position === 'fixed') return false
          const r = el.getBoundingClientRect()
          return r.width > 0 && (r.right > document.documentElement.clientWidth + 1 || r.left < -1)
        })
        .slice(0, 6)
        .map((el) => `${el.tagName}.${String(el.className).slice(0, 48)}`)
      return {
        scrollW: document.documentElement.scrollWidth,
        clientW: document.documentElement.clientWidth,
        h1: document.querySelector('h1')?.innerText.replace(/\s+/g, ' ').trim().slice(0, 80),
        lang: document.documentElement.lang,
        dir: document.documentElement.dir,
        h2: document.querySelectorAll('h2').length,
        h3: document.querySelectorAll('h3').length,
        bleed: overflow,
        title: document.title,
      }
    })
    if (width === 1440) {
      responsive[locale].meta = await page.evaluate(() => {
        const get = (sel) => document.querySelector(sel)?.getAttribute('content') ?? null
        const link = (rel) => [...document.querySelectorAll(`link[rel="${rel}"]`)].map((l) => l.hreflang ? `${l.hreflang}:${l.href}` : l.href)
        return {
          description: get('meta[name="description"]'),
          ogTitle: get('meta[property="og:title"]'),
          ogImage: get('meta[property="og:image"]'),
          canonical: link('canonical'),
          alternates: link('alternate'),
          jsonLd: Boolean(document.querySelector('script[type="application/ld+json"]')),
        }
      })
    }
    await page.close()
  }
}
log('responsive', responsive)

// ---------------------------------------------------------------------------
// 2. accessibility basics + computed contrast of every visible text leaf
// ---------------------------------------------------------------------------
const page = await newPage(1440, 900)
await page.goto(`${ORIGIN}/en`, { waitUntil: 'networkidle0', timeout: 90000 })
await settle(page)
const a11y = await page.evaluate(() => {
  const parse = (color) => {
    const m = color.match(/rgba?\(([^)]+)\)/)
    if (m) {
      const parts = m[1].split(/[,\s/]+/).filter(Boolean).map(Number)
      return [parts[0], parts[1], parts[2], parts.length > 3 ? parts[3] : 1]
    }
    const c = color.match(/color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+))?\)/)
    if (c) {
      return [Number(c[1]) * 255, Number(c[2]) * 255, Number(c[3]) * 255, c[4] === undefined ? 1 : Number(c[4])]
    }
    return [0, 0, 0, 0]
  }
  const rgbToHex = (c) => '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('')
  const lum = (c) => {
    const f = (v) => {
      const s = v / 255
      return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
    }
    return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2])
  }
  const blend = (fg, bg) => {
    const a = fg[3]
    return [fg[0] * a + bg[0] * (1 - a), fg[1] * a + bg[1] * (1 - a), fg[2] * a + bg[2] * (1 - a), 1]
  }
  const ratio = (a, b) => {
    const la = lum(a)
    const lb = lum(b)
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05)
  }
  const bgOf = (el) => {
    let node = el
    let acc = [0, 0, 0, 0]
    while (node && node !== document.documentElement) {
      const c = parse(getComputedStyle(node).backgroundColor)
      if (c[3] > 0) {
        acc = acc[3] === 0 ? c : blend(acc, c)
        if (acc[3] >= 0.99) return acc
      }
      node = node.parentElement
    }
    const body = parse(getComputedStyle(document.body).backgroundColor)
    return acc[3] === 0 ? body : blend(acc, body)
  }

  const failures = []
  const seen = new Set()
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const text = walker.currentNode.textContent.trim()
    if (text.length < 2) continue
    const el = walker.currentNode.parentElement
    if (!el || seen.has(el)) continue
    seen.add(el)
    const style = getComputedStyle(el)
    if (style.visibility === 'hidden' || style.display === 'none' || Number(style.opacity) < 0.99) continue
    if (el.closest('.sr-only, .skip-link, script, style, dialog:not([open])')) continue
    if (el.closest('[aria-hidden="true"]')) continue
    const rect = el.getBoundingClientRect()
    if (rect.width === 0 || rect.height === 0) continue

    const fg = parse(style.color)
    const face = el.closest('a,button')?.querySelector('[class*="face"]')
    let bg
    if (face) {
      // Ghost buttons paint their chamfered border as the face and the ground as ::after.
      const inner = parse(getComputedStyle(face, '::after').backgroundColor)
      const outer = parse(getComputedStyle(face).backgroundColor)
      const fill = inner[3] > 0 ? inner : outer
      bg = blend(fill, bgOf(face.parentElement))
    } else {
      bg = bgOf(el)
    }
    const effective = fg[3] < 1 ? blend(fg, bg) : fg
    const cr = ratio(effective, bg)
    const size = parseFloat(style.fontSize)
    const bold = Number(style.fontWeight) >= 700
    const large = size >= 24 || (bold && size >= 18.66)
    const need = large ? 3 : 4.5
    if (cr < need) {
      failures.push({
        text: text.slice(0, 50),
        cr: Number(cr.toFixed(2)),
        size: Number(size.toFixed(1)),
        fg: rgbToHex(effective),
        bg: rgbToHex(bg),
        tag: el.tagName,
        cls: String(el.className).slice(0, 40),
      })
    }
  }
  failures.sort((a, b) => a.cr - b.cr)

  const imgs = [...document.querySelectorAll('img')]
  const linksWithoutName = [...document.querySelectorAll('a')].filter((a) => {
    const name = (a.getAttribute('aria-label') ?? '') + a.innerText + (a.querySelector('img')?.getAttribute('alt') ?? '')
    return name.trim().length === 0 && !a.hasAttribute('aria-hidden')
  }).length
  const buttons = [...document.querySelectorAll('button')]
  const buttonsWithoutName = buttons.filter((b) => !(b.innerText.trim() || b.getAttribute('aria-label'))).length
  const skip = document.querySelector('a.skip-link')
  return {
    contrastFailures: failures,
    contrastChecked: seen.size,
    images: imgs.map((img) => ({ src: img.currentSrc.split('/').pop(), alt: img.alt, w: img.naturalWidth })),
    imagesWithoutAlt: imgs.filter((img) => !img.alt).length,
    linksWithoutName,
    buttonsWithoutName,
    buttonCount: buttons.length,
    landmarkCount: document.querySelectorAll('main, header, footer, nav').length,
    headingOrder: [...document.querySelectorAll('h1,h2,h3,h4')].map((h) => h.tagName + ':' + h.innerText.trim().slice(0, 26)),
    skipFirst: skip === document.body.firstElementChild || document.body.firstElementChild?.contains(skip),
    skipTargetExists: Boolean(document.querySelector(skip?.getAttribute('href') ?? '')),
  }
})
log('a11y', a11y)
await page.close()

// ---------------------------------------------------------------------------
// 3. keyboard: tab order start, skip link, mobile dialog
// ---------------------------------------------------------------------------
const keyboard = {}
{
  const p = await newPage(390, 844)
  await p.goto(`${ORIGIN}/en`, { waitUntil: 'networkidle0', timeout: 90000 })
  await settle(p)
  const order = []
  for (let i = 0; i < 8; i += 1) {
    await p.keyboard.press('Tab')
    order.push(
      await p.evaluate(() => {
        const el = document.activeElement
        return `${el?.tagName}:${(el?.getAttribute('aria-label') ?? el?.innerText ?? '').replace(/\s+/g, ' ').slice(0, 30)}`
      }),
    )
  }
  keyboard.firstTabsMobile = order

  await p.evaluate(() => {
    const button = document.querySelector('button[aria-controls="site-index"]')
    button.focus()
    button.click()
  })
  await new Promise((r) => setTimeout(r, 400))
  keyboard.dialog = await p.evaluate(() => {
    const d = document.getElementById('site-index')
    return {
      open: d.open,
      focusInside: d.contains(document.activeElement),
      focusLabel: (document.activeElement.getAttribute('aria-label') ?? document.activeElement.innerText ?? '').slice(0, 40),
      htmlLocked: getComputedStyle(document.documentElement).overflow,
      links: d.querySelectorAll('a').length,
    }
  })
  await p.keyboard.press('Escape')
  await new Promise((r) => setTimeout(r, 300))
  keyboard.dialogAfterEsc = await p.evaluate(() => ({
    open: document.getElementById('site-index').open,
    focusBackOnButton: document.activeElement?.getAttribute('aria-controls') === 'site-index',
    htmlOverflow: getComputedStyle(document.documentElement).overflow,
  }))

  // open again by keyboard and use a link
  await p.evaluate(() => document.querySelector('button[aria-controls="site-index"]').focus())
  await p.keyboard.press('Enter')
  await new Promise((r) => setTimeout(r, 300))
  await p.evaluate(() => document.querySelector('#site-index a[href="#lab"]').click())
  await new Promise((r) => setTimeout(r, 900))
  keyboard.dialogNav = await p.evaluate(() => ({
    dialogOpen: document.getElementById('site-index').open,
    hash: location.hash,
    labTop: Math.round(document.getElementById('lab').getBoundingClientRect().top),
  }))
  await p.close()
}
log('keyboard', keyboard)

// ---------------------------------------------------------------------------
// 4. globe study: lazy load, 3D, selection, 2D toggle, keyboard, fallbacks
// ---------------------------------------------------------------------------
const globe = {}
{
  const p = await newPage(1440, 900)
  const requests = []
  p.on('response', (res) => {
    const url = res.url()
    if (url.includes('.glb') || url.includes('globe') || url.includes('three')) requests.push(`${url.replace(ORIGIN, '')} ${res.status()}`)
  })
  await p.goto(`${ORIGIN}/en`, { waitUntil: 'networkidle0', timeout: 90000 })
  await settle(p)
  globe.beforeScroll = await p.evaluate(() => document.querySelector('#work figure [data-status]')?.getAttribute('data-status'))
  await p.evaluate(() => document.querySelector('#work figure').scrollIntoView({ block: 'center' }))
  await new Promise((r) => setTimeout(r, 3500))
  globe.afterScroll = await p.evaluate(() => {
    const fig = document.querySelector('#work figure')
    const canvas = fig.querySelector('canvas')
    return {
      status: fig.querySelector('[data-status]')?.getAttribute('data-status'),
      canvasOpacity: getComputedStyle(canvas).opacity,
      canvasSize: [canvas.width, canvas.height],
      facts: fig.querySelector('dl')?.innerText.replace(/\s+/g, ' ').slice(0, 120),
      gl: Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl')),
    }
  })
  const pickCountry = async (needle) => {
    await p.evaluate((text) => {
      ;[...document.querySelectorAll('#work figure button')].find((b) => b.textContent.includes(text)).click()
    }, needle)
  }
  const pickView = async (label) => {
    await p.evaluate((text) => {
      ;[...document.querySelectorAll('#work figure [role="group"] button')].find((b) => b.textContent.trim() === text).click()
    }, label)
  }
  await pickCountry('Germany')
  await new Promise((r) => setTimeout(r, 1400))
  globe.afterSelect = await p.evaluate(() => {
    const fig = document.querySelector('#work figure')
    const pressed = [...fig.querySelectorAll('button[aria-pressed="true"]')].map((b) => b.innerText.replace(/\s+/g, ' ').trim())
    return { pressed, facts: fig.querySelector('dl')?.innerText.replace(/\s+/g, ' ').slice(0, 120) }
  })
  await pickView('Flat')
  await new Promise((r) => setTimeout(r, 700))
  globe.flatMode = await p.evaluate(() => {
    const fig = document.querySelector('#work figure')
    const overlay = fig.querySelector('svg path.hi') ?? [...fig.querySelectorAll('svg path')].find((el) => getComputedStyle(el).stroke !== 'none' && getComputedStyle(el).stroke !== 'rgb(0, 0, 0)' && getComputedStyle(el).fill !== 'rgba(0, 0, 0, 0)')
    const viewport = fig.querySelector('[data-status]')
    return {
      mode: viewport.getAttribute('data-mode'),
      flatVisible: getComputedStyle(fig.querySelector('img[src*="world-2d"]').parentElement.parentElement).visibility,
      highlightedShapes: [...fig.querySelectorAll('svg path')].filter((el) => getComputedStyle(el).fill !== 'rgba(0, 0, 0, 0)' && getComputedStyle(el).fill !== 'none' && getComputedStyle(el).stroke !== 'none').length,
      activeShapes: fig.querySelectorAll('svg path.hi').length,
    }
  })
  await pickView('Globe')
  await new Promise((r) => setTimeout(r, 500))
  globe.backToGlobe = await p.evaluate(() => document.querySelector('#work figure [data-status]')?.getAttribute('data-mode'))
  await p.evaluate(() => document.querySelector('#work figure canvas').focus())
  await p.keyboard.press('ArrowRight')
  await new Promise((r) => setTimeout(r, 500))
  globe.canvasFocused = await p.evaluate(() => document.activeElement.tagName)
  globe.requests = requests
  await p.close()

  // reduced motion
  const rp = await newPage(1440, 900, { reducedMotion: true })
  await rp.goto(`${ORIGIN}/en`, { waitUntil: 'networkidle0', timeout: 90000 })
  await settle(rp)
  await rp.evaluate(() => document.querySelector('#work figure').scrollIntoView({ block: 'center' }))
  await new Promise((r) => setTimeout(r, 3500))
  globe.reducedMotion = await rp.evaluate(() => ({
    animations: document.getAnimations().filter((a) => a.playState === 'running').length,
    girihDash: getComputedStyle(document.querySelector('#top svg path')).strokeDashoffset,
    globeStatus: document.querySelector('#work figure [data-status]')?.getAttribute('data-status'),
  }))
  await rp.close()

  // no WebGL
  const np = await newPage(1440, 900, { noWebgl: true })
  await np.goto(`${ORIGIN}/en`, { waitUntil: 'networkidle0', timeout: 90000 })
  await settle(np)
  await np.evaluate(() => document.querySelector('#work figure').scrollIntoView({ block: 'center' }))
  await new Promise((r) => setTimeout(r, 2500))
  globe.noWebgl = await np.evaluate(() => {
    const fig = document.querySelector('#work figure')
    const canvas = fig.querySelector('canvas')
    return {
      status: fig.querySelector('[data-status]')?.getAttribute('data-status'),
      mode: fig.querySelector('[data-status]')?.getAttribute('data-mode'),
      fallbackNote: fig.innerText.includes('WebGL'),
      toggles: fig.querySelectorAll('[role="group"] button').length,
      canvasInert: getComputedStyle(canvas).pointerEvents,
    }
  })
  await np.screenshot({ path: path.join(outDir, 'globe-no-webgl.png') })
  await np.close()
}
log('globe', globe)

// ---------------------------------------------------------------------------
// 4b. lab study: Three.js girih relief — lazy load, ready, keyboard, no-WebGL fallback
// ---------------------------------------------------------------------------
const tile = {}
{
  const p = await newPage(1440, 900)
  await p.goto(`${ORIGIN}/en`, { waitUntil: 'networkidle0', timeout: 90000 })
  await settle(p)
  tile.beforeScroll = await p.evaluate(() => document.querySelector('#lab [data-status]')?.getAttribute('data-status'))
  await p.evaluate(() => document.querySelector('#lab [data-status]').scrollIntoView({ block: 'center' }))
  await new Promise((r) => setTimeout(r, 3500))
  tile.afterScroll = await p.evaluate(() => {
    const stage = document.querySelector('#lab [data-status]')
    const canvas = stage.querySelector('canvas')
    return {
      status: stage.getAttribute('data-status'),
      canvasOpacity: getComputedStyle(canvas).opacity,
      canvasSize: [canvas.width, canvas.height],
      label: canvas.getAttribute('aria-label'),
      gl: Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl')),
    }
  })
  await p.evaluate(() => document.querySelector('#lab canvas').focus())
  await p.keyboard.press('ArrowRight')
  await new Promise((r) => setTimeout(r, 400))
  tile.canvasFocused = await p.evaluate(() => document.activeElement.tagName)
  await p.close()

  const np = await newPage(1440, 900, { noWebgl: true })
  await np.goto(`${ORIGIN}/en`, { waitUntil: 'networkidle0', timeout: 90000 })
  await settle(np)
  await np.evaluate(() => document.querySelector('#lab [data-status]').scrollIntoView({ block: 'center' }))
  await new Promise((r) => setTimeout(r, 1500))
  tile.noWebgl = await np.evaluate(() => {
    const stage = document.querySelector('#lab [data-status]')
    const canvas = stage.querySelector('canvas')
    return {
      status: stage.getAttribute('data-status'),
      fallbackNote: stage.parentElement.innerText.includes('WebGL'),
      canvasInert: getComputedStyle(canvas).pointerEvents,
    }
  })
  await np.screenshot({ path: path.join(outDir, 'tile-no-webgl.png') })
  await np.close()
}
log('tile', tile)

// ---------------------------------------------------------------------------
// 4c. fonts: the right faces are used and actually loaded per locale
// ---------------------------------------------------------------------------
const fonts = {}
{
  for (const locale of ['en', 'de', 'fa']) {
    const p = await newPage(1440, 900)
    await p.goto(`${ORIGIN}/${locale}`, { waitUntil: 'networkidle0', timeout: 90000 })
    await p.evaluate(() => document.fonts.ready)
    fonts[locale] = await p.evaluate(() => {
      const loaded = [...document.fonts]
        .filter((face) => face.status === 'loaded')
        .map((face) => `${face.family.replaceAll('"', '')}:${face.weight}`)
      const pick = (sel) => getComputedStyle(document.querySelector(sel)).fontFamily.split(',')[0]
      return {
        body: pick('body'),
        display: pick('h1, h2'),
        accent: pick('h1 + p em, h1 + p span:first-child') || null,
        loaded: [...new Set(loaded)].sort(),
      }
    })
    await p.close()
  }
}
log('fonts', fonts)

// ---------------------------------------------------------------------------
// 5. rendered content parity: every legacy string expected on the page is in the DOM
// ---------------------------------------------------------------------------
const skipKeys = new Set(['meta', 'contact', 'hero', 'selectedWork', 'experience'])
const parity = {}
{
  const flatten = (value, out = []) => {
    if (typeof value === 'string') out.push(value)
    else if (Array.isArray(value)) value.forEach((item) => flatten(item, out))
    else if (value && typeof value === 'object') Object.values(value).forEach((item) => flatten(item, out))
    return out
  }
  for (const locale of ['en', 'de', 'fa']) {
    const dict = JSON.parse(await readFile(path.join(root, `content/dictionary.${locale}.json`), 'utf-8'))
    const projects = JSON.parse(await readFile(path.join(root, 'content/projects.json'), 'utf-8'))
    const experience = JSON.parse(await readFile(path.join(root, 'content/experience.json'), 'utf-8'))

    const expected = [
      ...flatten({
        ...dict.nav,
        hero: dict.hero,
        capabilities: dict.capabilities,
        selectedWork: dict.selectedWork,
        experience: dict.experience,
        lab: dict.lab,
        approach: dict.approach,
        contact: dict.contact,
      }),
      ...flatten(projects.map((p) => ({ copy: p.copy[locale], stack: p.stack }))),
      ...flatten(
        experience.map((e) => ({
          ...e.copy[locale],
          projects: e.copy[locale].projects.map(({ status: _status, ...rest }) => rest),
        })),
      ),
    ]
    // strings the new layout intentionally does not print: retired chrome, plus labels whose
    // data state does not occur (no NDA project in Selected Work; no "Period" column header).
    const retired = [
      dict.hero.fig,
      dict.hero.sheet,
      dict.hero.blueprint,
      dict.contact.colophon,
      dict.experience.labels.plate,
      dict.experience.labels.period,
      dict.selectedWork.labels.nda,
      dict.selectedWork.labels.underNda,
    ]
    const expectedRendered = [...new Set(expected)].filter((text) => text.trim().length > 1 && !retired.includes(text))

    const p = await newPage(1440, 900)
    await p.goto(`${ORIGIN}/${locale}`, { waitUntil: 'networkidle0', timeout: 90000 })
    const html = await p.evaluate(() => document.body.textContent.replace(/\u00a0/g, ' ').replace(/\s+/g, ' '))
    const missing = expectedRendered.filter((text) => {
      const needle = text.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim()
      return !html.includes(needle)
    })
    parity[locale] = { checked: expectedRendered.length, missing: missing.slice(0, 20), missingCount: missing.length }
    await p.close()
  }
}
log('parity', parity)

// ---------------------------------------------------------------------------
// 6. routes: locale redirect, 404, sitemap, robots, manifest, assets
// ---------------------------------------------------------------------------
const routes = {}
{
  const p = await newPage(1280, 800)
  await p.setCacheEnabled(false)
  const visit = async (url) => {
    const res = await p.goto(`${ORIGIN}${url}`, { waitUntil: 'domcontentloaded', timeout: 60000 })
    return { status: res.status(), url: p.url().replace(ORIGIN, '') }
  }
  routes.homeRedirect = await visit('/')
  routes.en = await visit('/en')
  routes.de = await visit('/de')
  routes.fa = await visit('/fa')
  routes.notFound = await visit('/en/does-not-exist')
  routes.notFoundTitle = await p.title()
  const assetChecks = {}
  for (const asset of ['/sitemap.xml', '/robots.txt', '/manifest.webmanifest', '/og/en.png', '/og/de.png', '/og/fa.png', '/models/globe.glb', '/geo/globe-still.svg', '/geo/world-2d.svg', '/icons/icon-512.png', '/icon.svg', '/apple-icon.png', '/images/portrait/portrait-880.avif']) {
    assetChecks[asset] = await p.evaluate(
      (url) =>
        fetch(url)
          .then((res) => res.status)
          .catch(() => 0),
      asset,
    )
  }
  routes.assets = assetChecks
  routes.sitemapSample = await p.evaluate(() =>
    fetch('/sitemap.xml')
      .then((res) => res.text())
      .then((text) => text.slice(0, 320).replace(/\s+/g, ' ')),
  )
  await p.close()
}
log('routes', routes)

await browser.close()

await writeFile(path.join(outDir, 'report.json'), JSON.stringify(results, null, 2))
console.log('\nWROTE', path.join(outDir, 'report.json'))
