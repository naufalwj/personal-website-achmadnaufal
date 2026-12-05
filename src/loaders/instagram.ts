import type { Loader } from 'astro/loaders';
import { mkdir, writeFile } from 'node:fs/promises';

/** Downloaded post images. Served from the site, so Instagram's expiring CDN links never reach the page. */
const IMG_DIR = new URL('../../public/instagram/', import.meta.url);
const API = 'https://graph.instagram.com';
const FIELDS = 'id,caption,media_type,media_url,thumbnail_url,permalink,timestamp';

/**
 * Content loader for your newest Instagram posts, through the Instagram API with
 * Instagram Login (needs a professional account: Creator or Business).
 *
 * Runs at build time with the long-lived token in INSTAGRAM_ACCESS_TOKEN (a GitHub
 * Actions secret in CI, .env locally). Without a token, or when Instagram fails,
 * the collection stays empty and the home page hides its Instagram section.
 *
 * Every build also refreshes the token, which pushes its 60-day expiry forward,
 * so the daily rebuild keeps it alive.
 */
export function instagramLoader(limit = 6): Loader {
  return {
    name: 'instagram-feed',
    load: async ({ store, logger, parseData, generateDigest }) => {
      const token = process.env.INSTAGRAM_ACCESS_TOKEN ?? import.meta.env.INSTAGRAM_ACCESS_TOKEN;
      store.clear();
      if (!token) {
        logger.info('INSTAGRAM_ACCESS_TOKEN not set; skipping Instagram posts');
        return;
      }

      await refresh(token, logger);

      let posts: Media[];
      try {
        const res = await fetch(`${API}/me/media?fields=${FIELDS}&limit=${limit}&access_token=${encodeURIComponent(token)}`);
        const body = (await res.json()) as { data?: Media[]; error?: { message: string } };
        if (!res.ok || !body.data) throw new Error(body.error?.message ?? `HTTP ${res.status}`);
        posts = body.data;
      } catch (err) {
        logger.warn(`Could not fetch Instagram posts (${(err as Error).message})`);
        return;
      }

      await mkdir(IMG_DIR, { recursive: true });
      for (const post of posts) {
        const permalink = httpsUrl(post.permalink);
        const src = httpsUrl(post.media_type === 'VIDEO' ? post.thumbnail_url : post.media_url);
        if (!permalink || !src || !/^\d+$/.test(post.id)) continue;

        const file = `${post.id}.jpg`;
        try {
          const img = await fetch(src);
          if (!img.ok) throw new Error(`HTTP ${img.status}`);
          await writeFile(new URL(file, IMG_DIR), Buffer.from(await img.arrayBuffer()));
        } catch (err) {
          logger.warn(`Could not download the image for post ${post.id} (${(err as Error).message})`);
          continue;
        }

        const caption = (post.caption ?? '').replace(/\s+/g, ' ').trim();
        const raw = {
          url: permalink,
          image: `instagram/${file}`,
          caption: clip(caption),
          date: post.timestamp,
          video: post.media_type === 'VIDEO',
        };
        const data = await parseData({ id: post.id, data: raw });
        store.set({ id: post.id, data, digest: generateDigest(data) });
      }
      logger.info(`Loaded ${store.keys().length} Instagram posts`);
    },
  };
}

interface Media {
  id: string;
  caption?: string;
  media_type: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
  timestamp: string;
}

/** Extend the long-lived token's life. Instagram allows this once the token is a day old. */
async function refresh(token: string, logger: { info(m: string): void; warn(m: string): void }) {
  try {
    const res = await fetch(`${API}/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`);
    const body = (await res.json()) as { expires_in?: number; error?: { message: string } };
    if (!res.ok) throw new Error(body.error?.message ?? `HTTP ${res.status}`);
    if (body.expires_in) logger.info(`Instagram token refreshed; valid for ${Math.round(body.expires_in / 86400)} more days`);
  } catch (err) {
    logger.warn(`Could not refresh the Instagram token (${(err as Error).message})`);
  }
}

function clip(s: string, max = 140): string {
  if (s.length <= max) return s;
  const cut = s.lastIndexOf(' ', max);
  return s.slice(0, cut > 0 ? cut : max).replace(/[,;:.\s]+$/, '') + '…';
}

/** Only https links are used: anything else is dropped. */
function httpsUrl(value: string | undefined): string | undefined {
  if (!value) return undefined;
  try {
    return new URL(value).protocol === 'https:' ? value : undefined;
  } catch {
    return undefined;
  }
}
