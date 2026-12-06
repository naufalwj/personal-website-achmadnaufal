import type { ImageMetadata } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { STUDY_NAMES, TOOL_NAMES, tagSlug, type TagKind } from '../data/tags';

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

/** One blog card, from a local Markdown post or a Medium story. */
export interface PostCard {
  id: string;
  title: string;
  summary: string;
  date: Date;
  category: string;
  minutes: number;
  href: string;
  /** True for Medium stories: the card opens a one-minute preview here. */
  fromMedium: boolean;
  cover?: ImageMetadata;
  coverUrl?: string;
  coverAlt?: string;
  draft?: boolean;
}

const ACRONYMS = new Set(['sql', 'bi', 'etl', 'ai', 'ml', 'kpi', 'gcp', 'aws']);
/** A Medium tag as a label: "data-analysis" → "Data Analysis". */
export function tagLabel(tag: string | undefined): string {
  if (!tag) return 'Medium';
  return tag
    .split('-')
    .map((w) => (ACRONYMS.has(w) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
    .join(' ');
}

/** Medium stories, newest first. */
export async function getMediumStories(): Promise<CollectionEntry<'medium'>[]> {
  const entries = await getCollection('medium');
  return entries.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Local posts and Medium stories together, newest first. */
export async function getAllPosts(): Promise<PostCard[]> {
  const local: PostCard[] = (await getPosts()).map((p) => ({
    id: p.id,
    title: p.data.title,
    summary: p.data.description,
    date: p.data.pubDate,
    category: p.data.category,
    minutes: readingTime(p.body),
    href: `/blog/${p.id}/`,
    fromMedium: false,
    cover: p.data.cover,
    coverAlt: p.data.coverAlt,
    draft: p.data.draft,
  }));
  const medium: PostCard[] = (await getCollection('medium')).map((s) => ({
    id: s.id,
    title: s.data.title,
    summary: s.data.summary,
    date: s.data.pubDate,
    category: tagLabel(s.data.tags[0]),
    minutes: s.data.minutes,
    href: `/blog/${s.data.slug}/`,
    fromMedium: true,
    coverUrl: s.data.cover,
    coverAlt: '',
  }));
  return [...local, ...medium].sort((a, b) => b.date.valueOf() - a.date.valueOf());
}

/** One tag in use, with how many published projects carry it. */
export interface TagCount {
  name: string;
  slug: string;
  kind: TagKind;
  count: number;
}

/** The study and tool tags that published projects use, in the order of src/data/tags.ts. */
export async function getProjectTags(): Promise<{ study: TagCount[]; tools: TagCount[] }> {
  const projects = await getProjects();
  const count = (names: readonly string[], kind: TagKind, pick: (p: CollectionEntry<'projects'>) => readonly string[]) =>
    names
      .map((name) => ({ name, slug: tagSlug(name), kind, count: projects.filter((p) => pick(p).includes(name)).length }))
      .filter((t) => t.count > 0);
  return {
    study: count(STUDY_NAMES, 'study', (p) => p.data.study),
    tools: count(TOOL_NAMES, 'tool', (p) => p.data.tools),
  };
}
