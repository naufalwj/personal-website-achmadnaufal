# personal-website-achmadnaufal

Personal site built with [Astro](https://astro.build), deployed to GitHub Pages on every push to `main`.

Live: https://naufalwj.github.io/personal-website-achmadnaufal/

## Add content
- **Project:** add a `.md` file to `src/content/projects/` (copy `example-project.md`). Set `featured: true` to show it on the home page.
- **Blog post:** add a `.md` file to `src/content/blog/` (copy `hello-world.md`).
- Hide anything with `draft: true`.

You can add or edit these files straight from GitHub's web editor — the site redeploys automatically.

## Edit pages
- Home: `src/pages/index.astro`
- About (experience, education, tech stack): `src/pages/about.astro`
- Contact links: `SITE` in `src/lib.ts`
- Photo: `public/images/naufal.webp`

## Run locally
```
npm install
npm run dev
```
