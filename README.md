# Personal website

Karl Tassenberg’s engineering and research portfolio for [GitHub Pages](https://ktassenberg.github.io/gh-pages/). Built with Vite, React, TypeScript and Mantine. The built site is static and self-contained.

## Run locally

Use Node.js 24 and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the address printed by Vite, normally <http://localhost:5173/gh-pages/>.

## Check the production site

```sh
pnpm lint
pnpm build
pnpm test
pnpm preview
```

Playwright starts a temporary preview on port 4173. Stop any other preview on that port before testing. Tests use Google Chrome if installed at its standard Linux path. Otherwise, run `pnpm exec playwright install chromium` once or set `PLAYWRIGHT_CHANNEL=chrome` to use an existing Chrome installation. The tests check navigation, project filters, keyboard interaction, CV download, responsive layout and automated accessibility rules. Screenshots are saved under `test-results/`.

## Update the portfolio

- Edit `src/portfolio.ts` for projects, publications, skills, experience, education and contact links. Each project can reference a publication by its key. Project illustrations are decorative and do not represent measurement data.
- Edit the introduction and section layout in `src/App.tsx`. Update the title and sharing metadata in `index.html` if the role or domain changes.
- Run `pnpm portrait /path/to/photo.png` to regenerate the optimised portrait and social preview with Sharp. Include the resulting images in the repo.
- To refresh the download, work from a temporary copy of the general CV sources. In the copy, keep only the email link in `shared/personal_details.tex`’s `\contactline` definition and preserve `\researchlink`. Compile the general PDF twice with pdflatex. Check the text with `pdftotext` and the link annotations with `pdfinfo -url` before replacing `public/Karl_Tassenberg_CV.pdf`. Both the number and its telephone link must be absent. Keep the private sources outside this repository.

## Publish manually

After the workflow is on the default branch, choose **GitHub Actions** as the source under **Settings → Pages**. Under **Actions → Deploy portfolio to GitHub Pages**, select **Run workflow** on the intended branch. The workflow installs locked dependencies, lints, builds and deploys only `dist/`. Pushing changes alone does not publish the site.

The Vite base is `/gh-pages/`. If moving to another repository or a custom domain, update the base, the absolute sharing URLs and the preview URL in the Playwright configuration.
