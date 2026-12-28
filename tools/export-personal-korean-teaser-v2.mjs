import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const source = pathToFileURL(resolve(here, 'personal-korean-teaser-v2.html')).href
const outDir = resolve(here, '../public/social/personal-korean-teaser-v2')

const assets = [
  ['feed', 'feed-personal-launch.png'],
  ['cover', 'reel-01-cover-i-made-this.png'],
  ['reveal', 'reel-02-not-a-course.png'],
  ['lesson', 'reel-03-hangul-blocks.png'],
  ['tools', 'reel-04-cards-blocks-sounds-quizzes.png'],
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
console.log(`Exported ${assets.length} personal teaser v2 assets to ${outDir}`)
