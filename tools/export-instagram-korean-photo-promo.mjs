import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const source = pathToFileURL(resolve(here, 'instagram-korean-photo-promo.html')).href
const outDir = resolve(here, '../public/social/instagram/korean-photo-promo')

const assets = [
  ['feed', 'feed-korean-first-letters.png'],
  ['reel-cover', 'reel-cover-korean-stops-looking-impossible.png'],
  ['reel-tools', 'reel-tools-letters-blocks-sounds-quizzes.png'],
]

await mkdir(outDir, { recursive: true })

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 2040 }, deviceScaleFactor: 1 })
await page.goto(source)
await page.evaluate(() => document.fonts.ready)

for (const [id, filename] of assets) {
  await page.locator(`#${id}`).screenshot({ path: resolve(outDir, filename) })
}

await browser.close()
console.log(`Exported ${assets.length} Korean photo promo assets to ${outDir}`)
