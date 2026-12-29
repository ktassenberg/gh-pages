import { describe, expect, test } from 'vitest'
import { filterProjects, projects, publications, type Project } from './portfolio'

describe('filterProjects', () => {
  const engineering: Project = { ...projects[0], title: 'Interface', category: 'Engineering' }
  const research: Project = { ...projects[0], title: 'Study', category: 'Research' }
  const service = { ...engineering, title: 'Service' }
  const featured = [engineering, research, service]

  test('keeps the interleaved editorial order when showing all work', () => {
    expect(filterProjects(featured, 'All')).toEqual([engineering, research, service])
  })

  test('preserves the order of multiple matches', () => {
    expect(filterProjects(featured, 'Engineering')).toEqual([engineering, service])
  })

  test('uses the category even when a research project has no paper', () => {
    const unpublished = { ...research, paper: undefined }
    expect(filterProjects([engineering, unpublished], 'Research')).toEqual([unpublished])
  })

  test('returns no matches when a category is absent', () => {
    expect(filterProjects([research], 'Engineering')).toEqual([])
  })

  test('does not lose projects when switching filters', () => {
    const source = [...featured]
    filterProjects(source, 'Research')
    expect(filterProjects(source, 'Engineering')).toEqual([engineering, service])
    expect(source).toEqual(featured)
  })
})

describe('portfolio content', () => {
  test('gives each project a distinct name for its button and React key', () => {
    const titles = projects.map(project => project.title.trim().toLowerCase())
    expect(titles).not.toContain('')
    expect(new Set(titles).size).toBe(titles.length)
  })

  test('uses distinct bare DOIs so links resolve through doi.org exactly once', () => {
    const identifiers = Object.values(publications).map(paper => paper.doi)
    expect(new Set(identifiers).size).toBe(identifiers.length)
    for (const doi of identifiers) expect(doi).toMatch(/^10\.\d+\/\S+$/)
  })
})
