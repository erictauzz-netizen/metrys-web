export interface IntegrationArchitectureItem {
  layer: string;
  protocol: string;
  details: string;
}

export interface IntegrationFlowRow {
  direction: string;
  entity: string;
  mechanism: string;
  reliability: string;
}

export interface IntegrationOnboardingStep {
  phase: string;
  title: string;
  desc: string;
}

export interface IntegrationPageContent {
  path: string;
  subtitle: string;
  stackSummary: string;
  architectureItems: IntegrationArchitectureItem[];
  flowTable: {
    caption: string;
    rows: IntegrationFlowRow[];
  };
  resiliencePillars: Array<{
    title: string;
    desc: string;
  }>;
  lgpdSafeguards: string[];
  onboardingSteps: IntegrationOnboardingStep[];
}

export const INTEGRATIONS_DATA: Record<string, IntegrationPageContent> = {
  '/integracoes/whatsapp-totvs-protheus': {
    path: '/integracoes/whatsapp-totvs-protheus',
    subtitle: 'Conexão bidirecional entre WhatsApp Business Cloud API, CRM B2B e módulos comerciais/fiscais do TOTVS Protheus.',
    stackSummary:
      'Orquestração via WhatsApp Business Cloud API (webhooks HTTPS oficiais), camada de integração METRYS e APIs REST do TOTVS Protheus (FWRest / WSREST / Protheus AppServer), sem expor diretamente o banco SQL do ERP à internet pública.',
    architectureItems: [
      {
        layer: 'Canal Conversacional Oficial',
        protocol: 'WhatsApp Business Cloud API (REST + Webhooks HTTPS)',
        details:
          'Recepção de mensagens de texto, mídias e áudio PTT OGG/Opus com validação de assinatura X-Hub-Signature-256 e envio de templates aprovados pela Meta.',
      },
      {
        layer: 'Camada de ERP Enterprise',
        protocol: 'TOTVS Protheus REST / WSREST / AdvPL Endpoints',
        details:
          'Integração controlada com tabelas e rotinas de Clientes (SA1), Orçamentos/Pedidos de Venda (SC5/SC6), Notas Fiscais (SF2) e Contas a Receber (SE1).',
      },
      {
        layer: 'Orquestração & Fila',
        protocol: 'Workers Assíncronos + TLS 1.3 + Autenticação Token/OAuth2',
        details:
          'Desacoplamento entre eventos do WhatsApp/CRM e gravações no Protheus para evitar sobrecarga de licenças ou travamentos no AppServer em horários de pico.',
      },
    ],
    flowTable: {
      caption: 'Fluxo bidirecional de dados entre WhatsApp Business API, METRYS CRM e TOTVS Protheus',
      rows: [
        {
          direction: 'WhatsApp / CRM → Protheus',
          entity: 'Cadastro de Cliente (SA1) & CNPJ/CPF',
          mechanism: 'Consulta prévia por documento via REST antes de criar ou atualizar registro',
          reliability: 'Idempotência por CNPJ/ID externo evitando cadastros duplicados',
        },
        {
          direction: 'WhatsApp / CRM → Protheus',
          entity: 'Orçamento e Pedido de Venda (SC5 / SC6)',
          mechanism: 'Payload validado com itens, tabela de preço, condição de pagamento e vendedor',
          reliability: 'Fila com retry exponencial e bloqueio de reenvio duplicado',
        },
        {
          direction: 'Protheus → WhatsApp / CRM',
          entity: 'Status de Faturamento e NF-e (SF2)',
          mechanism: 'Polling controlado ou webhook de evento fiscal com envio automático de XML/DANFE',
          reliability: 'Template oficial aprovado e registro da entrega no histórico do card',
        },
        {
          direction: 'Protheus → WhatsApp / CRM',
          entity: 'Títulos em Aberto, Boletos e Pix (SE1)',
          mechanism: 'Disparo operacional de segunda via e lembretes sob regras do CDC Art. 42',
          reliability: 'Trilha auditável de consentimento, janela comercial e opt-out imediato',
        },
      ],
    },
    resiliencePillars: [
      {
        title: 'Webhooks Assinados com HMAC-SHA256',
        desc: 'Toda notificação recebida da Meta Cloud API e de eventos internos passa por verificação criptográfica de assinatura antes de entrar na fila de processamento.',
      },
      {
        title: 'Chaves de Idempotência (Exactly-Once Efetivo)',
        desc: 'Cada requisição de pedido ou cadastro carrega uma chave determinística por evento, impedindo que reenvios por latência do Protheus gerem pedidos duplicados na SC5.',
      },
      {
        title: 'Retry Exponencial + Dead-Letter Queue (DLQ)',
        desc: 'Se o AppServer estiver em janela de manutenção ou retornar erro transitório, o worker executa retentativas espaçadas e isola exceções críticas na DLQ com alerta e replay seguro.',
      },
    ],
    lgpdSafeguards: [
      'Isolamento lógico estrito por tenant (Zero-Data-Leak) sem uso de dados comerciais ou fiscais para treino de modelos públicos',
      'Criptografia AES-256 em repouso para filas e logs transitórios e transporte obrigatório em TLS 1.3',
      'Credenciais do Protheus com menor privilégio (RBAC) e mascaramento de PII/dados bancários em logs de auditoria',
      'Formalização contratual com acordo de sigilo (NDA) e Data Processing Agreement (DPA) conforme LGPD Lei nº 13.709/2018',
    ],
    onboardingSteps: [
      {
        phase: 'Etapa 01',
        title: 'Discovery de Rotinas & Homologação Protheus',
        desc: 'Levantamento dos endpoints REST/AdvPL disponíveis, regras fiscais por filial e credenciais em ambiente de homologação.',
      },
      {
        phase: 'Etapa 02',
        title: 'Mapeamento de Campos & Templates WhatsApp',
        desc: 'Alinhamento de dicionário de dados (SA1, SC5, SF2, SE1) e aprovação dos templates operacionais na WhatsApp Cloud API.',
      },
      {
        phase: 'Etapa 03',
        title: 'Testes Ponta a Ponta com Simulação de Falhas',
        desc: 'Validação de cenários normais, idempotência, timeout simulado e recuperação via Dead-Letter Queue antes da produção.',
      },
      {
        phase: 'Etapa 04',
        title: 'Go-Live Assistido (5 a 15 dias úteis)',
        desc: 'Virada assistida pela engenharia METRYS com acompanhamento em tempo real da equipe fiscal e comercial do cliente.',
      },
    ],
  },
  '/integracoes/whatsapp-omie-bling': {
    path: '/integracoes/whatsapp-omie-bling',
    subtitle: 'Integração nativa entre WhatsApp oficial, agentes de IA, CRM B2B e os ERPs Omie e Bling v3.',
    stackSummary:
      'Conexão direta com a API JSON-RPC/REST v1 do Omie (App Key/App Secret) e com a API v3 do Bling (OAuth2 com renovação automatizada de refresh tokens + REST JSON), unificada ao WhatsApp Business Cloud API.',
    architectureItems: [
      {
        layer: 'Canal WhatsApp & Agente IA',
        protocol: 'WhatsApp Business Cloud API + Orquestração RAG METRYS',
        details:
          'Atendimento comercial 24/7 que entende dúvidas de catálogo, consulta saldo e preço no ERP e transfere propostas aprovadas sem digitação manual.',
      },
      {
        layer: 'Conector Omie ERP',
        protocol: 'Omie JSON-RPC / HTTPS REST v1 com controle de rate limit',
        details:
          'Integração estruturada com cadastros de clientes, produtos, tabela de preços, pedidos de venda, contas a receber, NF-e e NFS-e.',
      },
      {
        layer: 'Conector Bling ERP v3',
        protocol: 'Bling API v3 (OAuth 2.0 Authorization Code + REST JSON)',
        details:
          'Gestão automática de renovação de tokens OAuth2, leitura de webhooks nativos de pedidos/estoque e envio de notas fiscais e links de pagamento.',
      },
    ],
    flowTable: {
      caption: 'Fluxo bidirecional de dados entre WhatsApp oficial, METRYS CRM e ERPs Omie e Bling',
      rows: [
        {
          direction: 'Omie / Bling → WhatsApp / IA',
          entity: 'Estoque, SKU e Tabela de Preços',
          mechanism: 'Leitura em tempo real com cache curto controlado e respeito aos limites de API',
          reliability: 'Resposta comercial precisa sem prometer item indisponível no depósito',
        },
        {
          direction: 'WhatsApp / CRM → Omie / Bling',
          entity: 'Cliente e Pedido de Venda / OS',
          mechanism: 'Gravação via JSON-RPC (Omie) ou POST v3 (Bling) após validação cadastral',
          reliability: 'Chave de idempotência impedindo duplicação em cliques repetidos',
        },
        {
          direction: 'Omie / Bling → WhatsApp / CRM',
          entity: 'NF-e, NFS-e e Código de Rastreio',
          mechanism: 'Webhook de mudança de situação fiscal disparando DANFE/PDF e link no WhatsApp',
          reliability: 'Retry exponencial e notificação estruturada para o cliente final',
        },
        {
          direction: 'Omie / Bling ↔ Financeiro',
          entity: 'Boletos, Pix e Conciliação Bancária',
          mechanism: 'Sincronização de status de liquidação e envio automático de comprovantes/2ª via',
          reliability: 'Logs auditáveis por transação e conciliação sem planilhas manuais',
        },
      ],
    },
    resiliencePillars: [
      {
        title: 'Controle de Rate Limit & Fila Inteligente',
        desc: 'Omie e Bling aplicam limites estritos de requisições por minuto. O barramento da METRYS enfileira e dosa chamadas com backoff automático para evitar erros HTTP 429.',
      },
      {
        title: 'Gestão Segura de OAuth2 (Bling v3) & HMAC',
        desc: 'Tokens OAuth2 são armazenados criptografados em AES-256 com rotação transparente, enquanto webhooks recebidos são validados por assinatura antes da execução.',
      },
      {
        title: 'Idempotência & Dead-Letter Queue (DLQ)',
        desc: 'Falhas temporárias de certificado fiscal ou divergência de NCM/CFOP são isoladas na DLQ com diagnóstico legível para correção e reprocessamento em um clique.',
      },
    ],
    lgpdSafeguards: [
      'Isolamento multi-tenant Zero-Data-Leak: dados de faturamento, clientes e margens jamais alimentam modelos públicos de IA',
      'Criptografia AES-256 para credenciais App Key/Secret e tokens OAuth2 em repouso, com tráfego TLS 1.3',
      'Controle de acesso RBAC no CRM e mascaramento de dados pessoais sensíveis nas trilhas de log',
      'Contratos amparados por NDA, DPA e aderência integral à LGPD (Lei nº 13.709/2018)',
    ],
    onboardingSteps: [
      {
        phase: 'Etapa 01',
        title: 'Conexão Segura ao Omie ou Bling v3',
        desc: 'Configuração de credenciais restritas ou fluxo OAuth2 e mapeamento das categorias financeiras, CFOPs e depósitos.',
      },
      {
        phase: 'Etapa 02',
        title: 'Parametrização de Regras no WhatsApp e CRM',
        desc: 'Definição das etapas do funil que geram pedido no ERP e das regras de consulta de estoque/preço pelo agente de IA.',
      },
      {
        phase: 'Etapa 03',
        title: 'Homologação de Pedidos, Notas e Cobranças',
        desc: 'Testes ponta a ponta em pedidos piloto validando cálculo tributário, geração de boleto/Pix e envio no WhatsApp.',
      },
      {
        phase: 'Etapa 04',
        title: 'Operação Assistida (5 a 15 dias úteis)',
        desc: 'Entrada em produção monitorada pela engenharia METRYS com treinamento prático da equipe comercial e financeira.',
      },
    ],
  },
  '/integracoes/sap-hubspot-rd-station': {
    path: '/integracoes/sap-hubspot-rd-station',
    subtitle: 'Sincronização bidirecional entre SAP Business One / S/4HANA, HubSpot e RD Station com atribuição preservada.',
    stackSummary:
      'Integração corporativa entre SAP Business One (Service Layer OData v4 JSON) ou SAP S/4HANA (OData / API Business Hub / RFC via gateway privado) e os ecossistemas HubSpot CRM (REST v3) e RD Station CRM & Marketing.',
    architectureItems: [
      {
        layer: 'Camada ERP SAP',
        protocol: 'SAP Business One Service Layer (OData v4) / S/4HANA OData REST',
        details:
          'Manipulação padronizada de BusinessPartners, Quotations, Orders e Invoices respeitando bloqueios de crédito, alçadas e regras fiscais brasileiras.',
      },
      {
        layer: 'CRMs e Automação de Marketing',
        protocol: 'HubSpot REST API v3 & Webhooks / RD Station REST API & Webhooks',
        details:
          'Sincronização de contatos, empresas, negócios (deals), pipelines multi-etapa e eventos de conversão entre marketing, pré-vendas e execução fiscal.',
      },
      {
        layer: 'Camada de Atribuição & WhatsApp',
        protocol: 'WhatsApp Business Cloud API + Preservação de UTMs & Referrer',
        details:
          'Captura de origem orgânica/IA (landing_page, initial_referrer, UTMs) preservada do primeiro toque no site/WhatsApp até o faturamento registrado no SAP.',
      },
    ],
    flowTable: {
      caption: 'Fluxo bidirecional entre SAP Business One / S/4HANA, HubSpot e RD Station',
      rows: [
        {
          direction: 'Site / WhatsApp → HubSpot / RD',
          entity: 'Lead + Atribuição First-Touch',
          mechanism: 'Captura automática de UTMs, landing_page, initial_referrer e pilar de interesse',
          reliability: 'Deduplicação por e-mail/CNPJ e preservação integral da origem da receita',
        },
        {
          direction: 'HubSpot / RD → SAP',
          entity: 'BusinessPartner & Pedido de Venda',
          mechanism: 'Gatilho em Deal Won enviando payload validado para Service Layer / OData',
          reliability: 'Chave de idempotência impedindo criação duplicada de pedidos no SAP',
        },
        {
          direction: 'SAP → HubSpot / RD',
          entity: 'Faturamento Realizado & Nota Fiscal',
          mechanism: 'Retorno de status de pedido faturado, número de NF e receita líquida ao CRM',
          reliability: 'Auditoria completa permitindo fechar o ciclo de ROI por canal de aquisição',
        },
        {
          direction: 'SAP → WhatsApp / Comercial',
          entity: 'Status de Aprovação, Crédito e Entrega',
          mechanism: 'Alertas transacionais para executivos e clientes sobre liberação de pedido',
          reliability: 'Retry exponencial e DLQ com log imutável por evento processado',
        },
      ],
    },
    resiliencePillars: [
      {
        title: 'Validação de Webhooks & Contratos Estritos',
        desc: 'Assinaturas HubSpot v3 / HMAC e validação estrita de esquema (CNPJ, inscrição estadual, código de item SAP) antes de submeter transações à Service Layer.',
      },
      {
        title: 'Idempotência & Prevenção de Conflitos Bidirecionais',
        desc: 'Controle de origem de atualização e chave externa compartilhada evitam loops infinitos de sincronização entre HubSpot/RD Station e SAP.',
      },
      {
        title: 'Retry Exponencial, DLQ & Trilha de Auditoria',
        desc: 'Sessões expiradas da Service Layer ou bloqueios de regra de negócio no SAP são tratados com renovação automática, retry e fila DLQ para auditoria da controladoria.',
      },
    ],
    lgpdSafeguards: [
      'Isolamento por tenant (Zero-Data-Leak) e transporte criptografado TLS 1.3 com suporte a conectividade via VPN/IP allowlist quando exigido pela TI',
      'Criptografia AES-256 em repouso para tokens, logs de auditoria e filas de reprocessamento',
      'Segregação de acessos (RBAC) e conformidade rigorosa com a LGPD (Lei nº 13.709/2018) para dados de contatos B2B',
      'Formalização com NDA, DPA e documentação técnica completa de dicionário de dados entregue à equipe de TI',
    ],
    onboardingSteps: [
      {
        phase: 'Etapa 01',
        title: 'Arquitetura & Acesso ao SAP / HubSpot / RD',
        desc: 'Mapeamento de objetos customizados, campos de atribuição UTM, regras fiscais no SAP e escopos OAuth nos CRMs.',
      },
      {
        phase: 'Etapa 02',
        title: 'Contrato de Dados & Chaves de Idempotência',
        desc: 'Definição do fluxo bidirecional sem loops entre marketing, vendas e ERP, incluindo tratamento de bloqueio de crédito.',
      },
      {
        phase: 'Etapa 03',
        title: 'Validação em Sandbox SAP + Pipeline Piloto',
        desc: 'Execução de casos de teste reais de lead-to-cash, estornos e falhas simuladas com replay auditável.',
      },
      {
        phase: 'Etapa 04',
        title: 'Implantação Assistida (5 a 15 dias úteis)',
        desc: 'Ativação em produção acompanhada por engenheiros da METRYS e painel de monitoramento de integridade de eventos.',
      },
    ],
  },
};
