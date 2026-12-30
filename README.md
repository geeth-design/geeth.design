# geeth.design

The website of Geeth Design, the design studio in the browser: one canvas for posters, cards, documents,
presentations, websites and live apps, team boards, games, and precise CAD drawings, with an AI partner and live teamwork.
Its pages are made ahead of time and served by GitHub Pages:

- **Home** (`/`): a house that goes from plan to flight as you scroll, the video tools, the twelve workspaces, the canvas,
  websites and precise CAD up close, devices, how it works, what is coming next, the blog and the company.
- **Features** (`/features/`): every feature, in parts, each with its own address (`/features/#cad`), and what is coming next.
- **Company** (`/company/`): GEETH, its address and its four websites.
- **Blog** (`/blog/` and `/blog/<slug>/`).

What the website says the studio does is in the studio's code. What is not built yet is only under **Coming next**
(`COMING` in `src/app/pages/feature-list.ts`), and is said to be coming.

It uses [Geeth Theme](https://github.com/geeth-core/theme) (`@geeth.io/theme`) for its colors, type and the theme menu in the top right, and starts in the studio's own look, Calmdraft.

## Working on it

```sh
npm install      # needs an npm token that can read @geeth.io/theme (it is private)
npm start        # http://localhost:4200, reloads on every change
npm run build    # the finished website, in dist/website/browser
npm test         # looks at the finished website: run it after npm run build
```

| Where | What |
|---|---|
| `src/app/pages/feature-list.ts` | The workspaces, every feature and what is coming next. Change the studio, change this. |
| `src/app/pages/home.ts` | The home page and its drawings |
| `src/app/pages/features.ts` | The features page |
| `src/app/blog/posts.ts` | The blog posts. Add one here; its page, sitemap, feed and llms files follow. |
| `src/app/company.ts` | The company, its address and its websites |
| `src/app/parts/scene.ts`, `flight.ts` | The house drawn in 3D on the home page, and how scrolling flies it |
| `src/app/parts/fly.ts` | Parts that fly in from depth (CSS scroll-driven animation, with a fallback) |
| `src/app/parts/mark.ts`, `public/favicon.svg`, `public/logo.svg` | The mark |
| `src/app/parts/icons.ts` | The website's own icons |
| `src/styles.css` | The website's styles, all from the theme's tokens (`--g-*`) |
| `tools/` | `seo.ts` writes robots.txt, sitemap.xml, the feed and the llms files; `licences.ts` writes licences.txt; `online.ts` gets it ready for GitHub Pages; `tell.ts` runs the tests on GitHub |
| `tools/film/` | The home page's background film, drawn in code: `node tools/film/make.mjs` (after `npm i --no-save playwright-core`; uses the installed Chrome) renders `public/film/` and plays every file back to check it |

## Search engines and link cards

- Every page has its own title, description, one address (canonical), Open Graph and Twitter cards, and `robots`;
  the 404 page is kept out of search.
- `src/app/about.ts` writes each page's structured data (schema.org: Organization, WebSite, WebApplication,
  BreadcrumbList, BlogPosting).
- `npm run build` writes `robots.txt` (search engines and AI crawlers welcome by name), `sitemap.xml`, `blog/feed.xml`,
  `llms.txt` and `llms-full.txt` (`tools/seo.ts`).
- Crawlers read robots.txt and llms.txt only at the root of a host. While the website is in a github.io folder, submit
  the sitemap in Google Search Console and Bing Webmaster Tools; a domain of its own puts these files at the root.
- `public/og.png` (1200 × 630) is the picture of a shared link;
  `icon-32.png`, `icon-180.png` (home screen) and `icon-512.png`.
- The pages are written for `https://geeth-design.github.io/geeth.design`. `npm run online` swaps in the real address
  (`SITE`), which the workflow takes from GitHub Pages. (geeth.design leads to the studio today.)
- `npm test` checks all of it.

## The mark

A **G drawn as a floor plan**: the letter is a wall, the bar of the G goes into the room, and a door
in the studio's blue opens on the right, with its swing drawn the way a plan draws one. It works
from 16 pixels up and on light and dark.

- `public/favicon.svg`: the mark alone, 32 × 32.
- `public/logo.svg`: the mark with the name.
- In the website: `<gd-mark [size]="32" />`.

## Putting it online

`.github/workflows/website.yml` builds, tests and publishes `main` with GitHub Pages; `check.yml` builds and tests every other branch.

1. In the repository's **Settings → Pages**, set **Source** to **GitHub Actions**.
2. **Settings → Secrets and variables → Actions → New repository secret**: `NPM_TOKEN`, a read-only
   npm token that can read `@geeth.io/theme`.
3. For the address geeth.design: under **Settings → Pages → Custom domain** enter `geeth.design`, and
   at the domain's DNS add the GitHub Pages records (A records for the bare domain, or a CNAME for `www`).
   The workflow then builds for `/` by itself; without a domain it builds for `/<repository>/`.

## Rights

Copyright 2026 Geeth LLC. All rights reserved. The code, texts, drawings, icons and the mark are
proprietary; see `NOTICE.txt`. The typefaces and npm packages it uses keep their own licences, which
`npm run build` gathers in `licences.txt` on the website.
