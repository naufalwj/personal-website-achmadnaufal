# personal-website-achmadnaufal

Personal site of Achmad Naufal Wijaya J, built with [Astro](https://astro.build) from the
Figma design and deployed to GitHub Pages:

**https://naufalwj.github.io/personal-website-achmadnaufal/**

## Develop

Requires Node.js 22.23 or newer (see `engines` in `package.json`).

```sh
npm install
npm run dev      # http://localhost:4321/personal-website-achmadnaufal/
npm run check    # type-check .astro / .ts files
npm run build    # production build into dist/
npm run preview  # serve dist/ locally
```

## Content

Projects and blog posts are Markdown files with typed frontmatter (see
`src/content.config.ts`).

| Collection | Folder                  | Required frontmatter                          |
| ---------- | ----------------------- | --------------------------------------------- |
| Projects   | `src/content/projects/` | `title`, `summary`, `date`                    |
| Blog       | `src/content/blog/`     | `title`, `description`, `pubDate`             |

Optional fields: `tags`, `featured` (projects shown on the home page), `repo`, `demo`
(projects); `category`, `updatedDate` (blog); `cover` + `coverAlt` (both — put the image
next to the `.md` file and reference it as `./image.jpg`); `draft` (both).

Entries with `draft: true` appear in `npm run dev` but are never built for production.
Without a `cover`, cards show a typographic placeholder.

About-page content (tech stack, experience, education) lives in `src/data/about.ts`;
contact details and navigation in `src/consts.ts`.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which builds the site and
publishes it to GitHub Pages. One-time setup: **Settings → Pages → Build and deployment →
Source: GitHub Actions**.

The site lives under the `/personal-website-achmadnaufal/` base path (`astro.config.mjs`).
Use the `url()` helper from `src/utils/url.ts` for internal links so they keep working.
