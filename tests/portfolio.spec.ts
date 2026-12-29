import { test, expect, type Page, type TestInfo } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const checkLayout = async (page: Page, testInfo: TestInfo, widths: number[]) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', response => { if (!response.ok()) errors.push(response.url()) })
  await page.goto('./')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.evaluate(() => document.fonts.ready)

  // Resize the same page for cheap overflow checks. Scan one representative layout per device.
  for (const width of widths) {
    await page.setViewportSize({ width, height: 960 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  }
  await page.getByRole('article').last().scrollIntoViewIfNeeded()
  await page.evaluate(async () => {
    await Promise.all([...document.images].map(image => image.decode()))
    window.scrollTo(0, 0)
  })
  await page.screenshot({ path: testInfo.outputPath('portfolio.png'), fullPage: true })
  expect(errors).toEqual([])
  const scan = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  expect(scan.violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([])
}

test('desktop layout and keyboard focus through the project dialog', async ({ page }, testInfo) => {
  await checkLayout(page, testInfo, [768, 1024, 1440])
  await page.getByRole('radio', { name: 'All' }).focus()
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Tab')
  const project = page.getByRole('button', { name: 'DenMap' })
  await expect(project).toBeFocused()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  const scan = await new AxeBuilder({ page }).include('[role="dialog"]').withTags(['wcag2a', 'wcag2aa']).analyze()
  expect(scan.violations.map(v => v.id)).toEqual([])
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(project).toBeFocused()
})

test('mobile layout, collapsible navigation and anchor scrolling', async ({ page }, testInfo) => {
  await checkLayout(page, testInfo, [320, 360, 390])
  await page.getByRole('button', { name: 'Navigation menu' }).click()
  await page.getByRole('link', { name: 'Publications' }).click()
  await expect(page).toHaveURL(/#publications$/)
  await expect(page.getByRole('navigation')).toBeHidden()
  await expect(page.getByRole('heading', { name: 'Selected publications' })).toBeInViewport()
  await page.getByRole('link', { name: 'Get in touch' }).click()
  await expect(page.locator('a[href^="mailto:"]')).toBeInViewport()
  await page.getByRole('link', { name: 'Back to top' }).click()
  await expect(page.getByRole('heading', { level: 1 })).toBeInViewport()
})

test('the public CV downloads from the Pages subdirectory', async ({ page }) => {
  await page.goto('./')
  const pending = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Download CV' }).click()
  const download = await pending
  expect(new URL(download.url()).pathname).toBe('/gh-pages/Karl_Tassenberg_CV.pdf')
  expect(download.suggestedFilename()).toBe('Karl_Tassenberg_CV.pdf')
  expect(await download.failure()).toBeNull()
  const response = await page.request.get(download.url())
  expect(response.headers()['content-type']).toContain('application/pdf')
})
