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
      'Owned and managed ~85% of the data handled by the data team and developed 70+ Python ETL jobs to integrate data from 15+ sources. Leveraging this data, I designed and implemented 50+ automated script reporting pipelines, empowering 5+ departments with faster and more efficient data insights.',
      'Responsible for ETL work to assist businesses in maximizing their ads potential from 5+ sources. With my contribution, the business managed to increase sales by >200% during peak season.',
      'Worked closely with the finance team to support the detection of potential fraudulent sales. With my contribution, the data team was able to detect over 1000+ fraudulent sales and managed to save >25k SGD.',
      'Collaborated with the customer service team to automate manual reporting processes, doubling efficiency and reducing workload.',
      'Designed automated data extraction and reporting solutions, helping the team access insights 2 times faster and focus on delivering better customer support.',
      'Built and maintained 30+ Tableau dashboards used in weekly and daily meetings, including our main PC123 dashboard, providing clear insights for decision-making. These dashboards enable the business to confidently analyze performance and identify trends 2 times faster, helping management respond quickly to opportunities and challenges.',
    ],
  },
  {
    role: 'Junior Data Scientist',
    company: 'AsetKu',
    period: '2021 – 2022',
    logo: asetku,
    logoAlt: 'AsetKu logo',
    points: [
      'Developed a Telegram bot utilizing NLP algorithms to successfully identify and flag abusive messages with an accuracy rate of 80%, processing over 1000 messages daily and reducing user reports of abuse by 90%.',
      'Built a data visualization dashboard with Apache Superset to analyze customer behavior, which reduced analysis time by 10 hours per week.',
      'Developed Telegram bot tools that increased message broadcasting efficiency by 90%, reaching over 20k+ users per day across 5 groups.',
      'Created a detailed automated Google Spreadsheet report on the interaction patterns of 20k+ Telegram users using the Google Sheets API, leading to a 95% increase in targeted marketing.',
    ],
  },
  {
    role: 'Master Teacher Mathematics',
    company: 'Ruang Guru',
    period: '2021',
    logo: ruangguru,
    logoAlt: 'Ruangguru logo',
    points: [
      'Created over 200+ video discussions on beginner-to-advanced math problems, which were accessed by over 1 million junior and senior high school students, resulting in a significant improvement in their math scores.',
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
