import type { ImageMetadata } from 'astro';
import novelship from '../assets/logos/novelship.png';
import asetku from '../assets/logos/asetku.png';
import ruangguru from '../assets/logos/ruangguru.png';
import hacktiv8 from '../assets/logos/hacktiv8.png';
import um from '../assets/logos/um.png';

// Content from the Figma "Homepage" page: About - Skill / Experience / Education.

export const techStack: { group: string; items: string[] }[] = [
  { group: 'Languages', items: ['Python', 'SQL', 'R'] },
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
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    ],
  },
  {
    role: 'Junior Data Scientist',
    company: 'AsetKu',
    period: '2021 – 2022',
    logo: asetku,
    logoAlt: 'AsetKu logo',
    points: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    ],
  },
  {
    role: 'Master Teacher Mathematics',
    company: 'Ruang Guru',
    period: '2021',
    logo: ruangguru,
    logoAlt: 'Ruangguru logo',
    points: [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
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
      'Intensive Data Science Bootcamp for 12 weeks. Learned how to build end-to-end data science projects such as Machine Learning (Classification, Regression, Clustering, etc.) and Deep Learning (Computer Vision, NLP, etc.) from scratch.',
    finalProject:
      'Weapon Image Detection with ResNet50 Pretrained Model Implementation (Computer Vision Project)',
  },
  {
    school: 'Universitas Negeri Malang',
    year: '2017',
    credential: 'Bachelor of Science (BS) | Mathematics | GPA: 3.59',
    logo: um,
    logoAlt: 'Universitas Negeri Malang logo',
    description:
      'Studied advanced mathematics, analysis, statistics and computing. Chose the field of computing science for the final project, which focuses on artificial intelligence: building a checkers game based on the alpha-beta pruning algorithm, published in the INTENSIF journal in August 2021.',
    finalProject: 'Design of Checkers Game Using Alpha-Beta Pruning Algorithm',
  },
];
