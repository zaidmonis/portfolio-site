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

Every push to `main` runs [Publish portfolio](https://github.com/zaidmonis/portfolio-site/actions/workflows/pages.yml) and deploys the successful build to [mzaid.dev](https://mzaid.dev/). This repository owns the custom domain. No second workflow is needed. To roll back, revert the relevant change on main and push.

The workflow installs locked dependencies, runs lint and TypeScript checks, builds the site and uploads only `dist/`. Keep the production base path at the domain root.

The static export creates directory indexes for all portfolio pages. It redirects the previous portfolio URLs, preserves the older section links, and forwards the three former project paths to their GitHub Pages sites. The résumé is served from `public/Resume.pdf`.
