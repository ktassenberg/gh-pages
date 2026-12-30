import { test, expect, type Page, type TestInfo } from "@playwright/test"
import AxeBuilder from "@axe-core/playwright"

const checkLayout = async (
  page: Page,
  testInfo: TestInfo,
  widths: number[],
  screenshot: string,
) => {
  const errors: string[] = []
  page.on("pageerror", error => errors.push(error.message))
  page.on("response", response => {
    if (!response.ok()) errors.push(response.url())
  })
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
  await page.evaluate(() => document.fonts.ready)

  // Resize the same page for cheap overflow checks. Scan one representative layout per device.
  for (const width of widths) {
    await page.setViewportSize({ width, height: 960 })
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  }
  await page.getByRole("article").last().scrollIntoViewIfNeeded()
  await page.evaluate(async () => {
    await Promise.all([...document.images].map(image => image.decode()))
    window.scrollTo(0, 0)
  })
  await page.screenshot({ path: testInfo.outputPath(screenshot), fullPage: true })
  expect(errors).toEqual([])
  const scan = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze()
  expect(scan.violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([])
}

test("desktop navigation and keyboard focus through the project dialog", async ({
  page,
}, testInfo) => {
  await page.goto("./")
  await checkLayout(page, testInfo, [1024, 1440], "home.png")
  await expect(page.getByRole("link", { name: "View source on GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/ktassenberg/DenMap",
  )
  await page.getByRole("link", { name: "View CV" }).click()
  await expect(page).toHaveURL("/cv/")
  await checkLayout(page, testInfo, [768, 1440], "cv.png")
  const insight = page.getByRole("button", { name: "Alchemite Insight" })
  await insight.press("Enter")
  await expect(page.getByRole("link", { name: "Official product demonstration" })).toHaveAttribute(
    "href",
    /^https:\/\/intellegens\.com\/introducing-alchemite-insight-/,
  )
  await page.keyboard.press("Escape")
  await expect(insight).toBeFocused()
  await page.getByRole("radio", { name: "All" }).focus()
  await page.keyboard.press("ArrowRight")
  await page.keyboard.press("ArrowRight")
  await page.keyboard.press("Tab")
  const project = page.getByRole("button", { name: "DenMap" })
  await expect(project).toBeFocused()
  await page.keyboard.press("Enter")
  const dialog = page.getByRole("dialog")
  await expect(dialog).toBeVisible()
  await page.screenshot({ path: testInfo.outputPath("project.png") })
  const scan = await new AxeBuilder({ page })
    .include('[role="dialog"]')
    .withTags(["wcag2a", "wcag2aa"])
    .analyze()
  expect(scan.violations.map(v => v.id)).toEqual([])
  await page.keyboard.press("Escape")
  await expect(dialog).toBeHidden()
  await expect(project).toBeFocused()
})

test("keyboard navigation moves focus to projects on the homepage", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("link", { name: "View projects" }).press("Enter")

  await expect(page).toHaveURL("/#projects")
  const projects = page.getByRole("region", { name: "Personal projects" })
  await expect(projects).toBeFocused()

  await page.keyboard.press("Tab")
  await expect(projects.getByRole("link", { name: "Read case study" })).toBeFocused()
})

test("mobile layout, collapsible navigation and anchor scrolling", async ({ page }, testInfo) => {
  await page.goto("./")
  await checkLayout(page, testInfo, [320, 360, 390], "home-mobile.png")
  await page.getByRole("button", { name: "Navigation menu" }).click()
  await page.getByRole("link", { name: "CV", exact: true }).click()
  await expect(page).toHaveURL("/cv/")
  await checkLayout(page, testInfo, [320, 390], "cv-mobile.png")
  const menu = page.getByRole("button", { name: "Navigation menu" })
  await expect(menu).toHaveAttribute("aria-expanded", "false")
  await menu.click()
  await page.getByRole("link", { name: "Projects", exact: true }).click()
  await expect(page).toHaveURL("/#projects")
  await expect(page.getByRole("heading", { name: "Personal projects" })).toBeInViewport()
  await page.getByRole("link", { name: "Get in touch" }).click()
  await expect(page.locator('a[href^="mailto:"]')).toBeInViewport()
  await page.getByRole("link", { name: "Back to top" }).click()
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport()
})

test("portfolio links keep the document and restore scroll through browser history", async ({
  page,
}) => {
  await page.goto("/")
  const initialDocument = await page.evaluateHandle(() => document)
  const documentRequests: string[] = []
  page.on("request", request => {
    if (request.resourceType() === "document") documentRequests.push(request.url())
  })

  await page.getByRole("link", { name: "View CV" }).press("Enter")
  await expect(page).toHaveURL("/cv/")
  await expect(page).toHaveTitle("Curriculum vitae | Karl Tassenberg")
  await expect(page.getByRole("main")).toBeFocused()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)

  await page.getByRole("button", { name: "DenMap" }).click()
  const cvScroll = await page.evaluate(() => window.scrollY)
  expect(cvScroll).toBeGreaterThan(0)
  await page.getByRole("link", { name: "Read case study" }).click()
  await expect(page).toHaveURL("/denmap/")
  await expect(page).toHaveTitle("DenMap case study | Karl Tassenberg")
  await expect(page.getByRole("dialog")).toHaveCount(0)
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)

  await page.goBack()
  await expect(page).toHaveURL("/cv/?project=denmap")
  await expect(page.getByRole("dialog", { name: "DenMap" })).toBeVisible()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(cvScroll)
  await page.goForward()
  await expect(page).toHaveURL("/denmap/")
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)

  await page.getByRole("link", { name: "Projects", exact: true }).click()
  await expect(page).toHaveURL("/#projects")
  await expect(page).toHaveTitle(/Karl Tassenberg.*Materials Scientist/)
  await expect(page.getByRole("region", { name: "Personal projects" })).toBeFocused()
  await expect(page.getByRole("heading", { name: "Personal projects" })).toBeInViewport()
  expect(await initialDocument.evaluate(original => original === document)).toBe(true)
  expect(documentRequests).toEqual([])
})

