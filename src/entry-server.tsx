import { renderToString } from 'react-dom/server';
import App from './App';
import { ROUTES, type RouteMeta } from './config/routes';
import { BLOG_BY_SLUG, BLOG_POSTS } from './content/blog/posts';
import { generateSchemaGraph } from './lib/schema';
import { ENTITY_CONFIG } from './config/entity';

const NOT_FOUND_META: RouteMeta = {
  path: '/404',
  kind: 'not-found',
  title: 'Página Não Encontrada | METRYS Tecnologia',
  description: 'A página solicitada não foi localizada no ecossistema METRYS.',
  canonical: `${ENTITY_CONFIG.domain}/404`,
  h1: 'Página Não Encontrada',
  breadcrumbLabel: '404',
  ogType: 'website',
  badge: 'ERRO 404',
  answerFirst: '',
  datePublished: '2026-11-28',
  dateModified: '2026-11-28',
  schemaType: 'WebPage',
  breadcrumbs: [{ name: 'Início', url: `${ENTITY_CONFIG.domain}/` }],
  features: [],
  sla: '',
};

export const PRERENDER_ROUTES: string[] = [...Object.keys(ROUTES), '/404'];

export function getPrerenderRoutes(): RouteMeta[] {
  return [...Object.values(ROUTES), NOT_FOUND_META];
}

export function render(url: string) {
  const cleanUrl = url.replace(/\/+$/, '') || '/';
  const meta: RouteMeta = ROUTES[cleanUrl] ?? {
    ...NOT_FOUND_META,
    path: cleanUrl,
    canonical: `${ENTITY_CONFIG.domain}${cleanUrl}`,
  };

  const appHtml = renderToString(<App initialPath={cleanUrl} />);
  const blogPost =
    meta.kind === 'blog-post' && meta.blogSlug ? BLOG_BY_SLUG[meta.blogSlug] : undefined;
  const schema = generateSchemaGraph(meta, {
    blogPosts: meta.kind === 'blog-index' ? BLOG_POSTS : undefined,
    blogPost,
  });

  return {
    appHtml,
    meta,
    schemaJson: JSON.stringify(schema).replace(/</g, '\\u003c'),
  };
}
