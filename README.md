# Personal website

Karl Tassenberg’s engineering and research portfolio for [GitHub Pages](https://ktassenberg.github.io/). Built with Vite, React, TypeScript and Mantine. The homepage features public repositories, `/cv/` holds the detailed CV and `/denmap/` presents the DenMap case study. Each page has a static HTML entry for direct links and sharing previews. React Router handles navigation between them in the browser.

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
- Edit `src/pages/denmap/DenMapCaseStudy.tsx` for the case study. The sample map and comparison reproduce figures 10 and 11 from [Nenchev et al. (2020)](https://doi.org/10.3390/jimaging6040019), © 2020 the authors, under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Both were extracted from the published PDF without changing the figure content. Keep their captions and credits with the images.
- Edit the homepage in `src/pages/home/` and the CV in `src/pages/cv/`. The shared header and footer are in `src/App.tsx`. Update the title and sharing metadata in all three HTML files if the role or domain changes.
- Run `pnpm portrait /path/to/photo.png` to regenerate the optimised portrait and social preview with Sharp. Include the resulting images in the repo.
- To refresh the download, work from a temporary copy of the general CV sources. In the copy, keep only the email link in `shared/personal_details.tex`’s `\contactline` definition and preserve `\researchlink`. Compile the general PDF twice with pdflatex. Check the text with `pdftotext` and the link annotations with `pdfinfo -url` before replacing `public/Karl_Tassenberg_CV.pdf`. Both the number and its telephone link must be absent. Keep the private sources outside this repository.

## Publish manually

The Vite base is `/`. To publish at `https://ktassenberg.github.io/`, use the [GitHub Pages user site](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) repository `ktassenberg.github.io`. The default project URL for the `gh-pages` repository serves the site under a subdirectory, where root-relative asset paths would break. For a custom domain served at its root, update the absolute sharing URLs in all three HTML files.

After the workflow is on the default branch, choose **GitHub Actions** as the source under **Settings → Pages**. Under **Actions → Deploy portfolio to GitHub Pages**, select **Run workflow** on the intended branch. The workflow installs locked dependencies, runs lint and Vitest, builds and deploys only `dist/`. Pushing changes alone does not publish the site.
