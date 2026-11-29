import type { BlogPost } from './types';
import { softwareSobMedidaArticle } from './software-sob-medida-vs-ferramentas-prateleira-sem-lock-in';
import { iaCorporativaLgpdArticle } from './ia-corporativa-lgpd-zero-data-leak-implantacao-assistida';
import { agentesIaWhatsapp2SegundosArticle } from './agentes-ia-whatsapp-atendimento-corporativo-2-segundos';
import { pipelineComercialB2bCrmArticle } from './pipeline-comercial-b2b-crm-follow-up-automatico';
import { integracaoWhatsappCrmErpArticle } from './integracao-whatsapp-crm-erp-automacao-processos';
import { resultadosSetoriaisTierBArticle } from './resultados-ia-automacao-construcao-civil-saude-comercio';
import { agentesIaVozWhatsappB2bArticle } from './agentes-ia-voz-whatsapp-atendimento-b2b';
import { anatelStirShakenVozIaArticle } from './anatel-stir-shaken-0303-nao-me-perturbe-agentes-voz-ia';
import { integracaoTotvsProtheusWhatsappArticle } from './integracao-totvs-protheus-whatsapp-api-rest-pedidos-nfe';
import { emissaoAutomaticaNfeNfseArticle } from './emissao-automatica-nfe-nfse-whatsapp-crm-erp';
import { lgpdArt5Art11DadosSensiveisArticle } from './lgpd-art-5-ii-art-11-dados-sensiveis-saude-biometria-voz-ia';
import { crmB2bFieldVsInsideSalesArticle } from './crm-b2b-field-sales-vs-inside-sales-whatsapp-kanban';
import { omieBlingConciliacaoBancariaArticle } from './omie-bling-conciliacao-bancaria-automatica-whatsapp-erp';
import { integracaoSapRdStationHubspotArticle } from './integracao-sap-rd-station-hubspot-atribuicao-receita';
import { orquestracaoN8nMakeWebhooksDlqArticle } from './orquestracao-n8n-make-webhooks-assinados-retry-dlq';
import { portaisB2bSobMedidaSemLockInArticle } from './portais-b2b-sob-medida-react-node-postgresql-rbac-sem-lock-in';
import { arquiteturaRagMultiTenantZeroDataLeakArticle } from './arquitetura-rag-corporativa-multi-tenant-guardrails-zero-data-leak';
import { governancaFollowUpB2bWhatsappArticle } from './governanca-follow-up-b2b-whatsapp-oficial-sla-pipeline';
import { whatsappBusinessCallingApiWebrtcArticle } from './whatsapp-business-calling-api-webrtc-voz-ia-b2b';

export const BLOG_POSTS: BlogPost[] = [
  softwareSobMedidaArticle,
  iaCorporativaLgpdArticle,
  agentesIaWhatsapp2SegundosArticle,
  pipelineComercialB2bCrmArticle,
  integracaoWhatsappCrmErpArticle,
  resultadosSetoriaisTierBArticle,
  agentesIaVozWhatsappB2bArticle,
  anatelStirShakenVozIaArticle,
  integracaoTotvsProtheusWhatsappArticle,
  emissaoAutomaticaNfeNfseArticle,
  lgpdArt5Art11DadosSensiveisArticle,
  crmB2bFieldVsInsideSalesArticle,
  omieBlingConciliacaoBancariaArticle,
  integracaoSapRdStationHubspotArticle,
  orquestracaoN8nMakeWebhooksDlqArticle,
  portaisB2bSobMedidaSemLockInArticle,
  arquiteturaRagMultiTenantZeroDataLeakArticle,
  governancaFollowUpB2bWhatsappArticle,
  whatsappBusinessCallingApiWebrtcArticle,
];

export const BLOG_BY_SLUG: Record<string, BlogPost> = Object.fromEntries(
  BLOG_POSTS.map((post) => [post.slug, post])
);
