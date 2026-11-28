import { ENTITY_CONFIG } from '../../config/entity';
import type { RouteMeta } from '../../config/routes';
import { BLOG_BY_SLUG, BLOG_POSTS } from './posts';

export { BLOG_POSTS, BLOG_BY_SLUG };

const BLOG_INDEX_ROUTE: RouteMeta = {
  path: '/blog',
  kind: 'blog-index',
  title: 'Blog Técnico METRYS | CRM B2B, IA, Voz, ERP e LGPD',
  description:
    'Artigos técnicos sobre CRM B2B, Agentes de IA para WhatsApp e Voz, integrações ERP (TOTVS, SAP, Omie, Bling), Software Sob Medida e LGPD.',
  canonical: `${ENTITY_CONFIG.domain}/blog`,
  h1: 'Blog Técnico METRYS: Arquitetura B2B, IA, Voz, ERPs e LGPD',
  breadcrumbLabel: 'Blog Técnico',
  ogType: 'website',
  badge: 'CONTEÚDO TÉCNICO & ARQUITETURA CORPORATIVA',
  answerFirst:
    'Publicações de engenharia da METRYS Tecnologia sobre arquitetura de CRM B2B, Agentes de IA para WhatsApp e Voz em conformidade com a ANATEL, integrações resilientes com ERPs (TOTVS, SAP, Omie e Bling), Software Sob Medida sem vendor lock-in e segurança Zero-Data-Leak sob a LGPD.',
  datePublished: '2026-11-28',
  dateModified: '2026-11-28',
  schemaType: 'CollectionPage',
  breadcrumbs: [
    { name: 'Início', url: `${ENTITY_CONFIG.domain}/` },
    { name: 'Blog Técnico', url: `${ENTITY_CONFIG.domain}/blog` },
  ],
  sitemapPriority: '0.8',
  sitemapChangefreq: 'weekly',
};

const BLOG_POST_ROUTES: Record<string, RouteMeta> = Object.fromEntries(
  BLOG_POSTS.map((post) => [
    post.path,
    {
      path: post.path,
      kind: 'blog-post',
      title: post.seoTitle,
      description: post.description,
      canonical: `${ENTITY_CONFIG.domain}${post.path}`,
      h1: post.title,
      breadcrumbLabel: post.title,
      ogType: 'article',
      badge: post.pillarLabel,
      answerFirst: post.excerpt,
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      blogSlug: post.slug,
      authorName: post.authorName,
      articleSection: post.pillarLabel,
      keywords: post.keywords,
      schemaType: 'BlogPosting',
      breadcrumbs: [
        { name: 'Início', url: `${ENTITY_CONFIG.domain}/` },
        { name: 'Blog Técnico', url: `${ENTITY_CONFIG.domain}/blog` },
        { name: post.title, url: `${ENTITY_CONFIG.domain}${post.path}` },
      ],
      sitemapPriority: '0.8',
      sitemapChangefreq: 'monthly',
    } satisfies RouteMeta,
  ])
);

export const BLOG_ROUTES: Record<string, RouteMeta> = {
  '/blog': BLOG_INDEX_ROUTE,
  ...BLOG_POST_ROUTES,
};
