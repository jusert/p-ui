import { chromium, expect } from '@playwright/test'
import { mkdir } from 'node:fs/promises'
import assert from 'node:assert/strict'
const baseURL = process.env.TOOLBOX_PREVIEW_URL || 'http://127.0.0.1:8788'
const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL || 'chrome',
})
await mkdir('docs/screenshots/integration', { recursive: true })
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 1080 } })
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto(baseURL)
  await expect(page.getByRole('heading', { name: '工作台', exact: true })).toBeVisible()
  const version = await (await page.request.get(`${baseURL}/summit/version.json`)).json()
  assert.equal(version.version, '0.2.0')
  assert.equal(
    await page.evaluate(() => getComputedStyle(document.body).backgroundColor),
    'rgb(7, 24, 15)',
  )
  await page.locator('#search').fill('ChatGPT')
  await expect(page.locator('.card')).toHaveCount(1)
  await page.getByRole('button', { name: '收藏ChatGPT', exact: true }).click()
  await page.reload()
  assert.ok(
    await page.evaluate(() =>
      JSON.parse(localStorage.getItem('ps-lab:v2')).favorites.includes('chatgpt'),
    ),
  )
  await page.locator('#add-open').click()
  const dialog = page.locator('#link-dialog')
  await dialog.getByLabel('名称', { exact: true }).fill('Summit integration docs')
  await dialog.getByLabel('网址', { exact: true }).fill('ftp://example.com')
  await dialog.getByRole('button', { name: '保存网址' }).click()
  await expect(page.locator('#link-error')).not.toBeEmpty()
  await dialog.getByLabel('网址', { exact: true }).fill('https://example.com/summit')
  await dialog.getByRole('button', { name: '保存网址' }).click()
  await expect(dialog).not.toBeVisible()
  await page.locator('#search').fill('Summit integration docs')
  await expect(page.locator('.card')).toHaveCount(1)
  await page.locator('#backup-open').click()
  const downloaded = page.waitForEvent('download')
  await page.locator('#export-data').click()
  const stream = await (await downloaded).createReadStream()
  const chunks = []
  for await (const chunk of stream) chunks.push(chunk)
  const backup = JSON.parse(Buffer.concat(chunks).toString('utf8'))
  assert.equal(backup.customLinks[0].url, 'https://example.com/summit')
  await page.locator('#import-data').setInputFiles({
    name: 'invalid.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{bad'),
  })
  await expect(page.locator('#backup-message')).toContainText('导入失败')
  await page.locator('#import-data').setInputFiles({
    name: 'backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(backup)),
  })
  await expect(page.locator('#backup-message')).toContainText('导入成功')
  await page.keyboard.press('Escape')
  // Capture a clean view after testing in this isolated browser context.
  await page.evaluate(() => localStorage.removeItem('ps-lab:v2'))
  await page.reload()
  await expect(page.getByRole('heading', { name: '工作台', exact: true })).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({
    path: 'docs/screenshots/integration/toolbox-desktop-dark.png',
    fullPage: true,
  })
  await page.locator('#theme-toggle').click()
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light')
  assert.equal(
    await page.evaluate(() => getComputedStyle(document.body).backgroundColor),
    'rgb(241, 250, 244)',
  )
  await page.screenshot({
    path: 'docs/screenshots/integration/toolbox-desktop-light.png',
    fullPage: true,
  })
  await page.locator('#theme-toggle').click()
  await page.setViewportSize({ width: 390, height: 844 })
  await page.locator('.nav-link[data-view="projects"]').click()
  await expect(page.locator('.card')).toHaveCount(3)
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
  await page.screenshot({ path: 'docs/screenshots/integration/toolbox-mobile.png', fullPage: true })
  await page.keyboard.press('/')
  await expect(page.locator('#search')).toBeFocused()
  assert.deepEqual(errors, [])
  console.log(
    'Toolbox browser integration passed: installed theme, search, persistent favorites, URL validation, backup round-trip, light/dark, projects and mobile',
  )
} finally {
  await browser.close()
}
