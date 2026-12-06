export const SITE = {
  name: 'Achmad Naufal Wijaya J',
  shortName: 'Naufal',
  title: 'Achmad Naufal — Data Analytics & BI Engineer',
  description:
    'Data analyst & visualization expert helping turn complex data into clarity, strategy, and business-driving insights.',
};

export const CONTACT = {
  email: 'achmadnaufal123@gmail.com',
  linkedin: {
    label: 'linkedin.com/in/achmadnaufalwj',
    href: 'https://www.linkedin.com/in/achmadnaufalwj/',
  },
};

export const MEDIUM = {
  username: 'anaufalwj',
  href: 'https://medium.com/@anaufalwj',
};

/**
 * Instagram. Posts come from the Instagram API at build time (src/loaders/instagram.ts)
 * when the INSTAGRAM_ACCESS_TOKEN secret is set. Put your handle here (without @)
 * to show an Instagram link on the About page and the @handle on the home page.
 */
export const INSTAGRAM = {
  username: 'data.bullet',
};

export const GITHUB = {
  username: 'naufalwj',
  href: 'https://github.com/naufalwj',
};

/** Profiles listed on the About page, in this order. */
export const SOCIALS: { name: 'GitHub' | 'LinkedIn' | 'Medium' | 'Instagram'; href: string }[] = [
  { name: 'GitHub', href: GITHUB.href },
  { name: 'LinkedIn', href: CONTACT.linkedin.href },
  { name: 'Medium', href: MEDIUM.href },
  ...(INSTAGRAM.username
    ? [{ name: 'Instagram' as const, href: `https://www.instagram.com/${INSTAGRAM.username}/` }]
    : []),
];

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Blog', href: '/blog/' },
];
