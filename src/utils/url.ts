const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/**
 * Prefix an internal path with the configured base path
 * (`/personal-website-achmadnaufal`) so links work on GitHub Pages.
 * External URLs, `mailto:` links and in-page anchors are returned untouched.
 */
export function url(path = '/'): string {
  if (/^([a-z]+:|#)/i.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${base}${clean}`;
}

/** True when `current` (Astro.url.pathname) is inside the section `path`. */
export function isActive(current: string, path: string): boolean {
  const target = url(path);
  if (path === '/') return current === target || current === `${target}index.html`;
  return current.startsWith(target);
}
