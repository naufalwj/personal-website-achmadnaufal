import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` and `base` if you move to a custom domain (then base: '/').
export default defineConfig({
  site: 'https://naufalwj.github.io',
  base: '/personal-website-achmadnaufal',
  integrations: [sitemap()],
});