test("the DenMap case study opens from projects and reloads at its own URL", async ({
  page,
}, testInfo) => {
  await page.goto("./")
  await page.getByRole("link", { name: "Read case study" }).click()
  await expect(page).toHaveURL("/denmap/")
  const response = await page.reload()
  expect(response?.ok()).toBe(true)
  await expect(page).toHaveTitle(/DenMap case study/)
  await checkLayout(page, testInfo, [769, 1024, 1440], "denmap.png")
  await page.getByRole("link", { name: "See results" }).click()
  await expect(page.getByRole("heading", { name: "How well did it work?" })).toBeInViewport()
})

test("the mobile DenMap page opens directly and links back to projects", async ({
  page,
}, testInfo) => {
  await page.goto("./denmap/")
  await checkLayout(page, testInfo, [320, 390], "denmap-mobile.png")
  await page.getByRole("button", { name: "Navigation menu" }).click()
  await page.getByRole("link", { name: "Projects", exact: true }).click()
  await expect(page.getByRole("heading", { name: "Personal projects" })).toBeInViewport()
})

test("the CV page opens directly and serves the public PDF", async ({ page }) => {
  const cv = await page.goto("./cv/")
  expect(cv?.ok()).toBe(true)
  await expect(page).toHaveTitle(/Curriculum vitae/)
  await page.reload()
  await expect(page.getByRole("heading", { name: "Curriculum vitae" })).toBeVisible()
  const pending = page.waitForEvent("download")
  await page.getByRole("link", { name: "Download CV (PDF, 2 pages)", exact: true }).click()
  const download = await pending
  expect(new URL(download.url()).pathname).toBe("/Karl_Tassenberg_CV.pdf")
  expect(download.suggestedFilename()).toBe("Karl_Tassenberg_CV.pdf")
  expect(await download.failure()).toBeNull()
  const response = await page.request.get(download.url())
  expect(response.headers()["content-type"]).toContain("application/pdf")
})

test("dark mode follows the system and saves manual changes across pages", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" })
  await page.goto("./")
  const root = page.locator("html")
  const toggle = page.getByRole("button", { name: "Dark mode" })
  await expect(root).toHaveAttribute("data-mantine-color-scheme", "dark")
  await expect(toggle).toHaveAttribute("aria-pressed", "true")

  await page.emulateMedia({ colorScheme: "light" })
  await expect(root).toHaveAttribute("data-mantine-color-scheme", "light")
  await toggle.focus()
  await toggle.press("Space")
  await expect(toggle).toHaveAttribute("aria-pressed", "true")
  const checkContrast = async () => {
    const scan = await new AxeBuilder({ page }).withRules(["color-contrast"]).analyze()
    expect(scan.violations.map(violation => violation.nodes.map(node => node.target))).toEqual([])
  }
  await checkContrast()

  await page.getByRole("link", { name: "View CV" }).click()
  await expect(root).toHaveAttribute("data-mantine-color-scheme", "dark")
  await page.reload()
  await expect(toggle).toHaveAttribute("aria-pressed", "true")
  await checkContrast()
  await page.getByRole("button", { name: "DenMap" }).click()
  await expect(page.getByRole("dialog", { name: "DenMap" })).toBeVisible()
  await checkContrast()
  await page.getByRole("link", { name: "Read case study" }).click()
  await expect(page).toHaveURL("/denmap/")
  await expect(root).toHaveAttribute("data-mantine-color-scheme", "dark")
  await checkContrast()

  await toggle.click()
  await page.getByRole("link", { name: "KT. Karl Tassenberg home" }).click()
  await expect(root).toHaveAttribute("data-mantine-color-scheme", "light")
})

