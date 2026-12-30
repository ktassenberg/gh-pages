# Personal website

Karl Tassenberg’s engineering and research portfolio at [ktassenberg.co.uk](https://ktassenberg.co.uk/). Built with Vite, React, TypeScript and Mantine and hosted on GitHub Pages. The homepage introduces Karl’s work on Alchemite Insight and features his personal projects. The CV at `/cv/` covers experience and education, technical skills, selected work and publications. The DenMap case study lives at `/denmap/`. Each page has a static HTML entry for direct links and sharing previews. React Router handles navigation between them in the browser.

## Run locally

Use Node.js 24 and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the address printed by Vite, normally <http://localhost:5173/>.

## Testing

Use Vitest during development. Use Playwright before publishing or when changing layout, navigation or browser behaviour.

| Command                                 | What it runs                                                                |
| --------------------------------------- | --------------------------------------------------------------------------- |
| `pnpm test`                             | Run the Vitest suite once, without building the site or launching a browser |
| `pnpm test:watch`                       | Rerun affected tests as files change                                        |
| `pnpm lint`                             | Check the code with Oxlint                                                  |
| `pnpm test:e2e`                         | Type-check, build, then run Playwright against the production preview       |
| `pnpm build` followed by `pnpm preview` | Inspect a production build locally                                          |

Keep fast tests next to the source in `src/**/*.test.ts` and `src/**/*.test.tsx`. Project filtering and content checks run in Node. React Testing Library exercises menu state, filters, project details and public links in jsdom. Use `pnpm test -t "navigation menu"` to focus on one group.

The Playwright tests in `tests/` cover desktop keyboard focus, mobile anchor navigation, direct page loads, theme changes and the real PDF download under the GitHub Pages path. The layout checks reuse each page across viewport sizes and run axe accessibility scans on desktop, mobile and the project dialog. Screenshots are saved under `test-results/`.

Playwright starts a temporary preview on port 4173. Stop any other preview on that port before running the suite. Tests use Google Chrome if installed at its standard Linux path. Otherwise, run `pnpm exec playwright install chromium` once or set `PLAYWRIGHT_CHANNEL=chrome` to use an existing Chrome installation.

## Update the portfolio

- Edit `src/portfolio.ts` for the homepage repository list (`personalProjects`), CV projects, publications, skills, experience, education and contact links. Projects can reference a publication by key and link to a case study. Project card illustrations are decorative.
- Give each CV project a unique, permanent `slug`. Shared links such as [Alchemite Insight](https://ktassenberg.co.uk/cv/?project=alchemite-insight) open the project dialog and use the CV’s static sharing preview. The copy button in each dialog always uses the production domain and omits other query parameters and fragments.
- Edit `src/pages/denmap/DenMapCaseStudy.tsx` for the case study. The sample map and comparison reproduce figures 10 and 11 from [Nenchev et al. (2020)](https://doi.org/10.3390/jimaging6040019), © 2020 the authors, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Both were extracted from the published PDF without changing the figure content. Keep their captions and credits with the images.
- Edit the homepage in `src/pages/home/` and the CV in `src/pages/cv/`. The shared header and footer are in `src/App.tsx`. Update the title and sharing metadata in all three HTML files if the role or domain changes.
- Run `pnpm portrait /path/to/photo.png` to regenerate the optimised portrait and social preview with Sharp. Include the resulting images in the repo.
- To refresh the download, run `bash shared/build.sh --public` from the sibling private CV workspace. This builds the two-page photo edition in public mode, checks the text and links using Poppler, and copies it to `public/Karl_Tassenberg_CV.pdf`. Verify the download contains email, portfolio and LinkedIn links and no phone number or telephone link. Keep the private sources and private PDF variants outside this repository.

## Publish

The Vite base is `/` and production serves the site at the root of `https://ktassenberg.co.uk/`. If the domain changes, update the absolute URLs in the three HTML files, the copy link in `src/pages/cv/CVPage.tsx`, `public/robots.txt` and `public/sitemap.xml`.

GitHub Pages uses **GitHub Actions** as the source under **Settings → Pages**. Pushes to `main` trigger the **Check and deploy portfolio** workflow. You can also select **Run workflow** on `main` from the Actions tab. The workflow installs locked dependencies, runs lint and Vitest, builds and deploys only `dist/`.
