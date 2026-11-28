export interface ComparisonTableData {
  caption: string;
  columns: [string, string, string, string];
  rows: Array<{
    criterion: string;
    metrys: string;
    peerGroupA: string;
    peerGroupB: string;
  }>;
}

export interface ComparisonAnalysisBlock {
  title: string;
  summary: string;
  points: string[];
}

export interface ComparisonPageContent {
  path: string;
  subtitle: string;
  tableSectionTitle: string;
  tableSectionLead: string;
  table: ComparisonTableData;
  architectureBlocks: ComparisonAnalysisBlock[];
  decisionFit: {
    whenMetrys: string[];
    whenAlternatives: string[];
  };
  relatedSolutions: Array<{ href: string; label: string }>;
  relatedTools: Array<{ href: string; label: string }>;
}

export const COMPARISONS_DATA: Record<string, ComparisonPageContent> = {
  '/comparativos/metrys-crm-vs-hubspot-rd-pipedrive-kommo': {
    path: '/comparativos/metrys-crm-vs-hubspot-rd-pipedrive-kommo',
    subtitle: 'Critérios objetivos de WhatsApp oficial, integração a ERPs brasileiros, governança LGPD e implantação.',
    tableSectionTitle: 'Matriz Comparativa: METRYS CRM vs. CRMs de Mercado',
    tableSectionLead:
      'Comparação factual de arquitetura, canais nativos no Brasil, conectividade com ERPs locais e modelo de implantação.',
    table: {
      caption: 'Comparativo arquitetural entre METRYS CRM B2B, HubSpot, Pipedrive, RD Station CRM, Ploomes e Kommo',
      columns: [
        'Critério B2B Brasil',
        'METRYS CRM B2B',
        'HubSpot / Pipedrive',
        'RD Station CRM / Ploomes / Kommo',
      ],
      rows: [
        {
          criterion: 'Agente de IA WhatsApp e Voz nativo',
          metrys: 'Nativo (texto em 1,2s a 1,8s, áudio OGG/Opus e Voz/URA com RAG Zero-Data-Leak)',
          peerGroupA: 'Requer add-ons pagos ou conectores e bots de terceiros',
          peerGroupB: 'Parcial (majoritariamente focado em chat por regras ou fluxos básicos)',
        },
        {
          criterion: 'Integração nativa com ERPs brasileiros',
          metrys: 'Nativa via METRYS Automações para TOTVS, SAP, Omie e Bling',
          peerGroupA: 'Depende de iPaaS de terceiros ou desenvolvimento externo por projeto',
          peerGroupB: 'Variável conforme plataforma (Ploomes voltado a ERP; demais limitados)',
        },
        {
          criterion: 'Implantação assistida ponta a ponta',
          metrys: '5 a 15 dias úteis com engenharia dedicada e migração guiada',
          peerGroupA: 'Modelo self-serve ou contratação separada de parceiros de consultoria',
          peerGroupB: 'Onboarding padrão em plataforma ou consultoria terceirizada',
        },
        {
          criterion: 'Atribuição de origem e WhatsApp oficial',
          metrys: 'Captura de UTMs, landing page, referrer e histórico vinculado ao card via Cloud API',
          peerGroupA: 'Forte em formulários web e e-mail; WhatsApp frequentemente via extensão externa',
          peerGroupB: 'Kommo focado em mensageria; RD CRM voltado a funil comercial tradicional',
        },
        {
          criterion: 'Adequação LGPD e isolamento de dados',
          metrys: 'Arquitetura Zero-Data-Leak por tenant, criptografia AES-256, NDA e DPA',
          peerGroupA: 'Conformidade SaaS padrão com servidores frequentemente internacionais',
          peerGroupB: 'Conformidade padrão multi-tenant de mercado SaaS',
        },
      ],
    },
    architectureBlocks: [
      {
        title: '1. WhatsApp Oficial e Voz Sem Fragmentar o Histórico',
        summary:
          'Em operações B2B no Brasil, grande parte da negociação acontece fora do e-mail. O METRYS CRM nasce conectado à WhatsApp Business Cloud API e ao módulo METRYS AI para manter todo o contexto comercial unificado.',
        points: [
          'Triagem inicial por IA em texto (1,2s a 1,8s) e áudio PTT antes de acionar o executivo comercial',
          'Registro automático de conversas, propostas e agendamentos diretamente na oportunidade do Kanban',
          'Captura nativa de UTMs, página de entrada (landing page) e canal de referência sem planilhas paralelas',
        ],
      },
      {
        title: '2. Sincronização Direta com o Backoffice Fiscal (TOTVS, SAP, Omie, Bling)',
        summary:
          'CRMs globais costumam parar na etapa de negócio ganho, exigindo digitação manual para faturar pedidos no Brasil. A METRYS integra o funil diretamente ao ERP.',
        points: [
          'Criação idempotente de clientes e pedidos no ERP assim que a proposta é aprovada no funil',
          'Retorno automático de status de faturamento, NF-e/NFS-e e títulos financeiros para o comercial',
          'Webhooks assinados com HMAC, fila de reprocessamento e Dead-Letter Queue (DLQ)',
        ],
      },
      {
        title: '3. Implantação Assistida vs. Projetos Longos de RevOps',
        summary:
          'Operações médias e grandes muitas vezes não possuem equipe interna dedicada de RevOps para configurar objetos customizados, automações e conectores.',
        points: [
          'Desenho conjunto das etapas de Inside Sales e Field Sales com engenheiros da METRYS',
          'Parametrização e testes assistidos entregues em janela típica de 5 a 15 dias úteis',
          'Suporte técnico direto em português sem dependência de múltiplas licenças de iPaaS',
        ],
      },
    ],
    decisionFit: {
      whenMetrys: [
        'Sua operação vende via WhatsApp corporativo e precisa conectar IA, CRM e ERP brasileiro sem redigitação',
        'Você busca implantação assistida por engenharia em 5 a 15 dias úteis sem montar time próprio de RevOps',
        'A diretoria exige isolamento de dados Zero-Data-Leak, NDA, DPA e rastreio real de atribuição até o faturamento',
      ],
      whenAlternatives: [
        'HubSpot pode fazer sentido quando a empresa já opera ecossistema global de Inbound Marketing Enterprise com time interno de RevOps',
        'Pipedrive ou RD Station CRM atendem times que precisam apenas de pipeline enxuto sem integrações ERP ou IA nativa de voz',
        'Kommo pode atender pequenas operações focadas exclusivamente em chat sem demanda de backoffice fiscal brasileiro',
      ],
    },
    relatedSolutions: [
      { href: '/solucoes/crm-b2b', label: 'METRYS CRM B2B' },
      { href: '/solucoes/automacoes-integracoes-erp', label: 'Automações & Integrações ERP' },
      { href: '/seguranca-lgpd', label: 'Segurança & LGPD Zero-Data-Leak' },
    ],
    relatedTools: [
      { href: '/ferramentas/calculadora-roi-automacao', label: 'Calculadora de ROI de Automação' },
      { href: '/ferramentas/diagnostico-ia-empresa', label: 'Diagnóstico de IA B2B' },
    ],
  },
  '/comparativos/agentes-ia-whatsapp-vs-blip-zenvia-zaia': {
    path: '/comparativos/agentes-ia-whatsapp-vs-blip-zenvia-zaia',
    subtitle: 'Análise técnica de WhatsApp texto/áudio, Voz SIP/WebRTC, RAG Zero-Data-Leak, LGPD e ANATEL.',
    tableSectionTitle: 'Matriz Comparativa: METRYS AI vs. Plataformas de Atendimento e Chatbots',
    tableSectionLead:
      'Avaliação factual de canais suportados, latência por protocolo, governança LGPD Art. 11 e integração a ERPs.',
    table: {
      caption: 'Comparativo técnico entre METRYS AI, Take Blip, Zenvia, Botmaker e Zaia',
      columns: [
        'Capacidade Técnica',
        'METRYS AI',
        'Take Blip / Zenvia / Botmaker',
        'Zaia / Chatbots No-Code',
      ],
      rows: [
        {
          criterion: 'Canais e protocolos de áudio e voz',
          metrys: 'WhatsApp (texto + PTT OGG/Opus + Calling API WebRTC), SIP/URA IA (STIR/SHAKEN), Telegram e Web',
          peerGroupA: 'WhatsApp e Web nativos; canais de voz geralmente contratados em módulos enterprise separados',
          peerGroupB: 'Majoritariamente WhatsApp e Webchat baseados em texto',
        },
        {
          criterion: 'Latência alvo por canal',
          metrys: 'Texto em 1,2s a 1,8s | Voz em tempo real de 900 ms a 1,8s P50 | Áudio PTT em 3s a 8s',
          peerGroupA: 'Variável conforme provedor, número de saltos e fila de orquestração',
          peerGroupB: 'Variável conforme fila de webhooks e chamadas a conectores no-code',
        },
        {
          criterion: 'Arquitetura RAG e governança LGPD',
          metrys: 'Isolamento Zero-Data-Leak por tenant, AES-256, Art. 11 LGPD (sem voiceprint por padrão), NDA e DPA',
          peerGroupA: 'Compliance corporativo estruturado em contratos de porte enterprise',
          peerGroupB: 'Foco em autoatendimento SMB com menor profundidade de isolamento dedicado',
        },
        {
          criterion: 'Conformidade regulatória de Voz (Brasil)',
          metrys: 'Software conectado a troncos SIP homologados Anatel com STIR/SHAKEN, DNC e 3 classes outbound',
          peerGroupA: 'Disponível conforme pacote de telefonia e integrações de parceiros',
          peerGroupB: 'Sem cobertura nativa de telefonia SIP regulada ou Calling API WebRTC',
        },
        {
          criterion: 'Conexão nativa com CRM e ERP BR',
          metrys: 'Integrado ao METRYS CRM e aos ERPs TOTVS, SAP, Omie e Bling via webhooks resilientes',
          peerGroupA: 'Exige APIs e webhooks customizados mantidos pela equipe do cliente ou parceiro',
          peerGroupB: 'Dependente de conectores externos como Zapier ou Make',
        },
      ],
    },
    architectureBlocks: [
      {
        title: '1. Separação Clara dos 4 Canais: Texto, Áudio PTT, WebRTC e SIP',
        summary:
          'Muitas plataformas tratam voz e texto como fluxos idênticos. O METRYS AI aplica engenharia específica para cada transporte e codec.',
        points: [
          'WhatsApp Texto (Cloud API): resposta em 1,2s a 1,8s com base RAG corporativa e registro imediato no CRM',
          'WhatsApp Áudio Assíncrono (PTT): processamento e envio em container .ogg/Opus (voice: true) entre 3s e 8s',
          'WhatsApp Calling API (WebRTC/SRTP) e Telefonia SIP/PSTN: latência conversacional P50 entre 900 ms e 1,8s com saudação rápida',
        ],
      },
      {
        title: '2. Blindagem LGPD Art. 5º II, Art. 11 e Regras ANATEL',
        summary:
          'Operações de saúde, cobrança e vendas ativas por voz no Brasil exigem controles jurídicos e técnicos antes do primeiro disparo.',
        points: [
          'Voiceprint biométrico desabilitado por padrão (autenticação via OTP/CRM), evitando coleta desnecessária sob o Art. 11',
          'Segregação entre telemarketing ativo, cobrança (CDC Art. 42) e confirmações operacionais com consulta DNC (Não Me Perturbe e Procons)',
          'Aviso prévio obrigatório de atendimento por IA e gravação na abertura da chamada',
        ],
      },
      {
        title: '3. Engenharia Assistida vs. Construtores de Fluxograma',
        summary:
          'Árvores rígidas de URA e fluxogramas manuais quebram quando o cliente envia áudio longo ou pergunta algo fora do roteiro linear.',
        points: [
          'Implantação assistida por engenheiros em 5 a 15 dias úteis com homologação junto ao time do cliente',
          'Transbordo humano transparente preservando todo o histórico e resumo estruturado no CRM',
          'Zero treinamento de modelos públicos abertos com documentos ou conversas da contratante',
        ],
      },
    ],
    decisionFit: {
      whenMetrys: [
        'Sua empresa precisa unir WhatsApp (texto e PTT), Voz (WebRTC/SIP) e integração direta com CRM e ERP brasileiro',
        'Conformidade estrita com LGPD (Art. 5º II e Art. 11), Zero-Data-Leak e governança ANATEL são requisitos obrigatórios',
        'Você prefere implantação conduzida por especialistas em 5 a 15 dias úteis em vez de construir fluxos do zero',
      ],
      whenAlternatives: [
        'Take Blip ou Zenvia atendem empresas que já possuem squad interna dedicada para manter roteadores de fluxos e integrações enterprise',
        'Construtores no-code como Zaia servem negócios iniciais que desejam montar fluxos simples em formato faça-você-mesmo',
      ],
    },
    relatedSolutions: [
      { href: '/solucoes/agentes-ia-whatsapp-voz', label: 'Agentes de IA WhatsApp e Voz' },
      { href: '/solucoes/crm-b2b', label: 'METRYS CRM B2B' },
      { href: '/seguranca-lgpd', label: 'Segurança & LGPD Zero-Data-Leak' },
    ],
    relatedTools: [
      { href: '/ferramentas/simulador-agente-ia', label: 'Simulador de Agente de IA (WhatsApp & Voz)' },
      { href: '/ferramentas/diagnostico-ia-empresa', label: 'Diagnóstico de IA B2B' },
    ],
  },
  '/comparativos/software-sob-medida-vs-saas-prateleira': {
    path: '/comparativos/software-sob-medida-vs-saas-prateleira',
    subtitle: 'Comparativo arquitetural sobre propriedade intelectual, vendor lock-in, segurança RBAC e TCO B2B.',
    tableSectionTitle: 'Matriz Comparativa: Software Sob Medida vs. SaaS e Fábrica Tradicional',
    tableSectionLead:
      'Critérios objetivos para decidir entre construir plataforma proprietária, contratar SaaS de prateleira ou terceirizar em fábrica tradicional.',
    table: {
      caption: 'Comparativo estratégico entre METRYS Sob Medida, SaaS de Prateleira e Fábrica de Software Tradicional',
      columns: [
        'Dimensão Estratégica',
        'METRYS Sob Medida',
        'SaaS de Prateleira',
        'Fábrica de Software Tradicional',
      ],
      rows: [
        {
          criterion: 'Propriedade intelectual e código-fonte',
          metrys: 'Código-fonte 100% da contratante desde a entrega contratual (zero vendor lock-in)',
          peerGroupA: 'Licenciamento contínuo; sem acesso ao código-fonte ou ao banco interno',
          peerGroupB: 'Variável por contrato; risco de dependência de arquitetura proprietária do fornecedor',
        },
        {
          criterion: 'Stack moderna e padrões de segurança',
          metrys: 'React, TypeScript, Next.js, Node.js, PostgreSQL, RBAC granular, AES-256 e TLS 1.3',
          peerGroupA: 'Caixa-preta controlada integralmente pelo fornecedor SaaS',
          peerGroupB: 'Frequentemente heterogênea ou acoplada a frameworks legados',
        },
        {
          criterion: 'Aderência às regras de negócio B2B',
          metrys: 'Sistema modelado sob medida para aprovações, tabelas fiscais e portais B2B próprios',
          peerGroupA: 'Exige adaptar os processos da empresa às limitações do produto padrão',
          peerGroupB: 'Personalizável, porém frequentemente com escopo engessado em horas fechadas',
        },
        {
          criterion: 'Sinergia nativa com IA e ERPs',
          metrys: 'Nasce integrado ao METRYS AI (WhatsApp/Voz) e aos ERPs TOTVS, SAP, Omie e Bling',
          peerGroupA: 'Integrações avançadas exigem conectores pagos ou planos de camada superior',
          peerGroupB: 'IA e integrações ERP costumam ser vendidas como projetos isolados',
        },
        {
          criterion: 'Cronograma de entrega e visibilidade',
          metrys: 'Sprints ágeis com validações contínuas e primeiro MVP a partir de 30 a 45 dias úteis',
          peerGroupA: 'Ativação rápida apenas para fluxos genéricos sem customização profunda',
          peerGroupB: 'Ciclos tradicionais longos entre especificação e primeira entrega utilizável',
        },
      ],
    },
    architectureBlocks: [
      {
        title: '1. Eliminação Real de Vendor Lock-in e Licenças Escalantes',
        summary:
          'Em operações com dezenas ou centenas de usuários internos, parceiros e clientes B2B, o custo recorrente por assento em SaaS de prateleira cresce de forma desproporcional.',
        points: [
          'Transferência integral do repositório, documentação técnica e esquema de banco de dados para a contratante',
          'Deploy flexível em infraestrutura AWS, Vercel, Azure ou VPC privada da própria empresa',
          'Liberdade para evoluir o produto com equipe interna ou com a própria METRYS sem aprisionamento',
        ],
      },
      {
        title: '2. Segurança Aplicada e Governança LGPD por Construção',
        summary:
          'Portais B2B de clientes, dashboards executivos e sistemas operacionais exigem controle estrito de quem lê e altera cada registro.',
        points: [
          'Controle de acesso baseado em papéis (RBAC) e isolamento multi-tenant validado no servidor',
          'Criptografia AES-256 em repouso, TLS 1.3 em trânsito e trilha de auditoria de operações críticas',
          'Validação de contratos de entrada e saída de APIs REST/GraphQL com foco em confiabilidade',
        ],
      },
      {
        title: '3. Quando o SaaS Ainda é Melhor vs. Quando Construir Sob Medida',
        summary:
          'Software sob medida não precisa substituir processos genéricos de commodity (como folha de pagamento ou e-mail corporativo), e sim o núcleo diferencial do negócio.',
        points: [
          'Mantenha seu ERP contábil/fiscal (TOTVS, SAP, Omie, Bling) e conecte-o via APIs documentadas',
          'Construa sob medida o portal B2B de pedidos, o cockpit operacional ou o módulo de regras comerciais exclusivas',
          'Valide o retorno operacional antes de iniciar usando a Calculadora de ROI e o Diagnóstico METRYS',
        ],
      },
    ],
    decisionFit: {
      whenMetrys: [
        'Planilhas paralelas ou SaaS genéricos travam regras comerciais, aprovações ou atendimento aos clientes B2B',
        'A empresa exige propriedade plena do código-fonte (código-fonte 100% da contratante) e deploy sob seu controle',
        'O projeto precisa nascer integrado a ERPs brasileiros e agentes de IA em WhatsApp/Voz',
      ],
      whenAlternatives: [
        'SaaS de prateleira é a escolha ideal para rotinas padronizadas e sem diferencial competitivo (ex.: escritório de documentos ou folha)',
        'Fábricas tradicionais podem ser avaliadas apenas quando a empresa já possui arquitetura pronta e equipe interna de PM/Tech Lead para gerir demandas',
      ],
    },
    relatedSolutions: [
      { href: '/solucoes/software-sob-medida', label: 'METRYS Software Sob Medida' },
      { href: '/solucoes/automacoes-integracoes-erp', label: 'Automações & Integrações ERP' },
      { href: '/seguranca-lgpd', label: 'Segurança & LGPD Zero-Data-Leak' },
    ],
    relatedTools: [
      { href: '/ferramentas/calculadora-roi-automacao', label: 'Calculadora de ROI de Automação' },
      { href: '/ferramentas/fluxo-integracao-interativo', label: 'Fluxo Interativo WhatsApp, CRM e ERP' },
    ],
  },
};
