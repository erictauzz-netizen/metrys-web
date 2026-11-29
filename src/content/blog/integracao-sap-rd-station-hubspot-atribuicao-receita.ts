import type { BlogPost } from './types';

export const integracaoSapRdStationHubspotArticle: BlogPost = {
  slug: 'integracao-sap-rd-station-hubspot-atribuicao-receita',
  path: '/blog/integracao-sap-rd-station-hubspot-atribuicao-receita',
  pillar: 'automacoes-erp',
  pillarLabel: 'Automações & ERP',
  title: 'Integração SAP, RD Station e HubSpot com Atribuição Ponta a Ponta',
  seoTitle: 'Integração SAP, RD Station e HubSpot para B2B | METRYS',
  description:
    'Sincronize SAP Business One/S4HANA, RD Station e HubSpot preservando UTMs, landing page, pedido idempotente e retorno fiscal com DLQ e HMAC.',
  excerpt:
    'Arquitetura bidirecional entre SAP Business One (Service Layer OData v4) ou SAP S/4HANA e RD Station/HubSpot, preservando atribuição first-touch até o faturamento e retorno de NF-e.',
  datePublished: '2026-11-28',
  dateModified: '2026-11-28',
  authorName: 'Equipe de Engenharia METRYS',
  readingTimeMinutes: 9,
  keywords: [
    'integração SAP HubSpot RD Station',
    'SAP Business One Service Layer OData v4',
    'SAP S/4HANA API OData CRM',
    'atribuição receita first-touch UTM',
    'idempotência pedido venda SAP',
    'retorno status fiscal NF-e CRM',
    'webhooks HMAC DLQ SAP',
    'METRYS Automações ERP',
  ],
  tldr: [
    'A sincronização bidirecional conecta SAP Business One (Service Layer OData v4) e SAP S/4HANA (OData) ao RD Station, HubSpot e METRYS CRM sem expor o banco do ERP diretamente na internet.',
    'Metadados de atribuição first-touch — utm_source, utm_medium, utm_campaign, utm_content, utm_term, landing_page, initial_referrer e pillar_interest — são persistidos do primeiro clique até o pedido faturado no SAP.',
    'A criação de Parceiros de Negócio (BusinessPartners) e Pedidos de Venda (Orders) usa chaves determinísticas de idempotência para impedir duplicidade mesmo sob instabilidades de rede.',
    'O retorno de status financeiro e fiscal (NF-e emitida, boleto ou título baixado) fecha o ciclo no CRM e na automação de marketing, com webhooks HMAC-SHA256, DLQ e implantação assistida em 5 a 15 dias úteis.',
  ],
  sections: [
    {
      id: 'desacoplamento-odata-sap-b1-e-s4hana',
      heading: 'Conectando SAP Business One (Service Layer) e S/4HANA sem expor o ERP',
      answerFirst:
        'Integrar marketing e CRM ao SAP exige uma camada intermediária autenticada via OData v4 (Service Layer no Business One ou APIs OData no S/4HANA), evitando gravação direta em tabelas internas e preservando integralmente as travas fiscais e de crédito do ERP.',
      paragraphs: [
        'Em médias e grandes empresas brasileiras, marketing e pré-vendas operam em alta velocidade no RD Station, no HubSpot ou no METRYS CRM, enquanto a governança contábil, fiscal e de estoque reside no SAP Business One ou no SAP S/4HANA. Quando esses dois mundos não conversam via API, o time comercial digita manualmente dados de clientes e itens no ERP após fechar o contrato, gerando atrasos de faturamento e perda total da origem da receita.',
        'Na arquitetura projetada pela METRYS Automações, nenhuma ferramenta externa acessa o banco HANA ou SQL Server diretamente. No SAP Business One, o barramento consome exclusivamente o Service Layer sobre HTTPS com OData v4, gerenciando sessões autenticadas (B1SESSION e ROUTEID), renovação controlada de cookies e paginação de consultas. Já no SAP S/4HANA (Cloud ou On-Premise via Cloud Connector / VPN dedicada), a comunicação utiliza serviços OData oficiais para Business Partner, Sales Order e Billing Document.',
        'Esse desacoplamento garante que todas as validações nativas do SAP — determinação de impostos (ICMS, IPI, PIS/COFINS), bloqueio por limite de crédito, lista de preços por filial e regra de estoque reservado — continuem sob comando exclusivo do ERP, sem exigir substituição de módulos ou alteração de rotinas contábeis.',
      ],
      bullets: [
        'SAP Business One: consumo nativo do Service Layer (OData v4) para BusinessPartners, Orders, Invoices e Items.',
        'SAP S/4HANA: integração via APIs OData corporativas sobre TLS 1.3 ou túnel privado sem exposição pública de portas.',
        'Normalização prévia de payload: validação de CNPJ válido com 14 dígitos, Inscrição Estadual, código de vendedor e condição de pagamento antes do POST no SAP.',
      ],
    },
    {
      id: 'preservacao-atribuicao-first-touch-receita',
      heading: 'Preservação ponta a ponta da atribuição first-touch até o pedido faturado',
      answerFirst:
        'Rastrear ROI real exige gravar landing_page, initial_referrer, pillar_interest e parâmetros UTM no momento da captura do lead e propagar esses identificadores até o objeto de pedido e nota fiscal no SAP, sem sobrescrevê-los em visitas posteriores.',
      paragraphs: [
        'Um problema recorrente em integrações entre RD Station, HubSpot e SAP é a chamada perda de atribuição no meio do funil. O marketing atrai o comprador por busca orgânica, anúncio ou referência de IA, mas o vendedor negocia por dias ou semanas no WhatsApp e fecha o pedido diretamente no ERP. Sem vínculo técnico entre o registro original do CRM e o DocEntry gerado no SAP, o relatório de receita não consegue responder quais canais e páginas geraram faturamento efetivo.',
        'Nossa camada de captura e orquestração resolve esse ponto aplicando persistência first-touch imutável. No instante em que o visitante acessa qualquer página de solução ou artigo técnico, o navegador registra landing_page, initial_referrer, pillar_interest e toda a família utm_* (source, medium, campaign, content, term), além de gerar um external_id único. Quando o formulário é submetido ou a conversa inicia no WhatsApp oficial, esses campos acompanham o registro no CRM e são congelados como origem primária.',
        'Ao avançar o negócio para ganho no pipeline, o middleware grava o external_id e os atributos de campanha em campos de usuário (UDF — User-Defined Fields) no Parceiro de Negócio e no Pedido de Venda do SAP. Dessa maneira, quando a nota fiscal é autorizada, a diretoria consegue cruzar o valor faturado líquido no ERP diretamente com o canal, a campanha e o ponto de entrada original.',
      ],
      bullets: [
        'Atributos preservados: utm_source, utm_medium, utm_campaign, utm_content, utm_term, landing_page, initial_referrer e pillar_interest.',
        'Chave única de correlação (external_id): liga o evento de conversão no CRM/RD/HubSpot ao DocEntry e DocNum do SAP.',
        'Proteção contra sobrescrita: interações subsequentes de remarketing alimentam eventos secundários sem apagar a atribuição first-touch.',
      ],
    },
    {
      id: 'idempotencia-parceiros-e-pedidos-no-sap',
      heading: 'Criação idempotente de Parceiros de Negócio e Pedidos de Venda',
      answerFirst:
        'Em fluxos orientados a eventos entre CRM e SAP, uma segunda tentativa após timeout nunca pode gerar um segundo Pedido de Venda; chaves determinísticas de idempotência associadas a bloqueios de concorrência garantem criação única e segura.',
      paragraphs: [
        'Integrações ingênuas que apenas escutam um webhook do HubSpot ou RD Station e disparam um POST /Orders no SAP Service Layer sofrem um risco operacional grave: se o ERP demorar para responder por sobrecarga ou fechamento contábil e o CRM reenviar o webhook, dois pedidos idênticos entram na fila de separação e faturamento.',
        'Para eliminar duplicidades, o barramento da METRYS aplica uma máquina de estados transacional com chave determinística de idempotência calculada a partir do identificador do negócio no CRM, versão da proposta e CNPJ do cliente. Antes de criar o pedido, o orquestrador consulta o SAP por CNPJ válido com 14 dígitos para decidir entre criar ou atualizar o Parceiro de Negócio (CardCode) e verifica em cache transacional se aquela chave de pedido já recebeu um DocEntry.',
        'Se uma requisição sofrer timeout após o SAP já ter processado a gravação em banco, a etapa de recuperação consulta a referência externa gravada na UDF antes de tentar novo POST. Com isso, tanto a fila de retry exponencial quanto um eventual reprocessamento manual na Dead-Letter Queue tornam-se operações seguras.',
      ],
      table: {
        caption: 'Comparativo arquitetural de integração SAP com RD Station, HubSpot e CRM B2B',
        headers: ['Critério de Engenharia', 'Conectores Genéricos / Planilhas', 'Scripts Pontuais Sem Fila', 'METRYS Automações (SAP + CRM)'],
        rows: [
          [
            'Protocolo SAP suportado',
            'CSV manual ou webhooks básicos sem OData nativo',
            'Chamadas HTTP diretas sem gestão de sessão B1SESSION',
            'Service Layer OData v4 (B1) e APIs OData (S/4HANA)',
          ],
          [
            'Atribuição first-touch até o ERP',
            'Quebrada na passagem do marketing para vendas',
            'Apenas origem genérica sem UTMs ou landing_page',
            'UTMs, landing_page, referrer e external_id gravados em UDF',
          ],
          [
            'Prevenção de pedido duplicado',
            'Conferência visual manual no financeiro',
            'Ausente em caso de timeout e reenvio de webhook',
            'Chave determinística de idempotência + lookup por UDF',
          ],
          [
            'Retorno fiscal e segurança',
            'Sem retorno automático ao CRM; risco de erro',
            'Logs dispersos sem mascaramento LGPD',
            'Webhook HMAC-SHA256, DLQ, status NF-e e audit_logs LGPD',
          ],
        ],
      },
    },
    {
      id: 'retorno-status-fiscal-e-governanca-hmac-dlq',
      heading: 'Retorno de status fiscal para o CRM, webhooks HMAC e fila DLQ',
      answerFirst:
        'A sincronização só se torna bidirecional quando o faturamento e a baixa financeira no SAP retornam automaticamente ao CRM e disparam notificações no WhatsApp oficial, protegidos por assinatura HMAC-SHA256, retry exponencial e Dead-Letter Queue (DLQ).',
      paragraphs: [
        'Integrar apenas da esquerda para a direita (CRM enviando pedidos ao SAP) resolve metade do problema, mas mantém o time comercial no escuro sobre o que foi realmente faturado, cancelado ou devolvido. Quando uma nota fiscal é emitida ou um título entra em atraso no contas a receber, o vendedor precisa visualizar essa mudança diretamente no card do negócio, e a automação de marketing precisa atualizar o estágio de ciclo de vida no RD Station ou HubSpot.',
        'Na direção inversa (SAP para CRM e WhatsApp), um serviço de polling incremental ou listener de eventos consulta documentos fiscais e baixas financeiras desde o último watermark confirmado. Ao detectar uma NF-e autorizada ou mudança de status de entrega, o barramento atualiza as propriedades do negócio no HubSpot/RD Station/METRYS CRM e envia PDF da DANFE, XML ou link de acompanhamento via WhatsApp Cloud API.',
        'Todas as entradas e saídas entre plataformas passam por verificação de assinatura criptográfica HMAC-SHA256, proteção contra replay por timestamp e armazenamento em Dead-Letter Queue (DLQ) sempre que todas as tentativas de retry exponencial esgotarem. Os registros de auditoria aplicam mascaramento de dados pessoais conforme a LGPD, permitindo diagnóstico rápido pela equipe de engenharia sem expor credenciais ou dados sensíveis.',
      ],
      callout: {
        title: 'Implantação assistida sem trocar seu ERP ou CRM atual',
        body: 'A METRYS Automações implanta a camada bidirecional entre SAP Business One / S/4HANA, RD Station, HubSpot, METRYS CRM e WhatsApp oficial em 5 a 15 dias úteis, preservando integrações existentes e regras fiscais homologadas.',
        variant: 'info',
      },
    },
  ],
  relatedSolutionPath: '/solucoes/automacoes-integracoes-erp',
  relatedPaths: [
    { label: 'Integração SAP, HubSpot e RD Station', href: '/integracoes/sap-hubspot-rd-station' },
    { label: 'Orquestração n8n, Make e Webhooks DLQ', href: '/blog/orquestracao-n8n-make-webhooks-assinados-retry-dlq' },
    { label: 'Pipeline Comercial B2B e Atribuição', href: '/blog/pipeline-comercial-b2b-crm-follow-up-automatico' },
    { label: 'Fluxo Interativo WhatsApp, CRM e ERP', href: '/ferramentas/fluxo-integracao-interativo' },
    { label: 'Dossiê Segurança & LGPD', href: '/seguranca-lgpd' },
    { label: 'Solicitar Diagnóstico de Integração', href: '/#formulario' },
  ],
};
