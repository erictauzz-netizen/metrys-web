import type { BlogPost } from './types';
import { softwareSobMedidaArticle } from './software-sob-medida-vs-ferramentas-prateleira-sem-lock-in';
import { iaCorporativaLgpdArticle } from './ia-corporativa-lgpd-zero-data-leak-implantacao-assistida';
import { agentesIaWhatsapp2SegundosArticle } from './agentes-ia-whatsapp-atendimento-corporativo-2-segundos';
import { pipelineComercialB2bCrmArticle } from './pipeline-comercial-b2b-crm-follow-up-automatico';
import { integracaoWhatsappCrmErpArticle } from './integracao-whatsapp-crm-erp-automacao-processos';
import { resultadosSetoriaisTierBArticle } from './resultados-ia-automacao-construcao-civil-saude-comercio';
import { agentesIaVozWhatsappB2bArticle } from './agentes-ia-voz-whatsapp-atendimento-b2b';

export const BLOG_POSTS: BlogPost[] = [
  softwareSobMedidaArticle,
  iaCorporativaLgpdArticle,
  agentesIaWhatsapp2SegundosArticle,
  pipelineComercialB2bCrmArticle,
  integracaoWhatsappCrmErpArticle,
  resultadosSetoriaisTierBArticle,
  agentesIaVozWhatsappB2bArticle,
];

export const BLOG_BY_SLUG: Record<string, BlogPost> = Object.fromEntries(
  BLOG_POSTS.map((post) => [post.slug, post])
);
