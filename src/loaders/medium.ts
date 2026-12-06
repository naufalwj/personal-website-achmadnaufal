import type { Loader } from 'astro/loaders';
import { readFile, writeFile } from 'node:fs/promises';

/** Last good copy of the feed, committed so a build never ships an empty blog. */
const SNAPSHOT = new URL('../data/medium-feed.xml', import.meta.url);

/**
 * Content loader for a Medium author's RSS feed (newest 10 stories).
 * Runs at build time, so the deployed site is static; the scheduled deploy
 * workflow rebuilds daily to pick up new stories.
 *
 * Every good fetch is saved to src/data/medium-feed.xml. When Medium can't be
 * reached (offline, or it refuses the build server) the build uses that saved
 * copy instead, so the blog never goes empty.
 */
export function mediumLoader(username: string): Loader {
  const feed = `https://medium.com/feed/@${username}`;
  return {
    name: 'medium-feed',
    load: async ({ store, logger, parseData, generateDigest }) => {
      let xml: string;
      try {
        const res = await fetch(feed, { headers: { accept: 'application/rss+xml, text/xml' } });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        xml = await res.text();
        if (!xml.includes('<rss')) throw new Error('not an RSS feed');
        await writeFile(SNAPSHOT, xml).catch(() => {});
      } catch (err) {
        logger.warn(`Could not fetch ${feed} (${(err as Error).message}); using the saved copy`);
        try {
          xml = await readFile(SNAPSHOT, 'utf8');
        } catch {
          logger.warn('No saved copy of the Medium feed yet');
          return;
        }
      }

      store.clear();
      for (const item of xml.split('<item>').slice(1)) {
        const raw = parseItem(item);
        if (!raw) continue;
        const data = await parseData({ id: raw.id, data: raw });
        store.set({ id: raw.id, data, digest: generateDigest(data) });
      }
      logger.info(`Loaded ${store.keys().length} Medium stories`);
    },
  };
}

function tag(xml: string, name: string): string | undefined {
  const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? unwrap(m[1]) : undefined;
}

function unwrap(s: string): string {
  return s.replace(/^\s*<!\[CDATA\[/, '').replace(/\]\]>\s*$/, '').trim();
}

const ENTITIES: Record<string, string> = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
function decode(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|\w+);/gi, (m, e: string) => {
    if (e[0] === '#') {
      const code = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : m;
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}

function text(html: string): string {
  return decode(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

function clip(s: string, max = 180): string {
  if (s.length <= max) return s;
  return s.slice(0, s.lastIndexOf(' ', max)).replace(/[,;:.\s]+$/, '') + '…';
}

/** Only https links reach the page: a javascript: or data: URL in the feed is dropped. */
function httpsUrl(value: string | undefined): string | undefined {
  if (!value) return undefined;
  try {
    return new URL(value).protocol === 'https:' ? value : undefined;
  } catch {
    return undefined;
  }
}

/** One block of a story's opening, as plain text (the page escapes it). */
export type PreviewBlock =
  | { type: 'p' | 'h' | 'quote' | 'pre'; text: string }
  | { type: 'ul' | 'ol'; items: string[] };

/** Words read in a minute; the same rate as the reading-time estimate. */
const WORDS_PER_MINUTE = 220;

/**
 * The first minute of a story: whole blocks from the top until about 220
 * words, so a paragraph is never cut mid-sentence. Text only, inline links and
 * formatting dropped; pictures are skipped (the cover is shown above).
 */
function preview(body: string, skipSubtitle: boolean): PreviewBlock[] {
  const blocks: PreviewBlock[] = [];
  let words = 0;
  const count = (s: string) => s.split(/\s+/).filter(Boolean).length;
  const re = /<(p|h3|h4|blockquote|pre|ul|ol)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/g;
  let first = true;
  for (const [, tagName, inner] of body.matchAll(re)) {
    if (first && skipSubtitle && (tagName === 'h3' || tagName === 'h4')) {
      first = false;
      continue;
    }
    first = false;
    let block: PreviewBlock;
    if (tagName === 'ul' || tagName === 'ol') {
      const items = [...inner.matchAll(/<li(?:\s[^>]*)?>([\s\S]*?)<\/li>/g)].map((m) => text(m[1])).filter(Boolean);
      if (!items.length) continue;
      block = { type: tagName, items };
      words += count(items.join(' '));
    } else if (tagName === 'pre') {
      const code = decode(inner.replace(/<br\s*\/?>/g, '\n').replace(/<[^>]+>/g, '')).replace(/\n{3,}/g, '\n\n').trim();
      if (!code) continue;
      block = { type: 'pre', text: code };
      words += count(code);
    } else {
      const t = text(inner);
      if (!t) continue;
      block = { type: tagName === 'p' ? 'p' : tagName === 'blockquote' ? 'quote' : 'h', text: t };
      words += count(t);
    }
    blocks.push(block);
    if (words >= WORDS_PER_MINUTE) break;
  }
  // Never end the preview on a heading with nothing under it.
  while (blocks.length && blocks[blocks.length - 1].type === 'h') blocks.pop();
  return blocks;
}

function parseItem(item: string) {
  const title = tag(item, 'title');
  const link = httpsUrl(tag(item, 'link'));
  const pubDate = tag(item, 'pubDate');
  if (!title || !link || !pubDate) return undefined;

  const body = tag(item, 'content:encoded') ?? '';
  // Medium puts a story's subtitle first, as an <h3>/<h4>; that is the summary.
  // Without one, use the opening paragraph.
  const subtitle = body.match(/^\s*<h[34][^>]*>([\s\S]*?)<\/h[34]>/);
  const firstP = body.match(/<p[^>]*>([\s\S]*?)<\/p>/);
  const summary = clip(text(subtitle?.[1] ?? firstP?.[1] ?? ''));

  const img = body.match(/<img[^>]+src="([^"]+)"/);
  const guid = tag(item, 'guid') ?? link;
  const id = guid.split('/').pop() || guid;
  const categories = [...item.matchAll(/<category>([\s\S]*?)<\/category>/g)].map((m) => unwrap(m[1]));
  const words = text(body).split(' ').filter(Boolean).length;
  const url = link.split('?')[0];
  // The page's address on this site: the story's own Medium slug.
  const last = new URL(url).pathname.split('/').filter(Boolean).pop() ?? id;
  const slug = last.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '') || id;

  return {
    id,
    slug,
    title: decode(title),
    url,
    pubDate,
    summary,
    cover: httpsUrl(img?.[1]),
    tags: categories,
    minutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
    preview: preview(body, Boolean(subtitle)),
  };
}
