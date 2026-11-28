export type BlogPillar =
  | 'crm-b2b'
  | 'agentes-ia-whatsapp-voz'
  | 'automacoes-erp'
  | 'software-sob-medida'
  | 'seguranca-lgpd';

export interface BlogSectionTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface BlogSectionCallout {
  title: string;
  body: string;
  variant?: 'info' | 'compliance';
}

export interface BlogSection {
  id: string;
  heading: string;
  answerFirst: string;
  paragraphs: string[];
  bullets?: string[];
  table?: BlogSectionTable;
  callout?: BlogSectionCallout;
}

export interface BlogRelatedPath {
  label: string;
  href: string;
}

export interface BlogPost {
  slug: string;
  path: `/blog/${string}`;
  pillar: BlogPillar;
  pillarLabel: string;
  title: string;
  seoTitle: string;
  description: string;
  excerpt: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
  readingTimeMinutes: number;
  keywords: string[];
  tldr: string[];
  sections: BlogSection[];
  relatedSolutionPath: string;
  relatedPaths: BlogRelatedPath[];
}
