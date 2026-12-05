/**
 * Project tags, in two levels:
 *   1. study — the main field of the project. Every project has at least one.
 *   2. tools — the tools it uses. Every project has 1 to 4.
 * Each tag has one colour. To add a tool, add one line to TOOLS; the
 * content schema rejects any tag that is not listed here.
 */

/**
 * Every tag has one colour. The chip draws from it: a pale fill or border
 * and darker text of the same hue (lighter text in dark mode), so all tags
 * share one shape and differ only in hue.
 */
export interface StudyStyle {
  color: string;
  /** Icon shown before the name (see Tag.astro). */
  icon: 'chart' | 'pipeline' | 'layers';
}

export const STUDIES = {
  'Data Analysis': { color: '#2E9E5B', icon: 'chart' },
  'Data Engineering': { color: '#2F6FD6', icon: 'pipeline' },
  'Analytics Engineering': { color: '#7C4DDB', icon: 'layers' },
} as const satisfies Record<string, StudyStyle>;

export const TOOLS = {
  Python: '#3776AB',
  'Power BI': '#E8A10C',
  Tableau: '#1F457E',
  dbt: '#FF694B',
  Databricks: '#FF3621',
  SQL: '#4A5568',
  PostgreSQL: '#336791',
  MySQL: '#00758F',
  BigQuery: '#4285F4',
  Snowflake: '#29B5E8',
  'Apache Airflow': '#017CEE',
  'Apache Spark': '#E25A1C',
  Kafka: '#231F20',
  Excel: '#217346',
  'Google Sheets': '#34A853',
  'Looker Studio': '#4285F4',
  Metabase: '#509EE3',
  R: '#276DC3',
  pandas: '#150458',
  TensorFlow: '#FF6F00',
  Docker: '#2496ED',
  AWS: '#FF9900',
  GCP: '#4285F4',
} as const satisfies Record<string, string>;

export type Study = keyof typeof STUDIES;
export type Tool = keyof typeof TOOLS;
export type TagKind = 'study' | 'tool';

export const STUDY_NAMES = Object.keys(STUDIES) as [Study, ...Study[]];
export const TOOL_NAMES = Object.keys(TOOLS) as [Tool, ...Tool[]];

/** URL slug of a tag: "Power BI" → "power-bi". */
export function tagSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Study and tool slugs share one URL space, so they must never clash.
{
  const seen = new Set<string>();
  for (const name of [...STUDY_NAMES, ...TOOL_NAMES]) {
    const slug = tagSlug(name);
    if (seen.has(slug)) throw new Error(`Two tags share the slug "${slug}"`);
    seen.add(slug);
  }
}

export function tagKind(name: string): TagKind {
  return name in STUDIES ? 'study' : 'tool';
}

/** A study tag's icon, or undefined for a tool tag. */
export function tagIcon(name: string): StudyStyle['icon'] | undefined {
  return (STUDIES as Record<string, StudyStyle>)[name]?.icon;
}

/** The CSS custom property a chip reads its colour from. */
export function tagVars(name: string): string {
  const color = (STUDIES as Record<string, StudyStyle>)[name]?.color ?? (TOOLS as Record<string, string>)[name];
  return color ? `--tag-hue:${color}` : '';
}