test("project history restores the work anchor, focus, scroll and compatible filters", async ({
  page,
}) => {
  await page.goto("/cv/")
  await page.evaluate(() => document.fonts.ready)
  await page.getByRole("link", { name: "Selected work" }).click()
  await expect(page).toHaveURL("/cv/#work")
  await expect(page.getByRole("heading", { name: "Selected work" })).toBeInViewport()
  await page.getByRole("radio", { name: "Research" }).press("Space")
  await expect(page.getByRole("radio", { name: "Research" })).toBeChecked()
  const project = page.getByRole("button", { name: "DenMap" })
  await expect(project).toBeInViewport()
  const scroll = await page.evaluate(() => window.scrollY)
  await project.click()
  await expect(page).toHaveURL("/cv/?project=denmap")
  await expect(page).toHaveTitle("DenMap | Karl Tassenberg")
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(scroll)
  await page.goBack()
  await expect(page).toHaveURL("/cv/#work")
  await expect(project).toBeFocused()
  await expect(page.getByRole("radio", { name: "Research" })).toBeChecked()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(scroll)
  await page.getByRole("radio", { name: "Engineering" }).press("Space")
  await page.goForward()
  await expect(page.getByRole("dialog", { name: "DenMap" })).toBeVisible()
  await page.mouse.click(5, 250)
  await expect(page).toHaveURL("/cv/#work")
  await expect(page.getByRole("radio", { name: "All" })).toBeChecked()
  await expect(project).toBeFocused()
})

test("a shared project survives reload and closes to the right CV card", async ({ page }) => {
  const response = await page.goto("/cv/?src=profile&project=gaktpore")
  expect(response?.ok()).toBe(true)
  const dialog = page.getByRole("dialog", { name: "GAKTPore" })
  await expect(dialog).toBeVisible()
  await page.reload()
  await expect(dialog).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(page).toHaveURL("/cv/?src=profile")
  const card = page.getByRole("button", { name: "GAKTPore" })
  await expect(card).toBeFocused()
  await expect(card).toBeInViewport()
  await expect(page).toHaveTitle("Curriculum vitae | Karl Tassenberg")
})

test("mobile homepage opens Insight and supports manual copying without clipboard access", async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 320, height: 720 })
  await page.emulateMedia({ colorScheme: "dark" })
  await page.addInitScript(() => {
    Reflect.deleteProperty(Navigator.prototype, "clipboard")
  })
  await page.goto("/")
  await page.getByRole("link", { name: "Explore my work on Alchemite Insight" }).click()
  await expect(page).toHaveURL("/cv/?project=alchemite-insight")
  const dialog = page.getByRole("dialog", { name: "Alchemite Insight" })
  await expect(dialog).toBeVisible()
  await dialog.getByRole("button", { name: "Copy project link" }).click()
  const field = dialog.getByRole("textbox")
  await expect(field).toHaveValue("https://ktassenberg.co.uk/cv/?project=alchemite-insight")
  await expect(field).toBeFocused()
  await expect(field).toBeInViewport()
  const selection = await field.evaluate((input: HTMLInputElement) => [
    input.selectionStart,
    input.selectionEnd,
  ])
  expect(selection).toEqual([0, (await field.inputValue()).length])
  expect(await dialog.evaluate(element => element.scrollWidth <= element.clientWidth)).toBe(true)
  await page.screenshot({ path: testInfo.outputPath("project-mobile.png") })
  await dialog.getByRole("button", { name: "Close project" }).click()
  await expect(page).toHaveURL("/cv/")
  const card = page.getByRole("button", { name: "Alchemite Insight" })
  await expect(card).toBeFocused()
  await expect(card).toBeInViewport()
  await page.goBack()
  await expect(page).toHaveURL("/")
})
