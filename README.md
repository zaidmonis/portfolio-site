# Mohammad Zaid | Portfolio

Personal portfolio featuring backend engineering, manufacturing systems, developer tooling and AI-assisted workflows. Built with TypeScript, Vite and Canvas.

## Development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Edit project data in `src/data.ts`, page templates in `src/main.ts`, and styles in `src/style.css`. The portrait renderer lives in `src/portrait.ts`. Local font files and their licenses are in `public/`.

## Verification

```sh
npm run lint
npm run build
npm run preview
```

Run `npm test` in a second terminal with Google Chrome installed. The suite checks the twelve pages, navigation, responsive layouts, interactive controls and portrait animation.

## Publishing

The Pages workflow runs on pushes to main and can also be started from GitHub Actions. It installs locked dependencies, runs lint and TypeScript checks, builds the site and deploys only `dist/`. The build uses the base path from GitHub Pages. For a local subdirectory build and preview, set `PAGES_BASE_PATH=/portfolio-site` for both commands and `BASE_URL=http://localhost:4173/portfolio-site` for the tests.

The static export creates a directory index for each page, including the five project case studies. Direct links work without a server-side router.
