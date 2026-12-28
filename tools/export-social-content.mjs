import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const source = pathToFileURL(resolve(here, 'social-content.html')).href
const outRoot = resolve(here, '../public/social/instagram')

const assets = [
  ['feed-01', 'feed/hangul-start-reading-korean.png', 1080, 1350],
  ['feed-02', 'feed/hangul-built-not-memorized.png', 1080, 1350],
  ['feed-03', 'feed/hangul-stop-romanization.png', 1080, 1350],
  ['feed-04', 'feed/hangul-beginner-roadmap.png', 1080, 1350],
  ['feed-05', 'feed/hangul-quick-quiz.png', 1080, 1350],
  ['feed-06', 'feed/hangul-pronunciation-drills.png', 1080, 1350],
  ['reel-01', 'reels/hangul-signs-stop-looking-impossible-cover.png', 1080, 1920],
  ['reel-02', 'reels/hangul-syllable-block-lesson-cover.png', 1080, 1920],
  ['reel-03', 'reels/hangul-beginner-mistakes-cover.png', 1080, 1920],
]

await mkdir(resolve(outRoot, 'feed'), { recursive: true })
await mkdir(resolve(outRoot, 'reels'), { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 2100 }, deviceScaleFactor: 1 })
await page.goto(source)
await page.evaluate(() => document.fonts.ready)

for (const [id, filename, width, height] of assets) {
  await page.setViewportSize({ width: width + 120, height: height + 120 })
  await page.locator(`#${id}`).screenshot({ path: resolve(outRoot, filename) })
}

await browser.close()

console.log(`Exported ${assets.length} social assets to ${outRoot}`)
