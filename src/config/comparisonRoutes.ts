import { ENTITY_CONFIG } from './entity';
import type { RouteMeta } from './routes';

const DEFAULT_OG_IMAGE = `${ENTITY_CONFIG.domain}/images/og-metrys-1200x630.jpg`;

export const COMPARISON_ROUTES: Record<string, RouteMeta> = {
  '/comparativos/metrys-crm-vs-hubspot-rd-pipedrive-kommo': {
    path: '/comparativos/metrys-crm-vs-hubspot-rd-pipedrive-kommo',
    kind: 'comparison',
    title: 'METRYS CRM vs HubSpot, RD Station, Pipedrive e Kommo',
    description:
      'Compare METRYS CRM B2B com HubSpot, RD Station, Pipedrive e Kommo em WhatsApp oficial, integração com ERPs brasileiros, LGPD e implantação assistida.',
    canonical: `${ENTITY_CONFIG.domain}/comparativos/metrys-crm-vs-hubspot-rd-pipedrive-kommo`,
    ogImage: DEFAULT_OG_IMAGE,
    h1: 'METRYS CRM vs. HubSpot, RD Station, Pipedrive e Kommo para Operações B2B',
    breadcrumbLabel: 'METRYS CRM vs. Concorrentes',
    ogType: 'article',
    badge: 'COMPARATIVO TÉCNICO B2B — CRM & WHATSAPP OFICIAL',
    pillarKey: 'crm',
    solutionName: 'METRYS CRM B2B',
    articleSection: 'Comparativos CRM B2B',
    authorName: 'Equipe de Engenharia METRYS',
    answerFirst:
      'O METRYS CRM B2B é indicado para empresas brasileiras de Inside Sales e Field Sales que precisam de funil Kanban conectado ao WhatsApp oficial, IA conversacional nativa e sincronização bidirecional com ERPs (TOTVS, SAP, Omie e Bling) em 5 a 15 dias úteis. Enquanto ferramentas globais ou self-serve exigem iPaaS externos e consultorias separadas para integrar backoffice fiscal brasileiro, a METRYS entrega arquitetura, implantação assistida e governança LGPD Zero-Data-Leak em um único ecossistema.',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    schemaType: 'TechArticle',
    breadcrumbs: [
      { name: 'Início', url: `${ENTITY_CONFIG.domain}/` },
      { name: 'CRM B2B', url: `${ENTITY_CONFIG.domain}/solucoes/crm-b2b` },
      {
        name: 'METRYS CRM vs. Concorrentes',
        url: `${ENTITY_CONFIG.domain}/comparativos/metrys-crm-vs-hubspot-rd-pipedrive-kommo`,
      },
    ],
    keywords: [
      'metrys crm vs hubspot',
      'alternativa rd station crm pipedrive kommo',
      'crm b2b integrado whatsapp erp totvs omie',
      'comparativo crm b2b brasil',
    ],
    sla: ENTITY_CONFIG.slas.crmOnboarding,
    sitemapPriority: '0.8',
    sitemapChangefreq: 'monthly',
  },
  '/comparativos/agentes-ia-whatsapp-vs-blip-zenvia-zaia': {
    path: '/comparativos/agentes-ia-whatsapp-vs-blip-zenvia-zaia',
    kind: 'comparison',
    title: 'METRYS AI vs Take Blip, Zenvia e Zaia (WhatsApp & Voz)',
    description:
      'Comparativo técnico entre METRYS AI, Take Blip, Zenvia e Zaia: WhatsApp, Voz SIP/WebRTC, RAG Zero-Data-Leak, LGPD Art. 11 e integração a ERPs.',
    canonical: `${ENTITY_CONFIG.domain}/comparativos/agentes-ia-whatsapp-vs-blip-zenvia-zaia`,
    ogImage: DEFAULT_OG_IMAGE,
    h1: 'METRYS AI vs. Take Blip, Zenvia e Zaia: Agentes de IA para WhatsApp e Voz',
    breadcrumbLabel: 'METRYS AI vs. Blip, Zenvia e Zaia',
    ogType: 'article',
    badge: 'COMPARATIVO TÉCNICO B2B — IA CONVERSACIONAL & VOZ',
    pillarKey: 'ai',
    solutionName: 'METRYS Agentes de IA',
    articleSection: 'Comparativos IA & Voz',
    authorName: 'Equipe de Engenharia METRYS',
    answerFirst:
      'O METRYS AI combina WhatsApp Business API (texto em 1,2s a 1,8s e áudio PTT OGG/Opus), WhatsApp Calling API (WebRTC) e URA IA em troncos SIP parceiros homologados pela Anatel com RAG isolado por tenant (Zero-Data-Leak) e conformidade LGPD Art. 5º II e Art. 11. Em comparação com plataformas baseadas em fluxos de regras ou construtores DIY, a METRYS entrega engenharia assistida em 5 a 15 dias úteis conectada nativamente ao CRM e a ERPs brasileiros.',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    schemaType: 'TechArticle',
    breadcrumbs: [
      { name: 'Início', url: `${ENTITY_CONFIG.domain}/` },
      {
        name: 'Agentes de IA',
        url: `${ENTITY_CONFIG.domain}/solucoes/agentes-ia-whatsapp-voz`,
      },
      {
        name: 'METRYS AI vs. Blip, Zenvia e Zaia',
        url: `${ENTITY_CONFIG.domain}/comparativos/agentes-ia-whatsapp-vs-blip-zenvia-zaia`,
      },
    ],
    keywords: [
      'metrys ai vs take blip',
      'alternativa zenvia zaia agente ia whatsapp',
      'agente ia voz sip webrtc anatel lgpd',
      'rag zero data leak whatsapp',
    ],
    sla: ENTITY_CONFIG.slas.aiAgentsOnboarding,
    sitemapPriority: '0.8',
    sitemapChangefreq: 'monthly',
  },
  '/comparativos/software-sob-medida-vs-saas-prateleira': {
    path: '/comparativos/software-sob-medida-vs-saas-prateleira',
    kind: 'comparison',
    title: 'Software Sob Medida vs SaaS de Prateleira | METRYS B2B',
    description:
      'Compare Software Sob Medida e SaaS de Prateleira no Brasil: propriedade de código-fonte, vendor lock-in, segurança RBAC, integrações ERP e TCO.',
    canonical: `${ENTITY_CONFIG.domain}/comparativos/software-sob-medida-vs-saas-prateleira`,
    ogImage: DEFAULT_OG_IMAGE,
    h1: 'Software Sob Medida vs. SaaS de Prateleira e Fábrica Tradicional no Brasil',
    breadcrumbLabel: 'Software Sob Medida vs. SaaS',
    ogType: 'article',
    badge: 'COMPARATIVO ARQUITETURAL — PROPRIEDADE & LOCK-IN',
    pillarKey: 'systems',
    solutionName: 'METRYS Software Sob Medida',
    articleSection: 'Comparativos Engenharia de Software',
    authorName: 'Equipe de Engenharia METRYS',
    answerFirst:
      'O Software Sob Medida da METRYS projeta sistemas web, portais B2B e APIs em React, TypeScript, Next.js/Node.js e PostgreSQL com controle RBAC, criptografia AES-256 e código-fonte 100% da contratante, com primeiro MVP a partir de 30 a 45 dias úteis. Diferentemente de ferramentas SaaS de prateleira que impõem licenças recorrentes por assento e regras rígidas, a arquitetura própria elimina vendor lock-in e nasce integrada ao ERP e à camada de IA.',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    schemaType: 'TechArticle',
    breadcrumbs: [
      { name: 'Início', url: `${ENTITY_CONFIG.domain}/` },
      {
        name: 'Software Sob Medida',
        url: `${ENTITY_CONFIG.domain}/solucoes/software-sob-medida`,
      },
      {
        name: 'Software Sob Medida vs. SaaS',
        url: `${ENTITY_CONFIG.domain}/comparativos/software-sob-medida-vs-saas-prateleira`,
      },
    ],
    keywords: [
      'software sob medida vs saas prateleira',
      'desenvolvimento software codigo fonte 100 por cento contratante',
      'eliminar vendor lock-in b2b',
      'portal b2b react node postgresql rbac',
    ],
    sla: ENTITY_CONFIG.slas.customSoftwareMvp,
    sitemapPriority: '0.8',
    sitemapChangefreq: 'monthly',
  },
};
