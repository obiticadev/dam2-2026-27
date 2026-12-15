import assert from 'node:assert/strict'
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises'
import { chromium } from 'playwright-chromium'

const base = process.env.SLIDEV_URL || 'http://127.0.0.1:4175'
await mkdir('.qa', { recursive: true })
const browser = await chromium.launch({
  ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : process.platform === 'win32' ? { channel: 'msedge' } : {}),
  headless: true,
})
const errors = [], warnings = new Set(), remote = new Set(), responses = []
const page = await browser.newPage({ reducedMotion: 'reduce' })
page.on('pageerror', error => errors.push(error.message))
page.on('console', message => {
  if (message.type() !== 'error') return
  if (message.text().includes('Failed to patch FloatingVue')) warnings.add(message.text())
  else errors.push(message.text())
})
page.on('request', request => {
  if (/^https?:/.test(request.url()) && new URL(request.url()).origin !== new URL(base).origin) remote.add(request.url())
})
page.on('response', response => {
  if (response.status() >= 400) responses.push(`${response.status()} ${response.url()}`)
})
const report = { screens: [], errors, warnings: [], remote: [], responses, navigation: [], privacy: false, motion: false }

async function go(n) {
  await page.goto(`${base}/#/${n}`)
  const slide = page.locator(`.slidev-page-${n} .slidev-layout`)
  await slide.waitFor({ state: 'visible' })
  await page.evaluate(() => document.fonts.ready)
  return slide
}

async function inspect(slide) {
  return slide.evaluate(root => {
    const bounds = root.getBoundingClientRect(), scale = bounds.width / 1100
    const findings = [], rectangles = []
    const selector = 'h1,h2,p,.takeaway,.identity-route span,.identity-route strong,.event-index,.memorial-day,.memorial-month,.compare-kind,.methods article > span,.symbol-meaning > span,.symbol-meaning > strong,.closing-comparison article > span,.bridge-line > *,.sources-grid a > span,.sources-grid a > strong,.source-link'
    const elements = [...root.querySelectorAll(selector)].filter(el => !el.closest('[aria-hidden="true"]'))
    function rgb(value) { return (value.match(/[\d.]+/g) || []).slice(0, 3).map(Number) }
    function luminance(color) {
      return color.map(n => { n /= 255; return n <= .04045 ? n / 12.92 : ((n + .055) / 1.055) ** 2.4 }).reduce((sum, n, i) => sum + n * [.2126, .7152, .0722][i], 0)
    }
    for (const el of elements) {
      if (elements.some(other => other !== el && other.contains(el))) continue
      const text = el.textContent.trim().slice(0, 100), r = el.getBoundingClientRect()
      if (r.left < bounds.left + 30 * scale || r.right > bounds.right - 30 * scale || r.top < bounds.top + 20 * scale || r.bottom > bounds.top + 550 * scale)
        findings.push({ kind: 'outside-safe-area', text })
      if (el.scrollWidth > el.clientWidth + 2) findings.push({ kind: 'text-overflow', text })
      const range = document.createRange(); range.selectNodeContents(el)
      const rects = [...range.getClientRects()].filter(r => r.width > 2 && r.height > 2)
      rectangles.push({ el, text, rects })
      const style = getComputedStyle(el)
      let effectiveOpacity = 1, parent = el
      while (parent && root.contains(parent)) { effectiveOpacity *= +getComputedStyle(parent).opacity; parent = parent.parentElement }
      if (effectiveOpacity < .95) findings.push({ kind: 'faded-text', text, effectiveOpacity })
      if (root.classList.contains('cover') && el.tagName === 'H1' && parseFloat(style.fontSize) < 90)
        findings.push({ kind: 'theme-overrides-display', text })
      let background = getComputedStyle(root).backgroundColor, ancestor = el
      while (ancestor && ancestor !== root) {
        const bg = getComputedStyle(ancestor).backgroundColor
        if (bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent') { background = bg; break }
        ancestor = ancestor.parentElement
      }
      const a = luminance(rgb(style.color)), b = luminance(rgb(background))
      const contrast = (Math.max(a, b) + .05) / (Math.min(a, b) + .05)
      const threshold = parseFloat(style.fontSize) >= 24 || (parseFloat(style.fontSize) >= 18.66 && +style.fontWeight >= 700) ? 3 : 4.5
      if (contrast + .02 < threshold) findings.push({ kind: 'contrast', text, contrast, threshold })
    }
    for (let i = 0; i < rectangles.length; i++) for (let j = i + 1; j < rectangles.length; j++) {
      const a = rectangles[i], b = rectangles[j]
      if (a.el.contains(b.el) || b.el.contains(a.el)) continue
      if (a.rects.some(x => b.rects.some(y => Math.min(x.right, y.right) - Math.max(x.left, y.left) > 3 * scale && Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top) > 3 * scale)))
        findings.push({ kind: 'text-overlap', text: a.text, with: b.text })
    }
    const footer = root.parentElement.querySelector('.deck-footer')
    return {
      title: root.querySelector('h1')?.textContent,
      findings,
      footer: footer?.textContent.trim(),
      fonts: document.fonts.check('24px "Manrope Variable"') && document.fonts.check('76px "Bebas Neue"'),
      reduced: [...root.querySelectorAll('*')].every(el => getComputedStyle(el).animationName === 'none'),
    }
  })
}

