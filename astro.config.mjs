// @ts-check
import { defineConfig } from 'astro/config';

// Deployed as a GitHub Pages *project* site, so every URL lives under the
// repository name. Internal links go through `url()` in src/utils/url.ts.
// Fonts (Source Serif 4, Libre Franklin) load from Google Fonts in BaseLayout.
export default defineConfig({
  site: 'https://naufalwj.github.io',
  base: '/personal-website-achmadnaufal/',
  trailingSlash: 'always',
});
