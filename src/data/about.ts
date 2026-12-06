import type { ImageMetadata } from 'astro';
// Company and school logos as one-colour masks (trimmed, transparent): the page paints
// them in the text colour, so they follow light and dark mode.
import novelship from '../assets/logos/novelship-mono.png';
import asetku from '../assets/logos/asetku-mono.png';
import ruangguru from '../assets/logos/ruangguru-mono.png';
import hacktiv8 from '../assets/logos/hacktiv8-mono.png';
import um from '../assets/logos/um-mono.png';

// About-page data. Descriptions are lorem ipsum placeholders for now; names,
// roles, dates and tools are real.

export const techStack: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'R'] },
  {
    group: 'Databases & Cloud',
    items: ['PostgreSQL', 'MySQL', 'Microsoft Azure', 'Amazon S3'],
  },
  {
    group: 'Platforms & Analytics',
    items: [
      'Google BigQuery',
      'GCP',
      'Google Merchant Center',
      'Google Search Console',
      'Google Firebase',
      'Google Ads',
      'Meta Ads',
      'Zendesk',
      'Mixpanel',
      'Algolia',
    ],
  },
  {
    group: 'BI & Visualization',
    items: [
      'Tableau',
      'Google Analytics',
      'Power BI',
      'Google Looker Studio',
      'Metabase',
      'Spreadsheets',
      'Excel',
    ],
  },
  {
    group: 'Data & Workflow Tools',
    items: ['PySpark', 'GitHub', 'Heroku', 'Confluence', 'Jira', 'Airtable'],
  },
];

export interface Experience {
  role: string;
  company: string;
  period: string;
  /** A one-colour mask: only its alpha channel is used. */
  logo: ImageMetadata;
  logoAlt: string;
  points: string[];
}

export const experience: Experience[] = [
  {
    role: 'Data Analyst',
    company: 'Novelship',
    period: '2022 – Present',
    logo: novelship,
    logoAlt: 'Novelship logo',
    points: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.',
    ],
  },
  {
    role: 'Junior Data Scientist',
    company: 'AsetKu',
    period: '2021 – 2022',
    logo: asetku,
    logoAlt: 'AsetKu logo',
    points: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.',
    ],
  },
  {
    role: 'Master Teacher Mathematics',
    company: 'Ruang Guru',
    period: '2021',
    logo: ruangguru,
    logoAlt: 'Ruangguru logo',
    points: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
    ],
  },
];

export interface Education {
  school: string;
  year: string;
  credential: string;
  logo: ImageMetadata;
  logoAlt: string;
  description: string;
  finalProject: string;
}

export const education: Education[] = [
  {
    school: 'Hacktiv8',
    year: '2021',
    credential: 'Bootcamp | Data Science | GPA: 94.21',
    logo: hacktiv8,
    logoAlt: 'Hacktiv8 logo',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam.',
    finalProject: 'Quis nostrud exercitation ullamco laboris nisi ut aliquip',
  },
  {
    school: 'Universitas Negeri Malang',
    year: '2017',
    credential: 'Bachelor of Science (BS) | Mathematics | GPA: 3.59',
    logo: um,
    logoAlt: 'Universitas Negeri Malang logo',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam.',
    finalProject: 'Quis nostrud exercitation ullamco laboris nisi ut aliquip',
  },
];
