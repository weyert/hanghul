import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const source = pathToFileURL(resolve(here, 'personal-korean-teaser.html')).href
const outDir = resolve(here, '../public/social/personal-korean-teaser')

const assets = [
  ['feed-teaser', 'feed-teaser-korean-youcanlearnit.png'],
  ['reel-01', 'reel-01-i-built-a-tiny-hangul-site.png'],
  ['reel-02', 'reel-02-hangul-is-built-in-blocks.png'],
  ['reel-03', 'reel-03-free-hangul-tools.png'],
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
console.log(`Exported ${assets.length} personal teaser assets to ${outDir}`)
