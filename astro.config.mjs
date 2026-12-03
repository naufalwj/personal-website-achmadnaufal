// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

// Deployed as a GitHub Pages *project* site, so every URL lives under the
// repository name. Internal links go through `url()` in src/utils/url.ts.
export default defineConfig({
  site: 'https://naufalwj.github.io',
  base: '/personal-website-achmadnaufal/',
  trailingSlash: 'always',
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Roboto',
      cssVariable: '--font-roboto',
      weights: ['400', '600', '700'],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
