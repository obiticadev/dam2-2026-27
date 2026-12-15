import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright-chromium'

const base = process.env.SLIDEV_URL || 'http://localhost:3032'
const browser = await chromium.launch({ channel: 'msedge', headless: true })
const page = await browser.newPage()
const failures = []
await mkdir('.qa/scenes', { recursive: true })
try {
  for (const [width, height] of [[1600, 900], [1280, 720], [844, 390]]) {
    await page.setViewportSize({ width, height })
    for (const reducedMotion of ['no-preference', 'reduce']) {
      await page.emulateMedia({ reducedMotion })
      for (const [n, selector] of [[2, '.cellar-art'], [5, '.surveillance-art'], [7, '.network-art']]) {
        await page.goto(`${base}/#/${n}`)
        const slide = page.locator(`.slidev-page-${n} .slidev-layout`)
        await slide.waitFor({ state: 'visible' })
        await page.evaluate(() => document.fonts.ready)
        const result = await slide.evaluate(async (root, selector) => {
          const scene = root.querySelector(selector)
          if (!scene) return { error: `Missing scene ${selector}` }
          const animations = [...root.querySelectorAll('*')].flatMap(el => el.getAnimations())
          const timing = animations.map(a => ({ iterations: a.effect.getTiming().iterations, end: a.effect.getComputedTiming().endTime }))
          await Promise.all(animations.map(a => a.finished.catch(() => {})))
          const r = scene.getBoundingClientRect(), bounds = root.getBoundingClientRect()
          const overlap = [...root.querySelectorAll('h1,h2,p,.takeaway')].filter(el => {
            const range = document.createRange()
            range.selectNodeContents(el)
            return [...range.getClientRects()].some(t =>
              Math.min(t.right, r.right) - Math.max(t.left, r.left) > 2 &&
              Math.min(t.bottom, r.bottom) - Math.max(t.top, r.top) > 2)
          }).map(el => el.textContent.trim())
          return {
            timing, overlap,
            inside: r.left >= bounds.left && r.right <= bounds.right + 1 && r.top >= bounds.top && r.bottom <= bounds.bottom,
            participants: scene.querySelectorAll('.network-participant').length,
            links: [...scene.querySelectorAll('.network-links path')].map(path => ({
              normalized: path.getAttribute('pathLength'),
              dash: getComputedStyle(path).strokeDasharray,
              offset: getComputedStyle(path).strokeDashoffset,
            })),
          }
        }, selector)
        try {
          assert(!result.error, result.error)
          assert(result.inside, `Slide ${n}: scene outside canvas`)
          assert.deepEqual(result.overlap, [], `Slide ${n}: scene covers text`)
          assert(result.timing.every(t => t.iterations === 1 && t.end <= 2200), `Slide ${n}: looping/slow animation`)
          if (reducedMotion === 'reduce') assert.equal(result.timing.length, 0)
          else assert(result.timing.length > 0, `Slide ${n}: missing motion`)
          if (n === 7) {
            assert(result.participants >= 5, 'Anonymous needs distributed participants')
            assert(result.links.length >= 5, 'Anonymous needs visible connections')
            for (const link of result.links) {
              assert.equal(link.normalized, '1', 'Normalize individual paths')
              assert.equal(link.dash, 'none', 'Connections must finish unbroken')
              assert.equal(parseFloat(link.offset), 0)
            }
          }
          await page.screenshot({ path: `.qa/scenes/${width}-${n}-${reducedMotion}.png` })
        } catch (error) {
          failures.push(`${width} ${reducedMotion} slide ${n}: ${error.message}`)
        }
      }
    }
  }
  // A quick return must not leave the illustration or its supporting text hidden.
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  for (const n of [2, 5, 7]) {
    await page.goto(`${base}/#/${n}`)
    await page.keyboard.press('ArrowRight')
    await page.keyboard.press('ArrowLeft')
    await page.waitForURL(`**/#/${n}`)
    await page.locator(`.slidev-page-${n} .slidev-layout h1`).waitFor({ state: 'visible' })
  }
  assert.deepEqual(failures, [], 'Scene regression failures')
  console.log('PASS: 18 scene views; no text collisions, finite/reduced motion and complete distributed connections.')
} finally {
  await browser.close()
}
