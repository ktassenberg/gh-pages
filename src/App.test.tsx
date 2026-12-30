// @vitest-environment jsdom
import type { ReactElement } from "react"
import { MantineProvider } from "@mantine/core"
import { cleanup, render, screen, waitFor, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import "@testing-library/jest-dom/vitest"
import { afterEach, describe, expect, test, vi } from "vitest"
import { createMemoryRouter, MemoryRouter, RouterProvider } from "react-router"
import { Header } from "./App"
import { Work } from "./pages/cv/CVPage"
import { routes } from "./routes"
import { projects, publications } from "./portfolio"

// jsdom has no layout engine. The browser suite checks real responsive behaviour.
vi.stubGlobal(
  "ResizeObserver",
  class {
    observe = () => {}
    unobserve = () => {}
    disconnect = () => {}
  },
)

vi.stubGlobal("scrollTo", vi.fn())

afterEach(cleanup)

const setup = (component: ReactElement) => {
  const user = userEvent.setup()
  render(
    <MantineProvider env="test">
      <MemoryRouter>{component}</MemoryRouter>
    </MantineProvider>,
  )
  return user
}

const renderPage = (path = "/") => {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(
    <MantineProvider env="test">
      <RouterProvider router={router} />
    </MantineProvider>,
  )
  return router
}

describe("navigation menu", () => {
  const menu = () => {
    const user = setup(<Header />)
    const toggle = screen.getByRole("button", { name: "Navigation menu" })
    return { user, toggle }
  }

  test("starts collapsed and identifies the navigation it controls", () => {
    const { toggle } = menu()
    expect(toggle).toHaveAttribute("aria-expanded", "false")
    expect(toggle).toHaveAttribute("aria-controls", screen.getByRole("navigation").id)
  })

  test("can be opened and closed with the same button", async () => {
    const { user, toggle } = menu()
    await user.click(toggle)
    expect(toggle).toHaveAttribute("aria-expanded", "true")
    await user.click(toggle)
    expect(toggle).toHaveAttribute("aria-expanded", "false")
  })

  test("stays open while tabbing into the links and returns focus on Escape", async () => {
    const { user, toggle } = menu()
    await user.click(toggle)
    await user.tab()
    expect(screen.getByRole("link", { name: "Projects" })).toHaveFocus()
    expect(toggle).toHaveAttribute("aria-expanded", "true")
    await user.keyboard("{Escape}")
    expect(toggle).toHaveAttribute("aria-expanded", "false")
    expect(toggle).toHaveFocus()
  })

  test("closes after a section is selected", async () => {
    const { user, toggle } = menu()
    await user.click(toggle)
    await user.click(screen.getByRole("link", { name: "Projects" }))
    expect(toggle).toHaveAttribute("aria-expanded", "false")
  })

  test("closes when keyboard focus leaves the header", async () => {
    const { user, toggle } = menu()
    await user.click(toggle)
    await user.tab({ shift: true })
    await user.tab({ shift: true })
    expect(toggle).toHaveAttribute("aria-expanded", "false")
  })

  test("dismisses on an outside click", async () => {
    const { user, toggle } = menu()
    await user.click(toggle)
    await user.click(document.body)
    expect(toggle).toHaveAttribute("aria-expanded", "false")
  })
})

describe("selected work", () => {
  test("shows every project by default with no dialog open", () => {
    setup(<Work />)
    expect(screen.getByRole("radio", { name: "All" })).toBeChecked()
    expect(screen.getAllByRole("article")).toHaveLength(projects.length)
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
  })

  test("updates the cards when changing filters and restores the original list", async () => {
    const user = setup(<Work />)
    const titles = () =>
      screen.getAllByRole("article").map(card => within(card).getByRole("button").textContent)
    const all = titles()
    await user.click(screen.getByRole("radio", { name: "Research" }))
    expect(titles()).toEqual(["DenMap", "3D Bragg-dip mapping", "GAKTPore"])
    await user.click(screen.getByRole("radio", { name: "Engineering" }))
    expect(titles()).toEqual(["Alchemite", "Alchemite Insight", "Ichnite", "Frontier/World Models"])
    await user.click(screen.getByRole("radio", { name: "All" }))
    expect(titles()).toEqual(all)
  })

  test("shows the selected organisation, skills and extended description", async () => {
    const user = setup(<Work />)
    await user.click(screen.getByRole("button", { name: "Alchemite" }))
    const dialog = within(screen.getByRole("dialog", { name: "Alchemite" }))
    expect(dialog.getByText("Intellegens")).toBeInTheDocument()
    expect(dialog.getAllByRole("listitem").map(item => item.textContent)).toEqual([
      "React",
      "TypeScript",
      "Python",
    ])
    expect(dialog.getByText(/migrated the front end to Vite/)).toBeInTheDocument()
  })

  test.each([
    ["DenMap", "10.1016/j.matchar.2020.110763"],
    ["3D Bragg-dip mapping", "10.1038/s41598-020-77572-3"],
    ["GAKTPore", "10.3390/ma14051269"],
  ])("links %s to the corresponding paper", async (name, doi) => {
    const user = setup(<Work />)
    await user.click(screen.getByRole("button", { name }))
    const dialog = within(screen.getByRole("dialog", { name }))
    expect(dialog.getByRole("link", { name: "Read related paper" })).toHaveAttribute(
      "href",
      "https://doi.org/" + doi,
    )
  })

  test("shows the official Insight demonstration in its own project dialog", async () => {
    const user = setup(<Work />)
    await user.click(screen.getByRole("button", { name: "Alchemite Insight" }))
    const dialog = within(screen.getByRole("dialog", { name: "Alchemite Insight" }))
    expect(dialog.getByText(/reviewed most front-end changes/)).toBeInTheDocument()
    expect(dialog.getByRole("link", { name: "Official product demonstration" })).toHaveAttribute(
      "href",
      "https://intellegens.com/introducing-alchemite-insight-combining-the-power-of-generative-ai-and-advanced-machine-learning-for-rd/",
    )
  })

  test("links to the DenMap case study and repository from the work dialog", async () => {
    const user = setup(<Work />)
    await user.click(screen.getByRole("button", { name: "DenMap" }))
    const dialog = within(screen.getByRole("dialog", { name: "DenMap" }))
    expect(dialog.getByRole("link", { name: "Read case study" })).toHaveAttribute(
      "href",
      import.meta.env.BASE_URL + "denmap/",
    )
    expect(dialog.getByRole("link", { name: "View source on GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/ktassenberg/DenMap",
    )
  })

  test("keeps the chosen category when the dialog closes", async () => {
    const user = setup(<Work />)
    await user.click(screen.getByRole("radio", { name: "Research" }))
    await user.click(screen.getByRole("button", { name: "DenMap" }))
    await user.click(screen.getByRole("button", { name: "Close project" }))
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    expect(screen.getByRole("radio", { name: "Research" })).toBeChecked()
    expect(screen.queryByRole("button", { name: "Alchemite" })).not.toBeInTheDocument()
  })

  test("does not carry a related paper over to a project without one", async () => {
    const user = setup(<Work />)
    await user.click(screen.getByRole("button", { name: "DenMap" }))
    await user.click(screen.getByRole("button", { name: "Close project" }))
    await user.click(screen.getByRole("button", { name: "Ichnite" }))
    const dialog = within(screen.getByRole("dialog", { name: "Ichnite" }))
    expect(dialog.queryByRole("link")).not.toBeInTheDocument()
  })
})

describe("project links", () => {
  test.each(projects)("opens $title directly from its public link", ({ slug, title }) => {
    renderPage("/cv/?project=" + slug)
    expect(screen.getByRole("dialog", { name: title })).toBeInTheDocument()
    expect(document.title).toBe(title + " | Karl Tassenberg")
  })

  test.each(["missing", "", "denmap&project=ichnite"])(
    "removes an invalid selection (%s)",
    async value => {
      const router = renderPage("/cv/?src=test&project=" + value)
      await waitFor(() => expect(router.state.location.search).toBe("?src=test"))
      expect(router.state.historyAction).toBe("REPLACE")
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    },
  )

  test("copies only the public URL and clears the confirmation when closed", async () => {
    const user = userEvent.setup()
    const router = renderPage("/cv/?src=test&project=denmap#work")
    await user.click(screen.getByRole("button", { name: "Copy project link" }))
    expect(await navigator.clipboard.readText()).toBe(
      "https://ktassenberg.co.uk/cv/?project=denmap",
    )
    expect(screen.getByRole("status")).toHaveTextContent("Link copied")
    await user.click(screen.getByRole("button", { name: "Close project" }))
    expect(router.state.location).toMatchObject({ search: "?src=test", hash: "#work" })
    expect(router.state.historyAction).toBe("REPLACE")
    expect(document.title).toBe("Curriculum vitae | Karl Tassenberg")
    await user.click(screen.getByRole("button", { name: "DenMap" }))
    expect(router.state.location.search).toBe("?src=test&project=denmap")
    expect(screen.getByRole("button", { name: "Copy project link" })).toBeInTheDocument()
  })

  test("offers a selectable link on clipboard denial and resets it for another project", async () => {
    const user = userEvent.setup()
    const write = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockRejectedValueOnce(new Error("Denied"))
    renderPage("/cv/?project=ichnite")
    await user.click(screen.getByRole("button", { name: "Copy project link" }))
    write.mockRestore()
    const input = screen.getByRole("textbox", { name: "Copy this project link manually" })
    expect(input).toHaveAttribute("readonly")
    expect(input).toHaveValue("https://ktassenberg.co.uk/cv/?project=ichnite")
    await user.click(screen.getByRole("button", { name: "Close project" }))
    await user.click(screen.getByRole("button", { name: "DenMap" }))
    expect(screen.queryByRole("textbox")).not.toBeInTheDocument()
  })
})

describe("public portfolio", () => {
  test("provides a single main heading and a skip link to the main landmark", () => {
    renderPage()
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Karl Tassenberg")
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute(
      "href",
      "#" + screen.getByRole("main").id,
    )
  })

  test("leads to the repository section and the separate CV", () => {
    renderPage()
    const main = within(screen.getByRole("main"))
    expect(main.getByText("Northampton, United Kingdom")).toBeInTheDocument()
    expect(
      main.getByText(/software architecture, technical leadership and applied AI/),
    ).toBeInTheDocument()
    expect(
      main.getByRole("link", { name: "Explore my work on Alchemite Insight" }),
    ).toHaveAttribute("href", "/cv/?project=alchemite-insight")
    const projectSection = main.getByRole("region", { name: "Personal projects" })
    expect(main.getByRole("link", { name: "View projects" })).toHaveAttribute(
      "href",
      "/#" + projectSection.id,
    )
    expect(main.getByRole("link", { name: "View CV" })).toHaveAttribute(
      "href",
      import.meta.env.BASE_URL + "cv/",
    )
    expect(main.queryByRole("heading", { name: "Technical skills" })).not.toBeInTheDocument()
    expect(main.queryByRole("heading", { name: "Selected publications" })).not.toBeInTheDocument()
  })

  test("links to the DenMap case study, source and publication", () => {
    renderPage()
    const project = within(screen.getByRole("article"))
    expect(project.getByRole("heading", { name: "DenMap" })).toBeInTheDocument()
    expect(project.getByRole("link", { name: "Read case study" })).toHaveAttribute(
      "href",
      import.meta.env.BASE_URL + "denmap/",
    )
    expect(project.getByRole("link", { name: "View source on GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/ktassenberg/DenMap",
    )
    expect(project.getByRole("link", { name: "Read the paper" })).toHaveAttribute(
      "href",
      "https://doi.org/10.1016/j.matchar.2020.110763",
    )
    expect(project.getByText("OpenCV", { exact: true })).toBeInTheDocument()
  })

  test("connects the DenMap results and research application to the published studies", () => {
    renderPage("/denmap/")
    const study = within(screen.getByRole("article"))
    expect(study.getByRole("heading", { level: 1 })).toHaveTextContent("DenMap")
    expect(study.getByRole("link", { name: "View source on GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/ktassenberg/DenMap",
    )
    expect(study.getByRole("link", { name: "2020 study" })).toHaveAttribute(
      "href",
      "https://doi.org/10.3390/jimaging6040019",
    )
    expect(study.getByRole("link", { name: "2021 automation study" })).toHaveAttribute(
      "href",
      "https://doi.org/" + publications.denmap.doi,
    )
    expect(study.getAllByRole("definition").map(item => item.textContent)).toEqual([
      "Over 97%",
      "400 million",
      "Within 10 min",
    ])
    expect(study.getByRole("link", { name: /study led by Joel Strickland/ })).toHaveAttribute(
      "href",
      "https://doi.org/" + publications.interface.doi,
    )
  })

  test("includes an accessible explanation and credit for both published figures", () => {
    renderPage("/denmap/")
    const figures = screen.getAllByRole("figure")
    expect(figures).toHaveLength(2)
    for (const figure of figures) {
      const content = within(figure)
      expect(content.getByRole("img")).toHaveAccessibleName()
      expect(content.getByRole("link", { name: /Nenchev et al/ })).toHaveAttribute(
        "href",
        "https://doi.org/10.3390/jimaging6040019",
      )
      expect(content.getByRole("link", { name: "CC BY 4.0" })).toHaveAttribute(
        "href",
        "https://creativecommons.org/licenses/by/4.0/",
      )
    }
  })

  test("links back to the home projects and to each section of the CV", () => {
    renderPage("/cv/")
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Curriculum vitae")
    const nav = within(screen.getByRole("navigation", { name: "Main" }))
    expect(nav.getByRole("link", { name: "Projects" })).toHaveAttribute(
      "href",
      import.meta.env.BASE_URL + "#projects",
    )
    expect(nav.getByRole("link", { name: "CV" })).toHaveAttribute("aria-current", "page")
    const cvNav = within(screen.getByRole("navigation", { name: "CV sections" }))
    const links = cvNav.getAllByRole("link")
    expect(links.map(link => link.textContent)).toEqual([
      "Experience and education",
      "Technical skills",
      "Selected work",
      "Publications",
    ])
    const ids = ["experience", "skills", "work", "publications"]
    expect(links.map(link => (link as HTMLAnchorElement).hash.slice(1))).toEqual(ids)
    expect(Array.from(document.querySelectorAll("main > [id]"), section => section.id)).toEqual(ids)
    for (const link of links) {
      const id = (link as HTMLAnchorElement).hash.slice(1)
      const section = document.getElementById(id)
      expect(section).toBeInTheDocument()
      expect(screen.getByRole("main")).toContainElement(section)
    }
    expect(screen.getByRole("heading", { name: "Experience" })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: "Education" })).toBeInTheDocument()
  })

  test("shows four Intellegens roles, both doctoral milestones and nine skill groups", () => {
    renderPage("/cv/")
    const career = within(screen.getByRole("region", { name: "Experience" }))
    expect(career.getAllByText("Intellegens")).toHaveLength(4)
    expect(career.getAllByRole("heading", { name: /Machine Learning Engineer/ })).toHaveLength(2)
    const education = within(screen.getByRole("region", { name: "Education" }))
    expect(education.getByText(/research in 2022.*awarded my PhD in 2024/)).toBeInTheDocument()
    expect(
      education.getByText("Master of Physics with Nanoscience and Technology"),
    ).toBeInTheDocument()
    const skills = within(screen.getByRole("region", { name: "Technical skills" }))
    expect(skills.getAllByRole("heading", { level: 3 })).toHaveLength(9)
  })

  test("offers the public PDF as a download relative to the configured base", () => {
    renderPage("/cv/")
    const cv = screen.getByRole("link", { name: "Download CV (PDF, 2 pages)" })
    expect(cv).toHaveAttribute("href", import.meta.env.BASE_URL + "Karl_Tassenberg_CV.pdf")
    expect(cv).toHaveAttribute("download")
  })

  test("offers email contact without publishing a phone link", () => {
    renderPage()
    const footer = within(screen.getByRole("contentinfo"))
    const email = footer.getByRole("link", { name: "ktassenberg@hotmail.com" })
    expect(email).toHaveAttribute("href", "mailto:ktassenberg@hotmail.com")
    expect(document.querySelector('a[href^="tel:"]')).toBeNull()
  })

  test.each(["home", "cv", "denmap"] as const)(
    "shows public profile links in the %s footer",
    page => {
      renderPage(page === "home" ? "/" : `/${page}/`)
      const footer = within(screen.getByRole("contentinfo"))
      expect(footer.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
        "href",
        "https://www.linkedin.com/in/karl-tassenberg-5642111a6/",
      )
      expect(footer.getByRole("link", { name: "GitHub" })).toHaveAttribute(
        "href",
        "https://github.com/ktassenberg",
      )
      expect(footer.getByRole("link", { name: "ResearchGate" })).toHaveAttribute(
        "href",
        "https://www.researchgate.net/profile/Karl-Tassenberg/research",
      )
    },
  )

  test("pairs every publication title with its DOI link", () => {
    renderPage("/cv/")
    const section = within(screen.getByRole("region", { name: "Selected publications" }))
    for (const paper of Object.values(publications)) {
      const title = section.getByRole("heading", { name: paper.title })
      expect(title.closest("a")).toHaveAttribute("href", "https://doi.org/" + paper.doi)
    }
  })
})
