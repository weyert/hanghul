import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const source = pathToFileURL(resolve(here, 'tiktok-hangul-random-symbols.html')).href
const outDir = resolve(here, '../public/social/tiktok/hangul-random-symbols')

const frames = [
  ['frame-01-cover', '01-cover-korean-not-random-symbols.png'],
  ['frame-02-symbols', '02-wall-of-shapes.png'],
  ['frame-03-parts', '03-letters-snap-into-blocks.png'],
  ['frame-04-block', '04-gang-syllable-block.png'],
  ['frame-05-fix', '05-learn-the-system-first.png'],
]

await mkdir(outDir, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 2040 }, deviceScaleFactor: 1 })
await page.goto(source)
await page.evaluate(() => document.fonts.ready)

for (const [id, filename] of frames) {
  await page.locator(`#${id}`).screenshot({ path: resolve(outDir, filename) })
}

await browser.close()
console.log(`Exported ${frames.length} TikTok frames to ${outDir}`)
