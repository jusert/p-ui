import { chromium } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
const baseURL = process.env.SUMMIT_CAPTURE_URL || 'http://127.0.0.1:5175'
const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL || 'chrome',
})
await mkdir(new URL('../docs/screenshots/', import.meta.url), { recursive: true })
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1100 },
    deviceScaleFactor: 1,
  })
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  for (const route of ['overview', 'toolbox', 'robotics', 'brand']) {
    await page.goto(`${baseURL}/#${route}`)
    if (await page.locator('vite-error-overlay').count())
      throw new Error('Vite compilation overlay is visible')
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: `docs/screenshots/${route}-desktop.png`, fullPage: true })
  }
  await page.setViewportSize({ width: 375, height: 812 })
  for (const route of ['overview', 'robotics']) {
    await page.goto(`${baseURL}/#${route}`)
    if (await page.locator('vite-error-overlay').count())
      throw new Error('Vite compilation overlay is visible')
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: `docs/screenshots/${route}-mobile.png`, fullPage: true })
  }
  console.log(JSON.stringify({ baseURL, errors, screenshots: 6 }))
} finally {
  await browser.close()
}
