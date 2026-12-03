// @ts-check
import { defineConfig } from 'astro/config';

// Deployed as a GitHub Pages *project* site, so every URL lives under the
// repository name. Internal links go through `url()` in src/utils/url.ts.
// Fonts (Source Serif 4, Libre Franklin) load from Google Fonts in BaseLayout.
export default defineConfig({
  site: 'https://naufalwj.github.io',
  base: '/personal-website-achmadnaufal/',
  trailingSlash: 'always',

  // Content-Security-Policy, written by Astro as a <meta> tag on every page.
  // Scripts: only this site's files and the inline scripts Astro hashes at build.
  // GitHub Pages can't send headers, so frame-ancestors (clickjacking) isn't
  // possible here: browsers ignore it in a <meta> tag.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data: https://cdn-images-1.medium.com https://miro.medium.com",
        "font-src 'self' https://fonts.gstatic.com",
        "connect-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      scriptDirective: {
        resources: ["'self'"],
      },
      // Style attributes carry design tokens (style="--cols:4"), and the kit sets
      // styles from script, so inline styles stay allowed. Styles can't run code.
      styleDirective: {
        resources: ["'self'", 'https://fonts.googleapis.com', "'unsafe-inline'"],
      },
    },
  },
});
