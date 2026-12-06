import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { mediumLoader } from './loaders/medium';
import { instagramLoader } from './loaders/instagram';
import { MEDIUM } from './consts';
import { STUDY_NAMES, TOOL_NAMES } from './data/tags';

const unique = (list: string[]) => new Set(list).size === list.length;

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      /** Main study: at least one of the names in STUDIES (src/data/tags.ts). */
      study: z
        .array(z.enum(STUDY_NAMES))
        .min(1, 'Give the project at least one study tag')
        .refine(unique, 'A study tag is listed twice'),
      /** Tools: 1 to 4 of the names in TOOLS (src/data/tags.ts). */
      tools: z
        .array(z.enum(TOOL_NAMES))
        .min(1, 'Give the project at least one tool tag')
        .max(4, 'A project has at most 4 tool tags')
        .refine(unique, 'A tool tag is listed twice'),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      /** Shown in the "Featured Project" section on the home page. */
      featured: z.boolean().default(false),
      repo: z.url().optional(),
      demo: z.url().optional(),
      /** Drafts are visible in `npm run dev` but never built for production. */
      draft: z.boolean().default(false),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      pubDate: z.coerce.date(),
      updatedDate: z.coerce.date().optional(),
      category: z.string().default('General'),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

/** Stories from Medium, fetched from the RSS feed at build time. */
const medium = defineCollection({
  loader: mediumLoader(MEDIUM.username),
  schema: z.object({
    title: z.string(),
    url: z.url({ protocol: /^https$/ }),
    pubDate: z.coerce.date(),
    summary: z.string(),
    cover: z.url({ protocol: /^https$/ }).optional(),
    tags: z.array(z.string()).default([]),
    minutes: z.number(),
    /** The story's address on this site, /blog/<slug>/. */
    slug: z.string().regex(/^[a-z0-9-]+$/),
    /** The first minute of the story, shown on its page here. */
    preview: z
      .array(
        z.union([
          z.object({ type: z.enum(['p', 'h', 'quote', 'pre']), text: z.string() }),
          z.object({ type: z.enum(['ul', 'ol']), items: z.array(z.string()) }),
        ]),
      )
      .default([]),
  }),
});

/** Newest Instagram posts, fetched at build time when INSTAGRAM_ACCESS_TOKEN is set. */
const instagram = defineCollection({
  loader: instagramLoader(6),
  schema: z.object({
    url: z.url({ protocol: /^https$/ }),
    /** Path under public/, e.g. instagram/123.jpg */
    image: z.string(),
    caption: z.string(),
    date: z.coerce.date(),
    video: z.boolean(),
  }),
});

export const collections = { projects, blog, medium, instagram };
