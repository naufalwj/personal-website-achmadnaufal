import { getCollection, type CollectionEntry } from 'astro:content';

const visible = ({ data }: { data: { draft: boolean } }) => !import.meta.env.PROD || !data.draft;

/** Published projects, newest first (drafts included only in dev). */
export async function getProjects(): Promise<CollectionEntry<'projects'>[]> {
  const entries = await getCollection('projects', visible);
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Published blog posts, newest first (drafts included only in dev). */
export async function getPosts(): Promise<CollectionEntry<'blog'>[]> {
  const entries = await getCollection('blog', visible);
  return entries.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Estimated reading time in minutes, at ~220 words per minute. */
export function readingTime(body: string | undefined): number {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}
