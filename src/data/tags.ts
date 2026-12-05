/**
 * Project tags, in two levels:
 *   1. study — the main field of the project. Every project has at least one.
 *   2. tools — the tools it uses. Every project has 1 to 4.
 * Each tag has its own colour. To add a tool, add one line to TOOLS; the
 * content schema rejects any tag that is not listed here.
 */

export interface TagStyle {
  /** Chip background: a colour or a CSS gradient. */
  bg: string;
  /** Text colour. Left out: black or white, whichever reads better on `bg`. */
  fg?: string;
  /** Optional border colour, for light chips. */
  border?: string;
  /** Optional accent: a small stripe at the chip's start, a colour or gradient. */
  accent?: string;
}

export const STUDIES = {
  'Data Analysis': { bg: '#1E5631' },
  'Data Engineering': { bg: '#1B3A6B' },
  'Analytics Engineering': { bg: '#7A1F1F' },
} as const satisfies Record<string, TagStyle>;

/** Tableau's mark colours, used as the stripe on a white chip. */
const TABLEAU =
  'linear-gradient(180deg, #E8762D 0 20%, #C72037 20% 40%, #5B879B 40% 60%, #1F457E 60% 80%, #EB912B 80% 100%)';

export const TOOLS = {
  Python: { bg: '#3776AB' },
  'Power BI': { bg: 'linear-gradient(135deg, #F2C811, #E8730C)', fg: '#1A1A1A' },
  Tableau: { bg: '#FFFFFF', fg: '#1F457E', border: '#D5DCE6', accent: TABLEAU },
  dbt: { bg: '#FF694B' },
  Databricks: { bg: '#FF3621' },
  SQL: { bg: '#4A5568' },
  PostgreSQL: { bg: '#336791' },
  MySQL: { bg: '#00758F' },
  BigQuery: { bg: '#4285F4' },
  Snowflake: { bg: '#29B5E8' },
  'Apache Airflow': { bg: '#017CEE' },
  'Apache Spark': { bg: '#E25A1C' },
  Kafka: { bg: '#231F20' },
  Excel: { bg: '#217346' },
  'Google Sheets': { bg: '#34A853' },
  'Looker Studio': { bg: '#4285F4' },
  Metabase: { bg: '#509EE3' },
  R: { bg: '#276DC3' },
  pandas: { bg: '#150458' },
  TensorFlow: { bg: '#FF6F00' },
  Docker: { bg: '#2496ED' },
  AWS: { bg: '#232F3E', accent: '#FF9900' },
  GCP: { bg: '#FFFFFF', fg: '#1A1A1A', border: '#DADCE0', accent: 'linear-gradient(180deg, #EA4335 0 25%, #FBBC04 25% 50%, #34A853 50% 75%, #4285F4 75% 100%)' },
} as const satisfies Record<string, TagStyle>;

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

function luminance(hex: string): number {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
}

/** Black or white text, whichever has the higher contrast on a hex colour. */
function readableOn(hex: string): string {
  const l = luminance(hex);
  return (l + 0.05) / 0.05 > 1.05 / (l + 0.05) ? '#1A1A1A' : '#FFFFFF';
}

export function tagKind(name: string): TagKind {
  return name in STUDIES ? 'study' : 'tool';
}

/** The CSS custom properties a chip reads its colours from. */
export function tagVars(name: string): string {
  const s: TagStyle = (STUDIES as Record<string, TagStyle>)[name] ?? (TOOLS as Record<string, TagStyle>)[name];
  if (!s) return '';
  const fg = s.fg ?? (s.bg.startsWith('#') ? readableOn(s.bg) : '#1A1A1A');
  return [
    `--tag-bg:${s.bg}`,
    `--tag-fg:${fg}`,
    `--tag-border:${s.border ?? 'transparent'}`,
    s.accent ? `--tag-accent:${s.accent}` : '',
  ]
    .filter(Boolean)
    .join(';');
}
