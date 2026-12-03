import { getCollection } from 'astro:content';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path with the site base path. */
export const url = (path = '/') => `${base}${path.startsWith('/') ? path : `/${path}`}`;

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/** Rough reading time from raw markdown. */
export const readTime = (body = '') => `${Math.max(1, Math.round(body.split(/\s+/).length / 200))} min read`;

const byDate = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.getTime() - a.data.date.getTime();

export const getProjects = async () =>
  (await getCollection('projects', ({ data }) => !data.draft)).sort(byDate);

export const getPosts = async () =>
  (await getCollection('blog', ({ data }) => !data.draft)).sort(byDate);

export const SITE = {
  name: 'Achmad Naufal Wijaya J',
  title: 'Naufal — Data Analytics & BI Engineer',
  description:
    'Data analyst and analytics engineer helping turn complex data into clarity, strategy, and business-driving insights.',
  email: 'achmadnaufal123@gmail.com',
  linkedin: 'https://www.linkedin.com/in/achmadnaufalwj/',
  github: 'https://github.com/naufalwj',
};
