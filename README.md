# Personal website

Karl Tassenberg’s engineering and research portfolio for [GitHub Pages](https://ktassenberg.github.io/gh-pages/). Built with Vite, React, TypeScript and Mantine. The site builds two static pages. The homepage features public repositories and `/gh-pages/cv/` holds the detailed CV.

## Run locally

Use Node.js 24 and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the address printed by Vite, normally <http://localhost:5173/gh-pages/>.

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

The three Playwright tests in `tests/` cover desktop keyboard focus, mobile anchor navigation and the real PDF download under the GitHub Pages path. The layout checks reuse each page across viewport sizes and run axe accessibility scans on desktop, mobile and the project dialog. Screenshots are saved under `test-results/`.

Playwright starts a temporary preview on port 4173. Stop any other preview on that port before running the suite. Tests use Google Chrome if installed at its standard Linux path. Otherwise, run `pnpm exec playwright install chromium` once or set `PLAYWRIGHT_CHANNEL=chrome` to use an existing Chrome installation.

## Update the portfolio

- Edit `src/portfolio.ts` for the homepage repository list (`personalProjects`), CV projects, publications, skills, experience, education and contact links. Each project can reference a publication by its key. Project illustrations are decorative and do not represent measurement data.
- Edit the introduction and section layout in `src/App.tsx`. Update the title and sharing metadata in the homepage and CV HTML files if the role or domain changes.
- Run `pnpm portrait /path/to/photo.png` to regenerate the optimised portrait and social preview with Sharp. Include the resulting images in the repo.
- To refresh the download, work from a temporary copy of the general CV sources. In the copy, keep only the email link in `shared/personal_details.tex`’s `\contactline` definition and preserve `\researchlink`. Compile the general PDF twice with pdflatex. Check the text with `pdftotext` and the link annotations with `pdfinfo -url` before replacing `public/Karl_Tassenberg_CV.pdf`. Both the number and its telephone link must be absent. Keep the private sources outside this repository.

## Publish manually

After the workflow is on the default branch, choose **GitHub Actions** as the source under **Settings → Pages**. Under **Actions → Deploy portfolio to GitHub Pages**, select **Run workflow** on the intended branch. The workflow installs locked dependencies, runs lint and Vitest, builds and deploys only `dist/`. Pushing changes alone does not publish the site.

The Vite base is `/gh-pages/`. If moving to another repository or a custom domain, update the base, the absolute sharing URLs and the preview URL in the Playwright configuration.
