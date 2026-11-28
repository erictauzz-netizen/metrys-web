import { ENTITY_CONFIG } from './entity';
import type { RouteMeta } from './routes';

export const INSTITUTIONAL_ROUTES: Record<string, RouteMeta> = {
  '/seguranca-lgpd': {
    path: '/seguranca-lgpd',
    kind: 'seguranca-lgpd',
    title: 'Segurança, Zero-Data-Leak e LGPD | METRYS Tecnologia',
    description:
      'Arquitetura Zero-Data-Leak com criptografia AES-256, TLS 1.3, isolamento por tenant, DPA, NDA e conformidade LGPD Lei nº 13.709/2018 para IA e voz.',
    canonical: `${ENTITY_CONFIG.domain}/seguranca-lgpd`,
    h1: 'Segurança da Informação, Zero-Data-Leak e Conformidade LGPD',
    breadcrumbLabel: 'Segurança & LGPD',
    ogType: 'website',
    badge: 'GOVERNANÇA TÉCNICA & PROTEÇÃO DE DADOS',
    answerFirst:
      'A infraestrutura da METRYS Tecnologia adota arquitetura Zero-Data-Leak com isolamento estrito por empresa (multi-tenant), criptografia AES-256 em repouso, TLS 1.3 e SRTP em trânsito, além de trilha auditável de eventos e controle de acesso RBAC. Nenhum dado corporativo é utilizado para treinar modelos públicos abertos, e todos os projetos operam sob NDA e DPA em conformidade com a LGPD (Lei nº 13.709/2018), incluindo regras específicas do Art. 5º, inciso II e Art. 11 para saúde e voz.',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Início', url: `${ENTITY_CONFIG.domain}/` },
      { name: 'Segurança & LGPD', url: `${ENTITY_CONFIG.domain}/seguranca-lgpd` },
    ],
    sitemapPriority: '0.8',
    sitemapChangefreq: 'weekly',
  },
  '/sobre': {
    path: '/sobre',
    kind: 'sobre',
    title: 'Sobre a METRYS Tecnologia | Ecossistema B2B com IA',
    description:
      'Conheça a METRYS Tecnologia (metrys.com.br): CRM B2B, Agentes de IA, Automações ERP e Software Sob Medida no Brasil, com desambiguação e canais oficiais.',
    canonical: `${ENTITY_CONFIG.domain}/sobre`,
    h1: 'Sobre a METRYS Tecnologia: Engenharia B2B, IA e Sistemas no Brasil',
    breadcrumbLabel: 'Sobre a METRYS',
    ogType: 'website',
    badge: 'IDENTIDADE INSTITUCIONAL & DESAMBIGUAÇÃO OFICIAL',
    answerFirst:
      'A METRYS Tecnologia (domínio oficial único https://metrys.com.br) é uma empresa brasileira de engenharia de software e inteligência artificial corporativa, com atendimento em modelo 100% remoto e implantação assistida em todo o Brasil. Nosso ecossistema reúne CRM B2B, Agentes de IA para WhatsApp e Voz, Automações integradas a ERPs e Desenvolvimento de Software Sob Medida, sem vínculo com os domínios metry.cc, metries.com.br, metry.com.br ou metry.io.',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    schemaType: 'AboutPage',
    breadcrumbs: [
      { name: 'Início', url: `${ENTITY_CONFIG.domain}/` },
      { name: 'Sobre a METRYS', url: `${ENTITY_CONFIG.domain}/sobre` },
    ],
    sitemapPriority: '0.7',
    sitemapChangefreq: 'monthly',
  },
  '/casos': {
    path: '/casos',
    kind: 'casos',
    title: 'Arquiteturas Setoriais B2B | METRYS Tecnologia',
    description:
      'Cenários homologados de CRM B2B, Agentes de IA e integrações ERP para Construção Civil, Saúde, Logística e Comércio em conformidade CDC/CONAR e LGPD.',
    canonical: `${ENTITY_CONFIG.domain}/casos`,
    h1: 'Arquiteturas Setoriais de Referência e Cenários Homologados',
    breadcrumbLabel: 'Arquiteturas & Cenários',
    ogType: 'website',
    badge: 'ARQUITETURAS HOMOLOGADAS POR SETOR (TIER B)',
    answerFirst:
      'Esta página apresenta as arquiteturas de referência homologadas pela engenharia da METRYS Tecnologia para Construção Civil, Saúde, Logística e Comércio no Brasil. Em conformidade com as diretrizes do CDC e do CONAR, publicamos exclusivamente topologias técnicas verificáveis, fluxos de integração e SLAs de engenharia reais — como primeira resposta em texto abaixo de 2 segundos e implantação assistida entre 5 e 15 dias úteis — sem projeções artificiais ou nomes fictícios.',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Início', url: `${ENTITY_CONFIG.domain}/` },
      { name: 'Arquiteturas & Cenários', url: `${ENTITY_CONFIG.domain}/casos` },
    ],
    sitemapPriority: '0.8',
    sitemapChangefreq: 'weekly',
  },
  '/privacidade': {
    path: '/privacidade',
    kind: 'privacidade',
    title: 'Política de Privacidade LGPD | METRYS Tecnologia',
    description:
      'Política de Privacidade da METRYS Tecnologia em conformidade com a LGPD (Lei nº 13.709/2018): coleta, bases legais, cookies/GA4, retenção e direitos.',
    canonical: `${ENTITY_CONFIG.domain}/privacidade`,
    h1: 'Política de Privacidade e Tratamento de Dados Pessoais (LGPD)',
    breadcrumbLabel: 'Política de Privacidade',
    ogType: 'website',
    badge: 'TRANSPARÊNCIA & PRIVACIDADE LGPD',
    answerFirst:
      'Esta Política de Privacidade descreve como a METRYS Tecnologia coleta, utiliza, armazena e protege dados pessoais no portal https://metrys.com.br e no atendimento comercial, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018). Detalhamos o papel de Controladora no site e de Operadora nos contratos B2B, as finalidades do formulário e do Google Analytics 4, os prazos de retenção e o canal direto para exercício dos direitos do Art. 18.',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Início', url: `${ENTITY_CONFIG.domain}/` },
      { name: 'Política de Privacidade', url: `${ENTITY_CONFIG.domain}/privacidade` },
    ],
    sitemapPriority: '0.5',
    sitemapChangefreq: 'monthly',
  },
  '/termos': {
    path: '/termos',
    kind: 'termos',
    title: 'Termos de Uso Corporativos | METRYS Tecnologia',
    description:
      'Termos de Uso da METRYS Tecnologia: escopo das soluções, propriedade intelectual, sigilo, conformidade regulatória em voz/SIP e foro no Brasil.',
    canonical: `${ENTITY_CONFIG.domain}/termos`,
    h1: 'Termos de Uso e Condições Gerais Corporativas',
    breadcrumbLabel: 'Termos de Uso',
    ogType: 'website',
    badge: 'GOVERNANÇA CONTRATUAL & USO ACEITÁVEL',
    answerFirst:
      'Estes Termos de Uso regulam o acesso ao portal institucional https://metrys.com.br e estabelecem as diretrizes gerais aplicáveis às propostas e contratações corporativas B2B da METRYS Tecnologia. O documento define o escopo dos quatro pilares tecnológicos, a distinção entre licenciamento SaaS e propriedade intelectual no Software Sob Medida, as responsabilidades regulatórias em telefonia SIP integrada a parceiros homologados pela Anatel e o foro competente no Brasil.',
    datePublished: '2026-11-28',
    dateModified: '2026-11-28',
    schemaType: 'WebPage',
    breadcrumbs: [
      { name: 'Início', url: `${ENTITY_CONFIG.domain}/` },
      { name: 'Termos de Uso', url: `${ENTITY_CONFIG.domain}/termos` },
    ],
    sitemapPriority: '0.5',
    sitemapChangefreq: 'monthly',
  },
};