try {
  for (const [label, width, height] of [['desktop', 1600, 900], ['laptop', 1280, 720], ['mobile', 844, 390]]) {
    await page.setViewportSize({ width, height })
    for (let n = 1; n <= 10; n++) {
      const slide = await go(n), result = await inspect(slide)
      assert(result.title, `Slide ${n} lacks a title`)
      assert(result.fonts, `Slide ${n} local fonts missing`)
      assert(result.reduced, `Slide ${n} ignores reduced motion`)
      assert.match(result.footer, n <= 3 ? /RUBÉN/ : n <= 6 ? /DANI/ : n <= 9 ? /OLIVER/ : /SOURCES/)
      await page.mouse.move(width - 1, 0)
      await page.screenshot({ path: `.qa/${label}-${String(n).padStart(2, '0')}.png` })
      report.screens.push({ viewport: label, slide: n, ...result })
    }
  }
  for (const from of [3, 6]) {
    await go(from)
    await page.keyboard.press('ArrowRight')
    await page.waitForURL(`**/#/${from + 1}`)
    await page.keyboard.press('ArrowLeft')
    await page.waitForURL(`**/#/${from}`)
    report.navigation.push(`${from} → ${from + 1} → ${from}`)
  }
  await go(9)
  await page.getByRole('link', { name: /Explore our sources/ }).click()
  await page.waitForURL('**/#/10')
  await page.getByRole('link', { name: 'Back to our conclusion' }).click()
  await page.waitForURL('**/#/9')
  report.navigation.push('9 → 10 → 9')
  await page.keyboard.press('Tab')
  await page.getByRole('link', { name: /Explore our sources/ }).focus()
  assert.notEqual(await page.getByRole('link', { name: /Explore our sources/ }).evaluate(el => getComputedStyle(el).outlineStyle), 'none')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  for (const n of [1, 2, 4, 5, 7]) {
    const slide = await go(n)
    const animations = await slide.evaluate(root => [...root.querySelectorAll('*')].flatMap(el => el.getAnimations()).map(animation => ({ iterations: animation.effect.getTiming().iterations, duration: animation.effect.getComputedTiming().endTime })))
    assert(animations.length > 0, `Slide ${n}: authored animations missing`)
    assert(animations.every(a => a.iterations !== Infinity && a.duration <= 2200), 'Animations must finish, not loop')
    await slide.evaluate(root => Promise.all([...root.querySelectorAll('*')].flatMap(el => el.getAnimations()).map(a => a.finished.catch(() => {}))))
    await page.screenshot({ path: `.qa/motion-${n}.png` })
  }
  report.motion = true
  const files = await readdir('dist', { recursive: true })
  assert(!files.some(file => /(?:guiones|FUENTES|PRODUCT|DESIGN|README|VERIFICACION)|\.(?:md|docx|pdf)$/i.test(file)), 'Preparation files leaked')
  const texts = await Promise.all(files.filter(file => /\.(js|html|json|txt|css)$/i.test(file)).map(file => readFile(`dist/${file}`, 'utf8')))
  const bundle = texts.join('\n')
  for (const name of ['RUBEN', 'DANI', 'OLIVER']) {
    const script = await readFile(`guiones/${name}.md`, 'utf8')
    for (const match of script.matchAll(/<!-- speech -->\s*([\s\S]*?)\s*<!-- \/speech -->/g)) {
      const sentences = match[1].split(/(?<=[.!?])\s+/).filter(s => s.length > 55)
      assert(sentences.some(sentence => !bundle.includes(sentence)), `Private speech block from ${name} is present in build`)
    }
  }
  for (const phrase of ['What surprised me most is that he became', "I don't think a good cause automatically", 'What surprises me most is how a shared identity'])
    assert(!bundle.includes(phrase), `Private opinion leaked: ${phrase}`)
  report.privacy = true
  assert.deepEqual(errors, [], 'Browser errors')
  assert.deepEqual([...remote], [], 'Runtime must not fetch remote resources')
  assert.deepEqual(responses, [], 'Failed HTTP responses')
  const findings = report.screens.flatMap(screen => screen.findings.map(f => ({ viewport: screen.viewport, slide: screen.slide, ...f })))
  assert.deepEqual(findings, [], 'Visual geometry / contrast findings; see .qa/report.json')
  console.log('PASS: 30 screens; keyboard, sources, focus, finite/reduced motion, local assets and private scripts.')
} finally {
  report.warnings = [...warnings]; report.remote = [...remote]
  await writeFile('.qa/report.json', JSON.stringify(report, null, 2))
  await browser.close()
}
