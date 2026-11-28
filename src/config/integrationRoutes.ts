import { ENTITY_CONFIG } from './entity';
import type { RouteMeta } from './routes';

const DEFAULT_OG_IMAGE = `${ENTITY_CONFIG.domain}/images/og-metrys-1200x630.jpg`;

export const INTEGRATION_ROUTES: Record<string, RouteMeta> = {
  '/integracoes/whatsapp-totvs-protheus': {
    path: '/integracoes/whatsapp-totvs-protheus',
    kind: 'integration',
    title: 'Integração WhatsApp e TOTVS Protheus | METRYS Tecnologia',
    description:
      'Integre WhatsApp Business API e TOTVS Protheus via REST, webhooks HMAC e filas com retry e DLQ para pedidos, NF-e e títulos em 5 a 15 dias úteis.',
    canonical: `${ENTITY_CONFIG.domain}/integracoes/whatsapp-totvs-protheus`,
    ogImage: DEFAULT_OG_IMAGE,
    h1: 'Integração WhatsApp Business API e TOTVS Protheus em Tempo Real',
    breadcrumbLabel: 'WhatsApp + TOTVS Protheus',
    ogType: 'website',
    badge: 'INTEGRAÇÃO ERP ENTERPRISE — TOTVS PROTHEUS',
    pillarKey: 'flow',
    solutionName: 'Integração WhatsApp e TOTVS Protheus METRYS',
    solutionCategory: 'Integração ERP TOTVS Protheus e WhatsApp',
    answerFirst:
      'A integração METRYS entre WhatsApp Business Cloud API e TOTVS Protheus conecta o atendimento comercial e o CRM B2B diretamente aos endpoints REST do Protheus (clientes SA1, pedidos SC5/SC6, notas fiscais SF2 e títulos financeiros SE1). A arquitetura opera com webhooks assinados HMAC, chaves de idempotência, retry exponencial e Dead-Letter Queue (DLQ) sob conformidade LGPD Zero-Data-Leak e implantação assistida entre 5 e 15 dias úteis.',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    schemaType: 'Service',
    breadcrumbs: [
      { name: 'Início', url: `${ENTITY_CONFIG.domain}/` },
      {
        name: 'Automações & ERP',
        url: `${ENTITY_CONFIG.domain}/solucoes/automacoes-integracoes-erp`,
      },
      {
        name: 'WhatsApp + TOTVS Protheus',
        url: `${ENTITY_CONFIG.domain}/integracoes/whatsapp-totvs-protheus`,
      },
    ],
    keywords: [
      'integracao whatsapp totvs protheus',
      'api rest protheus whatsapp business',
      'enviar nfe boleto totvs pelo whatsapp',
      'automacao pedido protheus crm',
    ],
    sla: ENTITY_CONFIG.slas.automationsOnboarding,
    sitemapPriority: '0.8',
    sitemapChangefreq: 'monthly',
  },
  '/integracoes/whatsapp-omie-bling': {
    path: '/integracoes/whatsapp-omie-bling',
    kind: 'integration',
    title: 'Integração WhatsApp, Omie e Bling ERP | METRYS Tecnologia',
    description:
      'Conecte WhatsApp oficial aos ERPs Omie e Bling via JSON-RPC/REST e OAuth2 para consultar estoque, gerar pedidos, emitir NF-e/NFS-e e boletos.',
    canonical: `${ENTITY_CONFIG.domain}/integracoes/whatsapp-omie-bling`,
    ogImage: DEFAULT_OG_IMAGE,
    h1: 'Integração WhatsApp Oficial, Omie e Bling ERP sem Digitação Manual',
    breadcrumbLabel: 'WhatsApp + Omie e Bling',
    ogType: 'website',
    badge: 'INTEGRAÇÃO ERP ÁGIL — OMIE & BLING API v3',
    pillarKey: 'flow',
    solutionName: 'Integração WhatsApp, Omie e Bling METRYS',
    solutionCategory: 'Integração ERP Omie, Bling e WhatsApp',
    answerFirst:
      'A arquitetura METRYS conecta o WhatsApp Business Cloud API e o CRM B2B às APIs oficiais do Omie (JSON-RPC/REST) e do Bling v3 (OAuth2 e REST) para eliminar redigitação comercial e fiscal. Agentes de IA e fluxos automatizados consultam estoque e tabelas de preço em tempo real, gravam orçamentos e pedidos, acompanham a emissão de NF-e/NFS-e e disparam boletos ou chaves Pix com logs auditáveis e implantação em 5 a 15 dias úteis.',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    schemaType: 'Service',
    breadcrumbs: [
      { name: 'Início', url: `${ENTITY_CONFIG.domain}/` },
      {
        name: 'Automações & ERP',
        url: `${ENTITY_CONFIG.domain}/solucoes/automacoes-integracoes-erp`,
      },
      {
        name: 'WhatsApp + Omie e Bling',
        url: `${ENTITY_CONFIG.domain}/integracoes/whatsapp-omie-bling`,
      },
    ],
    keywords: [
      'integracao whatsapp omie erp',
      'integracao whatsapp bling api v3',
      'automacao pedido nota fiscal omie bling',
      'chatbot ia estoque preco omie bling',
    ],
    sla: ENTITY_CONFIG.slas.automationsOnboarding,
    sitemapPriority: '0.8',
    sitemapChangefreq: 'monthly',
  },
  '/integracoes/sap-hubspot-rd-station': {
    path: '/integracoes/sap-hubspot-rd-station',
    kind: 'integration',
    title: 'Integração SAP, HubSpot e RD Station | METRYS Tecnologia',
    description:
      'Sincronize SAP Business One e S/4HANA com HubSpot e RD Station via Service Layer, OData e webhooks auditáveis preservando UTMs e faturamento.',
    canonical: `${ENTITY_CONFIG.domain}/integracoes/sap-hubspot-rd-station`,
    ogImage: DEFAULT_OG_IMAGE,
    h1: 'Integração Bidirecional SAP, HubSpot e RD Station com Governança LGPD',
    breadcrumbLabel: 'SAP + HubSpot e RD Station',
    ogType: 'website',
    badge: 'INTEGRAÇÃO MID-MARKET & ENTERPRISE — SAP & CRM',
    pillarKey: 'flow',
    solutionName: 'Integração SAP, HubSpot e RD Station METRYS',
    solutionCategory: 'Integração SAP Business One / S4HANA com HubSpot e RD Station',
    answerFirst:
      'A integração METRYS unifica SAP Business One (Service Layer) ou SAP S/4HANA (OData/API Business Hub) com HubSpot e RD Station CRM & Marketing em fluxo bidirecional auditável. Negócios ganhos no funil criam parceiros e pedidos no SAP de forma idempotente, preservando UTMs, landing page e referrer de origem, enquanto o status de faturamento e emissão fiscal retorna automaticamente para atribuição de receita.',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    schemaType: 'Service',
    breadcrumbs: [
      { name: 'Início', url: `${ENTITY_CONFIG.domain}/` },
      {
        name: 'Automações & ERP',
        url: `${ENTITY_CONFIG.domain}/solucoes/automacoes-integracoes-erp`,
      },
      {
        name: 'SAP + HubSpot e RD Station',
        url: `${ENTITY_CONFIG.domain}/integracoes/sap-hubspot-rd-station`,
      },
    ],
    keywords: [
      'integracao sap business one hubspot',
      'integracao sap rd station crm',
      'sap service layer odata webhooks crm',
      'atribuicao utm faturamento sap crm',
    ],
    sla: ENTITY_CONFIG.slas.automationsOnboarding,
    sitemapPriority: '0.8',
    sitemapChangefreq: 'monthly',
  },
};
