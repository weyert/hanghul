import { expect, test } from '@playwright/test'

test.describe('Level 1 - New Course Level Page', () => {
  test('loads the new Level 1 page with feature flag', async ({ page }) => {
    // Navigate with feature flag enabled
    await page.goto('/en/level-1?flags=new-course-level-page:on')
    await page.waitForLoadState('networkidle')

    // Check page loads without console errors
    const consoleErrors: string[] = []
    page.on('console', msg => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text())
        console.error(`[CONSOLE ERROR] ${msg.text()}`)
      }
    })

    // Take screenshot
    await page.screenshot({ path: 'level1-new-component.png', fullPage: true })
    console.log('✅ Screenshot saved: level1-new-component.png')

    // Check for basic page content
    const pageTitle = await page.title()
    console.log(`📄 Page title: ${pageTitle}`)
    expect(pageTitle).toContain('Level 1')

    // Wait for any errors to surface
    await page.waitForTimeout(1000)

    // Report any console errors found
    if (consoleErrors.length > 0) {
      console.error(`⚠️  Found ${consoleErrors.length} console errors:`)
      consoleErrors.forEach(err => console.error(`   - ${err}`))
      throw new Error(`Console errors detected: ${consoleErrors.join('; ')}`)
    } else {
      console.log('✅ No console errors detected')
    }
  })

  test('renders with old course level page (flag off)', async ({ page }) => {
    await page.goto('/en/level-1')
    await page.waitForLoadState('networkidle')

    // Check page loads
    const pageTitle = await page.title()
    expect(pageTitle).toContain('Level 1')
    console.log(`✅ Old component loads: ${pageTitle}`)
  })
})
