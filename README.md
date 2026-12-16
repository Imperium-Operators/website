# Imperium

A static Next.js website for Imperium’s product, institutional approach, and research.

## Run locally

Use Node.js 20.9 or newer and npm. On Windows PowerShell, use `npm.cmd` and `npx.cmd` if script execution is restricted.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Build and test

```sh
npm run typecheck
npm run lint
npm run build
npx playwright install chromium
npm test
```

The production build writes static files to `out/`. Configure the eventual host to serve directory index files and return `404.html` with status 404 for missing paths. Set `SITE_URL` to the verified public origin at build time to populate the sitemap and emit absolute canonical and social image URLs. Until then, the sitemap contains no entries.

Playwright starts a local development server by default. Set `PLAYWRIGHT_CHANNEL=chrome` to use installed Chrome, `PLAYWRIGHT_BASE_URL` to test an already running server, or `CAPTURE_SCREENSHOTS=1` to retain captures under `test-results/playwright`.

## Maintain the site

- Add public entries in `content/research.ts`. Give each entry a unique slug, a type that reflects its status, a short abstract, themes, sections, and any related slugs. The index, article route, and sitemap pick up the entry. Update the route inventory in `tests/site.spec.ts`.
- Adjust colors, spacing, type, and breakpoints in `app/globals.css`. The site self-hosts Inter under the SIL Open Font License and uses system Georgia for editorial display type. The optimized Glass prototype illustrations are in `assets/`. Product and research diagrams live in `components/product-field.tsx` and `components/figures.tsx`.
- Regenerate `public/social-preview.png` with `node scripts/social-preview.mjs` after installing a Playwright browser. Set `PLAYWRIGHT_CHANNEL=chrome` to use Chrome already installed on your computer.

## Review

The reference review covered FLORA’s visual storytelling, PROD’s restraint, Anthropic’s editorial hierarchy, Notion’s plain-language explanations, and Flapping Airplanes’ use of one distinctive illustration. [FLORA](https://flora.ai/ivy), [PROD](https://www.prod.so/), [Anthropic](https://www.anthropic.com/), [Notion](https://www.notion.com/), [Flapping Airplanes](https://flappingairplanes.com/).

Playwright covers the eleven content routes, unknown routes, discovery assets, navigation, keyboard access, unexpected browser errors, and automated WCAG A/AA checks. Responsive checks cover 390 × 844, 768 × 1024, 1024 × 768, 1440 × 900, and 1920 × 1080. Browser testing used Chromium through installed Chrome. Automated accessibility results cover the rules that axe can test.
