import { ENTITY_CONFIG } from './entity';
import type { RouteMeta } from './routes';

const DEFAULT_OG_IMAGE = `${ENTITY_CONFIG.domain}/images/og-metrys-1200x630.jpg`;

export const TOOL_ROUTES: Record<string, RouteMeta> = {
  '/ferramentas/calculadora-roi-automacao': {
    path: '/ferramentas/calculadora-roi-automacao',
    kind: 'tool',
    toolKey: 'roi',
    title: 'Calculadora de ROI de Automação e IA | METRYS Tecnologia',
    description:
      'Simule a economia operacional com automação de processos, agentes de IA e integrações ERP na sua empresa. Cálculo interativo em segundos.',
    canonical: `${ENTITY_CONFIG.domain}/ferramentas/calculadora-roi-automacao`,
    ogImage: DEFAULT_OG_IMAGE,
    h1: 'Calculadora de ROI para Automação de Processos, IA e Integrações ERP',
    breadcrumbLabel: 'Calculadora de ROI',
    ogType: 'website',
    badge: 'FERRAMENTA INTERATIVA — SIMULADOR DE ROI',
    pillarKey: 'flow',
    solutionName: 'Calculadora de ROI de Automação METRYS',
    solutionCategory: 'BusinessApplication',
    answerFirst:
      'A Calculadora de ROI da METRYS permite estimar em segundos o potencial mensal e anual de economia operacional ao automatizar rotinas manuais entre WhatsApp, CRM e ERPs brasileiros. Ajuste o tamanho da equipe, a carga semanal em tarefas repetitivas e o custo médio por hora para visualizar uma projeção matemática transparente baseada no fator de eficiência 0,70.',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    schemaType: 'WebApplication',
    breadcrumbs: [
      { name: 'Início', url: `${ENTITY_CONFIG.domain}/` },
      {
        name: 'Calculadora de ROI',
        url: `${ENTITY_CONFIG.domain}/ferramentas/calculadora-roi-automacao`,
      },
    ],
    keywords: [
      'calculadora roi automação',
      'simulador economia ia',
      'retorno sobre investimento automação erp',
      'metrys automações',
    ],
    sla: ENTITY_CONFIG.slas.automationsOnboarding,
    sitemapPriority: '0.8',
    sitemapChangefreq: 'monthly',
  },
  '/ferramentas/diagnostico-ia-empresa': {
    path: '/ferramentas/diagnostico-ia-empresa',
    kind: 'tool',
    toolKey: 'diagnostic',
    title: 'Diagnóstico de IA e Automação B2B | METRYS Tecnologia',
    description:
      'Descubra em etapas rápidas quais módulos de CRM B2B, agentes de IA, automações ERP ou software sob medida resolvem os gargalos da empresa.',
    canonical: `${ENTITY_CONFIG.domain}/ferramentas/diagnostico-ia-empresa`,
    ogImage: DEFAULT_OG_IMAGE,
    h1: 'Diagnóstico Interativo de IA, CRM B2B e Automação para Empresas',
    breadcrumbLabel: 'Diagnóstico B2B',
    ogType: 'website',
    badge: 'FERRAMENTA INTERATIVA — DIAGNÓSTICO EM 1 MINUTO',
    pillarKey: 'ai',
    solutionName: 'Diagnóstico Interativo de IA e Automação METRYS',
    solutionCategory: 'BusinessApplication',
    answerFirst:
      'O Diagnóstico Interativo da METRYS mapeia o principal gargalo operacional da sua empresa, o porte da equipe envolvida e os canais críticos de atendimento ou ERP em três perguntas objetivas. Ao final, a ferramenta indica a combinação recomendada entre METRYS CRM, Agentes de IA, Automações ERP e Software Sob Medida, conectando você diretamente ao planejamento técnico.',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    schemaType: 'WebApplication',
    breadcrumbs: [
      { name: 'Início', url: `${ENTITY_CONFIG.domain}/` },
      {
        name: 'Ferramentas',
        url: `${ENTITY_CONFIG.domain}/ferramentas/calculadora-roi-automacao`,
      },
      {
        name: 'Diagnóstico de IA',
        url: `${ENTITY_CONFIG.domain}/ferramentas/diagnostico-ia-empresa`,
      },
    ],
    keywords: [
      'diagnóstico ia empresa',
      'diagnóstico automação b2b',
      'qual crm e ia escolher',
      'metrys diagnóstico',
    ],
    sla: ENTITY_CONFIG.slas.aiAgentsOnboarding,
    sitemapPriority: '0.8',
    sitemapChangefreq: 'monthly',
  },
  '/ferramentas/simulador-agente-ia': {
    path: '/ferramentas/simulador-agente-ia',
    kind: 'tool',
    toolKey: 'playground',
    title: 'Simulador de Agente de IA para WhatsApp e Voz | METRYS',
    description:
      'Teste ao vivo um agente de IA corporativo para WhatsApp, atendimento por voz SIP/WebRTC, integrações com ERP e arquitetura LGPD Zero-Data-Leak.',
    canonical: `${ENTITY_CONFIG.domain}/ferramentas/simulador-agente-ia`,
    ogImage: DEFAULT_OG_IMAGE,
    h1: 'Simulador Interativo de Agente de IA para WhatsApp, Voz e ERP',
    breadcrumbLabel: 'Simulador de Agente IA',
    ogType: 'website',
    badge: 'FERRAMENTA INTERATIVA — PLAYGROUND METRYS AI',
    pillarKey: 'ai',
    solutionName: 'Simulador de Agente de IA METRYS',
    solutionCategory: 'BusinessApplication',
    answerFirst:
      'O Simulador do METRYS AI demonstra em tempo real como um agente corporativo conduz triagem de leads no WhatsApp, processa áudio PTT e chamadas via WebRTC ou troncos SIP homologados pela Anatel, aciona webhooks em ERPs como Bling, Omie e TOTVS e aplica isolamento Zero-Data-Leak sob a LGPD sem compartilhar dados com modelos públicos.',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    schemaType: 'WebApplication',
    breadcrumbs: [
      { name: 'Início', url: `${ENTITY_CONFIG.domain}/` },
      {
        name: 'Ferramentas',
        url: `${ENTITY_CONFIG.domain}/ferramentas/calculadora-roi-automacao`,
      },
      {
        name: 'Simulador de Agente IA',
        url: `${ENTITY_CONFIG.domain}/ferramentas/simulador-agente-ia`,
      },
    ],
    keywords: [
      'simulador agente ia whatsapp',
      'playground ia voz sip webrtc',
      'agente ia lgpd zero data leak',
      'metrys ai simulador',
    ],
    sla: ENTITY_CONFIG.slas.aiAgentsOnboarding,
    sitemapPriority: '0.8',
    sitemapChangefreq: 'monthly',
  },
  '/ferramentas/fluxo-integracao-interativo': {
    path: '/ferramentas/fluxo-integracao-interativo',
    kind: 'tool',
    toolKey: 'workflow',
    title: 'Fluxo Interativo WhatsApp, CRM e ERP | METRYS Tecnologia',
    description:
      'Visualize passo a passo como WhatsApp Business API, agente de IA, CRM B2B e ERP operam integrados da captação do lead até o faturamento.',
    canonical: `${ENTITY_CONFIG.domain}/ferramentas/fluxo-integracao-interativo`,
    ogImage: DEFAULT_OG_IMAGE,
    h1: 'Fluxo Interativo de Integração entre WhatsApp, IA, CRM B2B e ERP',
    breadcrumbLabel: 'Fluxo de Integração',
    ogType: 'website',
    badge: 'FERRAMENTA INTERATIVA — ESTEIRA DE INTEGRAÇÃO',
    pillarKey: 'flow',
    solutionName: 'Explorador de Fluxo de Integração METRYS',
    solutionCategory: 'BusinessApplication',
    answerFirst:
      'O Explorador de Fluxo Interativo da METRYS ilustra cada etapa da arquitetura integrada entre WhatsApp Business API, qualificação por agente de IA, registro automático no CRM B2B, orquestração de faturamento no ERP e acompanhamento executivo em tempo real. Inspecione os eventos de telemetria de ponta a ponta antes de desenhar sua arquitetura.',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    schemaType: 'WebApplication',
    breadcrumbs: [
      { name: 'Início', url: `${ENTITY_CONFIG.domain}/` },
      {
        name: 'Ferramentas',
        url: `${ENTITY_CONFIG.domain}/ferramentas/calculadora-roi-automacao`,
      },
      {
        name: 'Fluxo de Integração',
        url: `${ENTITY_CONFIG.domain}/ferramentas/fluxo-integracao-interativo`,
      },
    ],
    keywords: [
      'fluxo integração whatsapp crm erp',
      'arquitetura automação b2b',
      'webhook whatsapp para erp',
      'metrys automações',
    ],
    sla: ENTITY_CONFIG.slas.automationsOnboarding,
    sitemapPriority: '0.8',
    sitemapChangefreq: 'monthly',
  },
};
