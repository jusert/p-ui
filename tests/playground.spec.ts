import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { readdir, readFile } from 'node:fs/promises'

test('overview, hash routes, history and quickstart', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await expect(page.getByRole('heading', { name: /Keep exploring/ })).toBeVisible()
  await page.getByRole('button', { name: '探索组件' }).click()
  await expect(page).toHaveURL(/#components$/)
  await page.goBack()
  await expect(page.getByRole('heading', { name: /Keep exploring/ })).toBeVisible()
  await page.getByRole('button', { name: '接入主题' }).click()
  await expect(page.getByRole('dialog', { name: '接入 Summit' })).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).not.toBeVisible()
  await expect(page.getByRole('button', { name: '接入主题' })).toBeFocused()
  expect(errors).toEqual([])
})

test('tabs keyboard navigation and dialog validation/focus', async ({ page }) => {
  await page.goto('/#components')
  const tab = page.getByRole('tab', { name: '基础控件' })
  await tab.focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('tab', { name: '反馈与导航' })).toHaveAttribute(
    'aria-selected',
    'true',
  )
  await page.getByRole('button', { name: '创建工作空间' }).click()
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  await dialog.getByLabel('工作空间名称').fill('')
  await dialog.getByRole('button', { name: '创建工作空间' }).click()
  await expect(dialog.getByText('请输入工作空间名称')).toBeVisible()
  await dialog.getByLabel('工作空间名称').fill('我的 Summit')
  // The browser modal must retain tab focus.
  for (let i = 0; i < 7; i++) await page.keyboard.press('Tab')
  expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true)
  await dialog.getByRole('button', { name: '创建工作空间' }).click()
  await expect(dialog).not.toBeVisible()
  await expect(page.getByRole('button', { name: '创建工作空间' })).toBeFocused()
  await expect(page.getByRole('status').filter({ hasText: '已保存示例' })).toBeVisible()
  await page.getByRole('tab', { name: '反馈与导航' }).focus()
  await page.keyboard.press('End')
  await expect(page.getByRole('tab', { name: '特色组件' })).toHaveAttribute('aria-selected', 'true')
  await page.keyboard.press('Home')
  await expect(page.getByRole('tab', { name: '基础控件' })).toHaveAttribute('aria-selected', 'true')
})

test('input validation, select and slider keyboard', async ({ page }) => {
  await page.goto('/#components')
  const input = page.getByLabel('项目标识')
  await expect(input).toHaveAttribute('aria-invalid', 'true')
  await input.fill('summit-lab')
  await expect(input).not.toHaveAttribute('aria-invalid', 'true')
  await page.getByLabel('控制模式').selectOption('velocity')
  await expect(page.getByLabel('控制模式')).toHaveValue('velocity')
  const slider = page.getByRole('slider', { name: '执行进度' })
  await slider.focus()
  await page.keyboard.press('ArrowRight')
  await expect(slider).toHaveValue('61')
  await page.getByRole('button', { name: '运行示例' }).click()
  await expect(page.getByRole('button', { name: '处理中' })).toBeDisabled()
  await expect(page.getByRole('button', { name: '运行示例' })).toBeEnabled()
})

test('toolbox filtering, favorites, empty state and adding URL', async ({ page }) => {
  await page.goto('/#toolbox')
  await page.getByLabel('搜索资源').fill('hugging')
  await expect(page.locator('.resource-card')).toHaveCount(1)
  await page.getByRole('button', { name: '取消收藏 Hugging Face' }).click()
  await page.getByRole('tab', { name: /我的收藏/ }).click()
  await expect(page.getByRole('heading', { name: '还没有匹配的资源' })).toBeVisible()
  await page.getByRole('button', { name: '清空筛选' }).click()
  await expect(page.locator('.resource-card')).toHaveCount(6)
  await page.getByLabel('资源分类').selectOption('research')
  await expect(page.locator('.resource-card')).toHaveCount(1)
  await page.getByRole('button', { name: '添加网址', exact: true }).click()
  const dialog = page.getByRole('dialog')
  await dialog.getByLabel('名称', { exact: true }).fill('Summit Docs')
  await dialog.getByLabel('网址', { exact: true }).fill('ftp://example.com')
  await dialog.getByRole('button', { name: '添加网址', exact: true }).click()
  await expect(dialog.getByRole('alert')).toContainText('HTTP / HTTPS')
  await dialog.getByLabel('网址', { exact: true }).fill('https://example.com/')
  await dialog.getByRole('button', { name: '添加网址', exact: true }).click()
  await expect(dialog).not.toBeVisible()
  await expect(page.getByRole('link', { name: 'Summit Docs' })).toHaveAttribute(
    'href',
    'https://example.com/',
  )
  await page.getByRole('button', { name: 'miniDive' }).click()
  await expect(page.getByRole('dialog', { name: 'miniDive' })).toBeVisible()
})

