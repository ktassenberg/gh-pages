import { describe, expect, test } from "vitest"
import { experience, filterProjects, projects, publications, type Project } from "./portfolio"

describe("filterProjects", () => {
  const engineering: Project = { ...projects[0], title: "Interface", category: "Engineering" }
  const research: Project = { ...projects[0], title: "Study", category: "Research" }
  const service = { ...engineering, title: "Service" }
  const featured = [engineering, research, service]

  test("keeps the interleaved editorial order when showing all work", () => {
    expect(filterProjects(featured, "All")).toEqual([engineering, research, service])
  })

  test("preserves the order of multiple matches", () => {
    expect(filterProjects(featured, "Engineering")).toEqual([engineering, service])
  })

  test("uses the category even when a research project has no paper", () => {
    const unpublished = { ...research, paper: undefined }
    expect(filterProjects([engineering, unpublished], "Research")).toEqual([unpublished])
  })

  test("returns no matches when a category is absent", () => {
    expect(filterProjects([research], "Engineering")).toEqual([])
  })

  test("does not lose projects when switching filters", () => {
    const source = [...featured]
    filterProjects(source, "Research")
    expect(filterProjects(source, "Engineering")).toEqual([engineering, service])
    expect(source).toEqual(featured)
  })
})

describe("portfolio content", () => {
  test("keeps stable, distinct project slugs for shared links", () => {
    expect(Object.fromEntries(projects.map(project => [project.title, project.slug]))).toEqual({
      Alchemite: "alchemite",
      "Alchemite Insight": "alchemite-insight",
      DenMap: "denmap",
      Ichnite: "ichnite",
      "3D Bragg-dip mapping": "bragg-dip",
      "Frontier/World Models": "frontier-world-models",
      GAKTPore: "gaktpore",
    })
  })

  test("keeps the ML transition and migrations under their respective roles", () => {
    expect(
      experience.filter(role => role.company === "Intellegens").map(role => role.dates),
    ).toEqual([
      "Jul 2025 – present",
      "Jul 2024 – Jul 2025",
      "Mar 2023 – Jul 2024",
      "Jun 2022 – Mar 2023",
    ])
    const [lead, fullStack, ml] = experience
    expect(lead.highlights?.join(" ")).toMatch(
      /Create React App to Vite.*Jest to Vitest.*Tailwind CSS v3 to v4/,
    )
    expect(fullStack.highlights?.join(" ")).toContain("Cypress to Playwright")
    expect(ml.text).toContain("Ichnite")
  })

  test("gives each project a distinct name for its button and React key", () => {
    const titles = projects.map(project => project.title.trim().toLowerCase())
    expect(titles).not.toContain("")
    expect(new Set(titles).size).toBe(titles.length)
  })

  test("uses distinct bare DOIs so links resolve through doi.org exactly once", () => {
    const identifiers = Object.values(publications).map(paper => paper.doi)
    expect(new Set(identifiers).size).toBe(identifiers.length)
    for (const doi of identifiers) expect(doi).toMatch(/^10\.\d+\/\S+$/)
  })
})
