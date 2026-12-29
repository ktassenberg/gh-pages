import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

for (const width of [320, 360, 768, 1024, 1440]) {
  test('layout and accessibility at ' + width + 'px', async ({ page }, testInfo) => {
    await page.setViewportSize({width, height: 960})
    const errors: string[] = []
    page.on('pageerror', e => errors.push(e.message))
    page.on('response', response => { if (!response.ok()) errors.push(response.url()) })
    await page.goto('./')
    await expect(page.getByRole('heading', {level: 1})).toContainText('Karl Tassenberg')
    await expect(page.getByRole('article')).toHaveCount(6)
    await page.getByRole('article').last().scrollIntoViewIfNeeded()
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all([...document.images].map(img => img.decode()))
      window.scrollTo(0, 0)
    })
    await page.screenshot({path: testInfo.outputPath('portfolio.png'), fullPage: true})
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    expect(errors).toEqual([])
    const scan = await new AxeBuilder({page}).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(scan.violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([])
  })
}

test('filter and read projects using the keyboard', async ({page}) => {
  await page.goto('./#work')
  await page.getByRole('radio', {name: 'All'}).focus()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('article')).toHaveCount(3)
  await expect(page.getByRole('button', {name: 'Alchemite'})).toBeVisible()
  await page.keyboard.press('ArrowRight')
  await expect(page.getByRole('article')).toHaveCount(3)
  await expect(page.getByRole('button', {name: 'Alchemite'})).toHaveCount(0)
  const project = page.getByRole('button', {name: 'DenMap'})
  await page.keyboard.press('Tab')
  await expect(project).toBeFocused()
  await page.keyboard.press('Enter')
  const dialog = page.getByRole('dialog')
  await expect(dialog).toBeVisible()
  const scan = await new AxeBuilder({page}).include('[role="dialog"]').withTags(['wcag2a', 'wcag2aa']).analyze()
  expect(scan.violations.map(v => v.id)).toEqual([])
  await expect(dialog.getByRole('link')).toHaveAttribute('href', 'https://doi.org/10.1016/j.matchar.2020.110763')
  await page.keyboard.press('Escape')
  await expect(dialog).toBeHidden()
  await expect(project).toBeFocused()
})

test('mobile menu, navigation and contact', async ({page}) => {
  await page.setViewportSize({width: 390, height: 820})
  await page.goto('./')
  const menu = page.getByRole('button', {name: 'Navigation menu'})
  await menu.click()
  await page.getByRole('link', {name: 'Publications'}).click()
  await expect(page).toHaveURL(/#publications$/)
  await expect(page.getByRole('navigation')).toBeHidden()
  await expect(page.locator('#publications a[href^="https://doi.org/"]')).toHaveCount(4)
  await page.getByRole('link', {name: 'Get in touch'}).click()
  await expect(page.locator('a[href^="mailto:"]')).toBeInViewport()
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0)
  await page.getByRole('link', {name: 'Back to top'}).click()
  await expect(page.getByRole('heading', {level: 1})).toBeInViewport()
})

test('the public CV downloads from the Pages subdirectory', async ({page}) => {
  await page.goto('./')
  const pending = page.waitForEvent('download')
  await page.getByRole('link', {name: 'Download CV'}).click()
  const download = await pending
  expect(download.suggestedFilename()).toBe('Karl_Tassenberg_CV.pdf')
  expect(await download.failure()).toBeNull()
  const response = await page.request.get(download.url())
  expect(response.headers()['content-type']).toContain('application/pdf')
})