test('robotics uses real 2R coordinates, resets and stops playback', async ({ page }) => {
  await page.goto('/#robotics')
  const slider = page.getByRole('slider', { name: 'J1 / 肩关节' })
  await slider.fill('0')
  await page.getByRole('slider', { name: 'J2 / 肘关节' }).fill('0')
  await expect(page.getByTestId('left-x')).toHaveText(/^0\.3000\s*m$/)
  await expect(page.getByText('接近奇异位形')).toBeVisible()
  await page.getByRole('button', { name: '重置双臂姿态' }).click()
  await expect(slider).toHaveValue('50')
  await page.getByRole('button', { name: '播放演示' }).click()
  await expect(slider).toBeDisabled()
  await page.waitForTimeout(250)
  await page.getByRole('button', { name: '暂停演示' }).click()
  await expect(slider).toBeEnabled()
  const stopped = await slider.inputValue()
  const clock = page.locator('.playback-bar > span')
  const stoppedTime = parseFloat((await clock.textContent())!)
  await page.waitForTimeout(200)
  await expect(slider).toHaveValue(stopped)
  await page.getByRole('button', { name: '单步演示' }).click()
  await expect(clock).toHaveText(`${(stoppedTime + 0.05).toFixed(2)} s`)
})

test('layout preview responds to its container', async ({ page }) => {
  await page.goto('/#layouts')
  await page.getByRole('button', { name: '手机预览' }).click()
  const cards = page.locator('.preview-cards')
  expect(
    await cards.evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length),
  ).toBe(1)
  await page.getByRole('tab', { name: 'WorkbenchLayout' }).click()
  expect(
    await page
      .locator('.layout-preview-inner .workbench-grid')
      .evaluate((el) => getComputedStyle(el).gridTemplateColumns.split(' ').length),
  ).toBe(1)
})

for (const route of [
  'overview',
  'brand',
  'colors',
  'typography',
  'components',
  'layouts',
  'toolbox',
  'robotics',
  'docs',
]) {
  test(`accessible page /${route}`, async ({ page }) => {
    await page.goto(`/#${route}`)
    await page.evaluate(() => document.fonts.ready)
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze()
    expect(
      result.violations.map((v) => ({ id: v.id, nodes: v.nodes.map((n) => n.target) })),
    ).toEqual([])
    await expect(page.locator('main')).toBeVisible()
  })
}

test('mobile navigation focus, Escape and no horizontal page overflow', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  for (const route of [
    'overview',
    'colors',
    'typography',
    'components',
    'layouts',
    'toolbox',
    'robotics',
    'docs',
    'brand',
  ]) {
    await page.goto(`/#${route}`)
    await expect(page.locator('main')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true)
  }
  await page.getByRole('button', { name: '打开导航' }).click()
  await expect(page.getByRole('button', { name: '关闭导航' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('button', { name: '打开导航' })).toBeFocused()
  await page.getByRole('button', { name: '打开导航' }).click()
  await page.getByRole('link', { name: 'Robotics Lab' }).click()
  await expect(page).toHaveURL(/#robotics$/)
  await expect(page.getByRole('button', { name: '打开导航' })).toBeVisible()
  const result = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze()
  expect(result.violations.map((v) => v.id)).toEqual([])
})

test('published assets contain licensed font and original SVG, no wallpaper or private font', async ({
  page,
  request,
}) => {
  await page.goto('/')
  expect((await request.get('/brand/summit-logo.svg')).headers()['content-type']).toContain(
    'image/svg+xml',
  )
  expect((await request.get('/licenses/JetBrainsMono-OFL.txt')).status()).toBe(200)
  const requests: string[] = []
  page.on('request', (req) => requests.push(req.url()))
  await page.goto('/#typography')
  await page.evaluate(() => document.fonts.ready)
  expect(requests.some((url) => /dingtalk\.ttf|\.jpg/i.test(url))).toBe(false)
  await expect(page.getByText('本机已安装字体 / 系统回退')).toBeVisible()
  const files = await readdir('dist', { recursive: true })
  expect(files.some((file) => /dingtalk|jinbuti|\.jpe?g$/i.test(file))).toBe(false)
  const cssFiles = files.filter((file) => file.endsWith('.css'))
  for (const cssFile of cssFiles)
    expect(await readFile(`dist/${cssFile}`, 'utf8')).not.toContain('/__local-fonts/')
})
