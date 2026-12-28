import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const source = pathToFileURL(resolve(here, 'social-v2.html')).href
const outRoot = resolve(here, '../public/social/instagram/v2')

const assets = [
  ['feed-pattern', 'feed/korean-not-random-symbols.png', 1080, 1350],
  ['feed-blocks', 'feed/hangul-square-is-the-clue.png', 1080, 1350],
  ['feed-romanization', 'feed/romanization-training-wheels.png', 1080, 1350],
  ['feed-quiz', 'feed/which-one-says-gang.png', 1080, 1350],
  ['feed-mistakes', 'feed/why-hangul-feels-hard.png', 1080, 1350],
  ['feed-words', 'feed/most-apps-teach-words-too-early.png', 1080, 1350],
  ['reel-pattern', 'reels/korean-signs-stop-looking-impossible.png', 1080, 1920],
  ['reel-romanization', 'reels/stop-reading-korean-through-english.png', 1080, 1920],
  ['reel-block', 'reels/block-tells-you-how-to-read-it.png', 1080, 1920],
  ['reel-mistakes', 'reels/beginner-hangul-mistakes.png', 1080, 1920],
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
console.log(`Exported ${assets.length} v2 social assets to ${outRoot}`)
