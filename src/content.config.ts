import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { mediumLoader } from './loaders/medium';
import { instagramLoader } from './loaders/instagram';
import { MEDIUM } from './consts';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      tags: z.array(z.string()).default([]),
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
