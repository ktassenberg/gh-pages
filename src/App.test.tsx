// @vitest-environment jsdom
import type { ReactElement } from 'react'
import { MantineProvider } from '@mantine/core'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom/vitest'
import { afterEach, describe, expect, test, vi } from 'vitest'
import App, { Header, Work } from './App'
import { projects, publications } from './portfolio'

// jsdom has no layout engine. The browser suite checks real responsive behaviour.
vi.stubGlobal('ResizeObserver', class {
  observe = () => {}
  unobserve = () => {}
  disconnect = () => {}
})

afterEach(cleanup)

const setup = (component: ReactElement) => {
  const user = userEvent.setup()
  render(<MantineProvider env="test">{component}</MantineProvider>)
  return user
}

describe('navigation menu', () => {
  const menu = () => {
    const user = setup(<Header />)
    const toggle = screen.getByRole('button', { name: 'Navigation menu' })
    return { user, toggle }
  }

  test('starts collapsed and identifies the navigation it controls', () => {
    const { toggle } = menu()
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveAttribute('aria-controls', screen.getByRole('navigation').id)
  })

  test('can be opened and closed with the same button', async () => {
    const { user, toggle } = menu()
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await user.click(toggle)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  test('stays open while tabbing into the links and returns focus on Escape', async () => {
    const { user, toggle } = menu()
    await user.click(toggle)
    await user.tab()
    expect(screen.getByRole('link', { name: 'Work' })).toHaveFocus()
    expect(toggle).toHaveAttribute('aria-expanded', 'true')
    await user.keyboard('{Escape}')
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveFocus()
  })

  test('closes after a section is selected', async () => {
    const { user, toggle } = menu()
    await user.click(toggle)
    await user.click(screen.getByRole('link', { name: 'Skills' }))
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  test('closes when keyboard focus leaves the header', async () => {
    const { user, toggle } = menu()
    await user.click(toggle)
    await user.tab({ shift: true })
    await user.tab({ shift: true })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })

  test('dismisses on an outside click', async () => {
    const { user, toggle } = menu()
    await user.click(toggle)
    await user.click(document.body)
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('selected work', () => {
  test('shows every project by default with no dialog open', () => {
    setup(<Work />)
    expect(screen.getByRole('radio', { name: 'All' })).toBeChecked()
    expect(screen.getAllByRole('article')).toHaveLength(projects.length)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  test('updates the cards when changing filters and restores the original list', async () => {
    const user = setup(<Work />)
    const titles = () => screen.getAllByRole('article').map(card => within(card).getByRole('button').textContent)
    const all = titles()
    await user.click(screen.getByRole('radio', { name: 'Research' }))
    expect(titles()).toEqual(['DenMap', '3D Bragg-dip mapping', 'GAKTPore'])
    await user.click(screen.getByRole('radio', { name: 'Engineering' }))
    expect(titles()).toEqual(['Alchemite', 'Ichnite', 'Frontier/World Models'])
    await user.click(screen.getByRole('radio', { name: 'All' }))
    expect(titles()).toEqual(all)
  })

  test('shows the selected organisation, skills and extended description', async () => {
    const user = setup(<Work />)
    await user.click(screen.getByRole('button', { name: 'Alchemite' }))
    const dialog = within(screen.getByRole('dialog', { name: 'Alchemite' }))
    expect(dialog.getByText('Intellegens')).toBeInTheDocument()
    expect(dialog.getAllByRole('listitem').map(item => item.textContent)).toEqual(['React', 'TypeScript', 'Python'])
    expect(dialog.getByText(/coordinate front-end projects/)).toBeInTheDocument()
  })

  test.each([
    ['DenMap', '10.1016/j.matchar.2020.110763'],
    ['3D Bragg-dip mapping', '10.1038/s41598-020-77572-3'],
    ['GAKTPore', '10.3390/ma14051269'],
  ])('links %s to the corresponding paper', async (name, doi) => {
    const user = setup(<Work />)
    await user.click(screen.getByRole('button', { name }))
    const dialog = within(screen.getByRole('dialog', { name }))
    expect(dialog.getByRole('link', { name: 'Read related paper' })).toHaveAttribute('href', 'https://doi.org/' + doi)
  })

  test('keeps the chosen category when the dialog closes', async () => {
    const user = setup(<Work />)
    await user.click(screen.getByRole('radio', { name: 'Research' }))
    await user.click(screen.getByRole('button', { name: 'DenMap' }))
    await user.click(screen.getByRole('button', { name: 'Close project' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('radio', { name: 'Research' })).toBeChecked()
    expect(screen.queryByRole('button', { name: 'Alchemite' })).not.toBeInTheDocument()
  })

  test('does not carry a related paper over to a project without one', async () => {
    const user = setup(<Work />)
    await user.click(screen.getByRole('button', { name: 'DenMap' }))
    await user.click(screen.getByRole('button', { name: 'Close project' }))
    await user.click(screen.getByRole('button', { name: 'Ichnite' }))
    const dialog = within(screen.getByRole('dialog', { name: 'Ichnite' }))
    expect(dialog.queryByRole('link')).not.toBeInTheDocument()
  })
})

describe('public portfolio', () => {
  test('provides a single main heading and a skip link to the main landmark', () => {
    setup(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Karl Tassenberg')
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#' + screen.getByRole('main').id)
  })

  test('connects each section link to its destination', () => {
    setup(<App />)
    const links = within(screen.getByRole('navigation')).getAllByRole('link')
    for (const link of links) {
      const target = document.getElementById((link as HTMLAnchorElement).hash.slice(1))
      expect(target).toBeInTheDocument()
      expect(target?.querySelector('h2')?.textContent.toLowerCase()).toContain(link.textContent.toLowerCase())
    }
  })

  test('offers the public PDF as a download relative to the configured base', () => {
    setup(<App />)
    const cv = screen.getByRole('link', { name: 'Download CV' })
    expect(cv).toHaveAttribute('href', import.meta.env.BASE_URL + 'Karl_Tassenberg_CV.pdf')
    expect(cv).toHaveAttribute('download')
  })

  test('offers email contact without publishing a phone link', () => {
    setup(<App />)
    const footer = within(screen.getByRole('contentinfo'))
    const email = footer.getByRole('link', { name: 'ktassenberg@hotmail.com' })
    expect(email).toHaveAttribute('href', 'mailto:ktassenberg@hotmail.com')
    expect(document.querySelector('a[href^="tel:"]')).toBeNull()
  })

  test('links the same public profiles from the introduction and footer', () => {
    setup(<App />)
    for (const region of [screen.getByRole('main'), screen.getByRole('contentinfo')]) {
      const links = within(region)
      expect(links.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/ktassenberg')
      expect(links.getByRole('link', { name: 'ResearchGate' })).toHaveAttribute('href', 'https://www.researchgate.net/profile/Karl-Tassenberg/research')
    }
  })

  test('pairs every publication title with its DOI link', () => {
    setup(<App />)
    const section = within(screen.getByRole('region', { name: 'Selected publications' }))
    for (const paper of Object.values(publications)) {
      const title = section.getByRole('heading', { name: paper.title })
      expect(title.closest('a')).toHaveAttribute('href', 'https://doi.org/' + paper.doi)
    }
  })
})
