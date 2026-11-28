import { ENTITY_CONFIG } from '../config/entity';
import type { RouteMeta } from '../config/routes';
import type { BlogPost } from '../content/blog/types';

export interface SchemaGraphOptions {
  blogPost?: BlogPost;
  blogPosts?: BlogPost[];
}

export function generateSchemaGraph(route: RouteMeta, options?: SchemaGraphOptions) {
  const isHome = route.path === '/';

  const organizationEntity = {
    '@type': 'Organization',
    '@id': `${ENTITY_CONFIG.domain}/#organization`,
    name: ENTITY_CONFIG.legalName,
    alternateName: ENTITY_CONFIG.name,
    url: ENTITY_CONFIG.domain,
    publishingPrinciples: `${ENTITY_CONFIG.domain}/seguranca-lgpd`,
    logo: {
      '@type': 'ImageObject',
      '@id': `${ENTITY_CONFIG.domain}/#logo`,
      url: `${ENTITY_CONFIG.domain}/favicon-512x512.png`,
      width: 512,
      height: 512,
      caption: ENTITY_CONFIG.name,
    },
    description: ENTITY_CONFIG.description,
    email: ENTITY_CONFIG.email,
    ...(ENTITY_CONFIG.phone ? { telephone: ENTITY_CONFIG.phone } : {}),
    areaServed: 'Brasil',
    knowsAbout: [
      'CRM B2B',
      'Inteligência Artificial Corporativa',
      'Automação de Processos',
      'Integrações ERP',
      'Desenvolvimento de Software',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: ENTITY_CONFIG.email,
        ...(ENTITY_CONFIG.phone ? { telephone: ENTITY_CONFIG.phone } : {}),
        availableLanguage: ['Portuguese'],
        areaServed: 'BR',
      },
    ],
    sameAs: ENTITY_CONFIG.socials,
  };

  const webSiteEntity = {
    '@type': 'WebSite',
    '@id': `${ENTITY_CONFIG.domain}/#website`,
    url: ENTITY_CONFIG.domain,
    name: ENTITY_CONFIG.name,
    description: ENTITY_CONFIG.description,
    publisher: {
      '@id': `${ENTITY_CONFIG.domain}/#organization`,
    },
    inLanguage: 'pt-BR',
  };

  const breadcrumbsEntity = {
    '@type': 'BreadcrumbList',
    '@id': `${route.canonical}#breadcrumb`,
    itemListElement: route.breadcrumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url,
    })),
  };

  const blogPosts = options?.blogPosts ?? [];

  const webPageEntity =
    route.kind === 'blog-index'
      ? {
          '@type': 'CollectionPage',
          '@id': `${route.canonical}#collectionpage`,
          url: route.canonical,
          name: route.title,
          description: route.description,
          isPartOf: {
            '@id': `${ENTITY_CONFIG.domain}/#website`,
          },
          about: {
            '@id': `${ENTITY_CONFIG.domain}/#organization`,
          },
          breadcrumb: {
            '@id': `${route.canonical}#breadcrumb`,
          },
          datePublished: route.datePublished || '2026-11-28',
          dateModified: route.dateModified || '2026-11-28',
          inLanguage: 'pt-BR',
          mainEntity: {
            '@type': 'ItemList',
            itemListElement: blogPosts.map((post, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              url: `${ENTITY_CONFIG.domain}${post.path}`,
              name: post.title,
            })),
          },
        }
      : {
          '@type': route.kind === 'sobre' ? 'AboutPage' : 'WebPage',
          '@id': `${route.canonical}#webpage`,
          url: route.canonical,
          name: route.title,
          description: route.description,
          isPartOf: {
            '@id': `${ENTITY_CONFIG.domain}/#website`,
          },
          about: {
            '@id': `${ENTITY_CONFIG.domain}/#organization`,
          },
          breadcrumb: {
            '@id': `${route.canonical}#breadcrumb`,
          },
          datePublished: route.datePublished || '2026-11-28',
          dateModified: route.dateModified || '2026-11-28',
          inLanguage: 'pt-BR',
        };

  const entities: Record<string, unknown>[] = [
    organizationEntity,
    webSiteEntity,
    breadcrumbsEntity,
    webPageEntity,
  ];

  if (!isHome && route.kind === 'solution' && route.solutionName) {
    const solutionDescription = route.answerFirst || route.description;
    if (route.schemaType === 'SoftwareApplication') {
      entities.push({
        '@type': 'SoftwareApplication',
        '@id': `${route.canonical}#software`,
        name: route.solutionName,
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web, Cloud',
        offers: {
          '@type': 'Offer',
          priceCurrency: 'BRL',
          availability: 'https://schema.org/InStock',
          description: 'Diagnóstico comercial e orçamento sob medida.',
        },
        provider: {
          '@id': `${ENTITY_CONFIG.domain}/#organization`,
        },
        description: solutionDescription,
      });
    } else {
      entities.push({
        '@type': 'Service',
        '@id': `${route.canonical}#service`,
        name: route.solutionName,
        serviceType: route.solutionName,
        provider: {
          '@id': `${ENTITY_CONFIG.domain}/#organization`,
        },
        areaServed: {
          '@type': 'Country',
          name: 'Brazil',
        },
        description: solutionDescription,
      });
    }
  }

  if (route.kind === 'blog-post') {
    const post = options?.blogPost;
    const authorName = post?.authorName ?? route.authorName ?? 'Equipe de Engenharia METRYS';
    const keywords = post?.keywords ?? route.keywords ?? [];
    const articleSection = post?.pillarLabel ?? route.articleSection;

    entities.push({
      '@type': 'BlogPosting',
      '@id': `${route.canonical}#blogposting`,
      headline: post?.title ?? route.h1,
      description: post?.description ?? route.description,
      url: route.canonical,
      mainEntityOfPage: {
        '@id': `${route.canonical}#webpage`,
      },
      datePublished: post?.datePublished ?? route.datePublished ?? '2026-11-28',
      dateModified: post?.dateModified ?? route.dateModified ?? '2026-11-28',
      inLanguage: 'pt-BR',
      author: {
        '@type': 'Organization',
        name: authorName,
        url: `${ENTITY_CONFIG.domain}/sobre`,
      },
      publisher: {
        '@id': `${ENTITY_CONFIG.domain}/#organization`,
      },
      image: `${ENTITY_CONFIG.domain}/images/og-metrys-1200x630.jpg`,
      ...(articleSection ? { articleSection } : {}),
      ...(keywords.length > 0 ? { keywords } : {}),
    });
  }

  if (route.kind === 'tool') {
    entities.push({
      '@type': 'WebApplication',
      '@id': `${route.canonical}#webapp`,
      name: route.solutionName ?? route.h1,
      description: route.answerFirst || route.description,
      url: route.canonical,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      inLanguage: 'pt-BR',
      provider: {
        '@id': `${ENTITY_CONFIG.domain}/#organization`,
      },
      offers: {
        '@type': 'Offer',
        priceCurrency: 'BRL',
        availability: 'https://schema.org/OnlineOnly',
        description: 'Ferramenta interativa gratuita para simulação e diagnóstico B2B.',
      },
    });
  }

  if (route.kind === 'comparison') {
    entities.push({
      '@type': 'TechArticle',
      '@id': `${route.canonical}#article`,
      headline: route.h1,
      description: route.answerFirst || route.description,
      url: route.canonical,
      mainEntityOfPage: {
        '@id': `${route.canonical}#webpage`,
      },
      datePublished: route.datePublished ?? '2026-11-28',
      dateModified: route.dateModified ?? '2026-11-28',
      inLanguage: 'pt-BR',
      author: {
        '@type': 'Organization',
        name: route.authorName ?? 'Equipe de Engenharia METRYS',
        url: `${ENTITY_CONFIG.domain}/sobre`,
      },
      publisher: {
        '@id': `${ENTITY_CONFIG.domain}/#organization`,
      },
      image: `${ENTITY_CONFIG.domain}/images/og-metrys-1200x630.jpg`,
      ...(route.keywords && route.keywords.length > 0 ? { keywords: route.keywords } : {}),
    });
  }

  if (route.kind === 'integration') {
    entities.push({
      '@type': 'Service',
      '@id': `${route.canonical}#service`,
      name: route.solutionName ?? route.h1,
      serviceType: route.solutionCategory ?? 'Integração Corporativa de Sistemas e ERPs',
      url: route.canonical,
      provider: {
        '@id': `${ENTITY_CONFIG.domain}/#organization`,
      },
      areaServed: {
        '@type': 'Country',
        name: 'Brazil',
      },
      description: route.answerFirst || route.description,
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': entities,
  };
}
