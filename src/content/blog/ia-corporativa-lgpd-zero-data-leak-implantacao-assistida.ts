import type { BlogPost } from './types';

export const iaCorporativaLgpdArticle: BlogPost = {
  slug: 'ia-corporativa-lgpd-zero-data-leak-implantacao-assistida',
  path: '/blog/ia-corporativa-lgpd-zero-data-leak-implantacao-assistida',
  pillar: 'seguranca-lgpd',
  pillarLabel: 'Segurança & LGPD',
  title: 'IA Corporativa sob LGPD: Arquitetura Zero-Data-Leak, Voz e Implantação Assistida',
  seoTitle: 'IA Corporativa LGPD Zero-Data-Leak e Voz | METRYS',
  description:
    'Como implantar IA corporativa e voz sob a LGPD (Lei 13.709/2018, Art. 5º II e Art. 11) com arquitetura Zero-Data-Leak, AES-256, TLS 1.3, DPA e NDA.',
  excerpt:
    'Guia técnico e jurídico sobre isolamento RAG multi-tenant, criptografia, governança de dados sensíveis e telefonia na LGPD e implantação assistida em 5 a 15 dias úteis.',
  datePublished: '2026-11-28',
  dateModified: '2026-11-28',
  authorName: 'Equipe de Engenharia METRYS',
  readingTimeMinutes: 8,
  keywords: [
    'IA corporativa LGPD',
    'Zero-Data-Leak',
    'RAG multi-tenant',
    'LGPD Art. 5º II',
    'LGPD Art. 11',
    'voz e telefonia LGPD',
    'DPA e NDA',
    'METRYS Tecnologia',
  ],
  tldr: [
    'A arquitetura Zero-Data-Leak isola índices vetoriais (RAG), prompts e histórico de cada empresa em contexto lógico dedicado, sem compartilhamento entre tenants.',
    'Dados trafegados nos Agentes de IA, CRM e automações não são utilizados para treinar modelos públicos ou de terceiros.',
    'Em voz, telefonia e saúde, a METRYS aplica rigorosamente a Lei nº 13.709/2018 (Art. 5º, inciso II e Art. 11), mantendo biometria vocal desabilitada por padrão e aviso prévio transparente.',
    'A implantação assistida ocorre entre 5 e 15 dias úteis sob NDA e DPA (Contratante como Controladora e METRYS como Operadora).',
  ],
  sections: [
    {
      id: 'arquitetura-rag-zero-data-leak',
      heading: 'O que significa arquitetura RAG Zero-Data-Leak na prática',
      answerFirst:
        'Na engenharia da METRYS, Zero-Data-Leak significa garantir isolamento lógico estrito por tenant em todas as camadas de recuperação de contexto (RAG), proibir o uso de dados corporativos para treinar modelos públicos e aplicar guardrails antes e depois da inferência.',
      paragraphs: [
        'Muitas empresas adiam a adoção de inteligência artificial no atendimento e no comercial por um receio legítimo: enviar tabelas de preço, contratos ou prontuários para ferramentas genéricas e perder o controle sobre onde essa informação fica armazenada. Em ambientes corporativos, o uso informal de interfaces abertas ao consumidor cria risco imediato de vazamento de segredo comercial.',
        'Uma arquitetura RAG (Retrieval-Augmented Generation) corporativa elimina esse problema ao separar o raciocínio linguístico do modelo da base de conhecimento proprietária da empresa. Os documentos internos — manuais técnicos, políticas comerciais, FAQs e catálogos — são indexados em partições isoladas por identificador de tenant.',
        'Antes de consultar o provedor de inferência sob contrato corporativo de zero retenção para treino, a camada de orquestração filtra apenas os trechos autorizados para aquela sessão, aplica regras determinísticas de escopo e bloqueia respostas fora dos limites aprovados pela contratante.',
      ],
      bullets: [
        'Particionamento estrito por tenant: chaves de acesso e coleções vetoriais nunca cruzam fronteiras entre empresas clientes.',
        'Zero treinamento de modelos públicos: cláusula técnica e contratual impedindo reutilização de prompts ou respostas.',
        'Guardrails de domínio: o agente responde apenas com base em fontes homologadas e encaminha exceções a especialistas humanos.',
      ],
    },
    {
      id: 'criptografia-rbac-trilha-auditavel',
      heading: 'Criptografia, RBAC e trilha auditável ponta a ponta',
      answerFirst:
        'A proteção contra acesso indevido exige defesa em profundidade: cifragem AES-256 em repouso, transporte via TLS 1.3 e SRTP em voz, controle de acesso baseado em função (RBAC) e mascaramento de dados sensíveis nos registros técnicos.',
      paragraphs: [
        'Segurança em inteligência artificial não se resume ao modelo de linguagem; ela depende de toda a cadeia que transporta, persiste e exibe os dados. No ecossistema METRYS, bases de dados e armazenamentos de objetos operam com criptografia AES-256 em repouso, enquanto todas as APIs, webhooks e painéis utilizam TLS 1.3.',
        'No controle interno, aplicamos RBAC (Role-Based Access Control) seguindo o princípio do menor privilégio. Operadores de atendimento visualizam apenas o histórico necessário para o suporte ou negociação, ao passo que gestores e auditores contam com visões específicas e rastreáveis.',
        'Além disso, logs operacionais passam por redação automática de PII e PHI (como CPF, e-mail completo ou identificadores clínicos sensíveis), mantendo em audit_logs a rastreabilidade de eventos sem transformar arquivos de depuração em repositórios vulneráveis.',
      ],
      bullets: [
        'AES-256 para armazenamento persistente de conversas, documentos e metadados operacionais.',
        'TLS 1.3 em APIs REST/webhooks e SRTP/WebRTC criptografado em fluxos de mídia e voz.',
        'Mascaramento de PII/PHI em logs técnicos e revogação imediata de sessões e tokens.',
      ],
    },
    {
      id: 'voz-telefonia-dados-sensiveis-lgpd',
      heading: 'Voz, Telefonia e Dados Sensíveis na LGPD (Art. 5º, inciso II e Art. 11)',
      answerFirst:
        'Operações automatizadas de voz e saúde exigem enquadramento rigoroso na Lei nº 13.709/2018 (LGPD): o Art. 5º, inciso II classifica dados de saúde e biométricos como sensíveis, e o Art. 11 veda o Legítimo Interesse como base legal.',
      paragraphs: [
        'Quando um agente de IA evolui do texto para áudio assíncrono (PTT no WhatsApp) ou chamadas de voz e telefonia (WebRTC e troncos SIP), a governança jurídica precisa acompanhar a arquitetura técnica. Áudios contêm a voz humana — que pode ser tratada como dado biométrico se usada para identificação inequívoca — e frequentemente carregam informações de saúde em clínicas e laboratórios.',
        'Pelo Art. 5º, inciso II da LGPD, são dados pessoais sensíveis aqueles referentes à saúde ou dado genético ou biométrico vinculado a pessoa natural. Já o Art. 11 determina que o tratamento de dados sensíveis só pode ocorrer mediante consentimento específico e destacado ou nas hipóteses taxativas do inciso II, como a tutela da saúde (Art. 11, II, "f") realizada por profissionais ou serviços de saúde.',
        'Na engenharia da METRYS, a biometria vocal (voiceprint) permanece desabilitada por padrão. Os agentes operam sobre transcrição semântica e detecção de intenção para conduzir o atendimento, utilizando OTP ou validação cadastral no CRM quando é necessário autenticar o interlocutor — evitando a criação desnecessária de banco biométrico.',
        'Em paralelo, garantimos transparência ativa conforme o Art. 6º, inciso VI e o Art. 9º da LGPD: toda interação por voz ou mensageria inicia com aviso prévio claro informando tratar-se de atendimento automatizado por inteligência artificial e eventual gravação, além de aplicar política de retenção com expurgo programado (TTL configurável em dias corridos) para áudios PTT e gravações SIP.',
      ],
      bullets: [
        'Art. 5º, inciso II e Art. 11: vedação de Legítimo Interesse para dados sensíveis; suporte a fluxos sob tutela da saúde ou consentimento explícito.',
        'Biometria vocal (voiceprint) desabilitada por padrão; ativação apenas sob escopo contratual específico e base legal validada.',
        'Transparência ativa (Art. 6º, VI e Art. 9º): aviso prévio obrigatório de atendimento por IA e gravação no início da chamada.',
        'Expurgo programado (TTL): áudios e gravações seguem janela de retenção definida pelo Controlador no DPA.',
      ],
      callout: {
        title: 'Papel da METRYS em Telefonia e Voz',
        body: 'A METRYS Tecnologia fornece a camada de software e IA conversacional integrada a operadoras e troncos SIP parceiros homologados pela Anatel, atuando como Operadora de dados nos termos do DPA firmado com a contratante.',
        variant: 'compliance',
      },
    },
    {
      id: 'matriz-controles-tecnicos-juridicos',
      heading: 'Matriz de Controles Técnicos e Jurídicos',
      answerFirst:
        'A conformidade contínua em IA corporativa resulta da combinação entre controles arquiteturais verificáveis em código e instrumentos contratuais claros entre Controladora e Operadora.',
      paragraphs: [
        'Para facilitar a homologação junto aos times de Segurança da Informação, Compliance e Encarregado de Dados (DPO) da empresa contratante, estruturamos nossa governança na matriz abaixo, alinhada integralmente ao nosso dossiê técnico em /seguranca-lgpd.',
      ],
      table: {
        caption:
          'Matriz de controles técnicos Zero-Data-Leak e conformidade LGPD para IA corporativa e voz',
        headers: ['Domínio de Controle', 'Implementação Técnica METRYS', 'Referência LGPD / Governança'],
        rows: [
          [
            'Isolamento Multi-Tenant & RAG',
            'Índices vetoriais e chaves segregados por empresa; zero treino em modelos públicos',
            'Zero-Data-Leak / LGPD Art. 46',
          ],
          [
            'Criptografia de Dados e Mídia',
            'AES-256 em repouso; TLS 1.3 em APIs e SRTP/WebRTC em fluxos de voz',
            'Segurança e sigilo ponta a ponta',
          ],
          [
            'Dados Sensíveis, Saúde e Voz',
            'Voiceprint desligado por padrão; redação de PII/PHI; aviso prévio e TTL de expurgo',
            'LGPD Art. 5º, II, Art. 6º, VI, Art. 9º e Art. 11',
          ],
          [
            'Instrumentos Contratuais',
            'NDA desde o diagnóstico técnico e DPA com definição de suboperadores e incidentes',
            'Controladora vs. Operadora (LGPD Art. 39 e 42)',
          ],
        ],
      },
    },
    {
      id: 'implantacao-assistida-5-a-15-dias',
      heading: 'Implantação assistida em 5 a 15 dias úteis sem expor a operação',
      answerFirst:
        'A entrada em produção assistida acontece entre 5 e 15 dias úteis por meio de homologação em ambiente isolado, validação conjunta de respostas e acompanhamento técnico direto antes da abertura ao público.',
      paragraphs: [
        'Projetos de IA corporativa falham quando são colocados no ar sem fase de testes controlados ou sem alinhamento com o jurídico da empresa. Por isso, o onboarding assistido da METRYS segue quatro etapas objetivas.',
        'Na primeira etapa, assinamos o NDA e conduzimos o levantamento de regras de negócio, fluxos de exceção e sistemas integrados (CRM, agendas ou ERPs). Na segunda, configuramos o ambiente isolado de homologação com a base documental validada e executamos testes de carga, latência e aderência às políticas da marca.',
        'Na terceira etapa, treinamos a equipe comercial ou de atendimento para operar o transbordo humano no CRM com contexto completo. Por fim, na quarta etapa, realizamos o go-live assistido com monitoramento em tempo real e ajustes finos baseados em conversas reais auditadas.',
      ],
      bullets: [
        'Etapa 1: Discovery técnico e jurídico sob NDA + definição do anexo DPA.',
        'Etapa 2: Parametrização RAG, guardrails, avisos LGPD e testes em ambiente isolado.',
        'Etapa 3: Capacitação da equipe interna para handoff e operação no CRM.',
        'Etapa 4: Go-live assistido em 5 a 15 dias úteis com acompanhamento contínuo.',
      ],
    },
  ],
  relatedSolutionPath: '/solucoes/agentes-ia-whatsapp-voz',
  relatedPaths: [
    { label: 'Dossiê Técnico Segurança & LGPD', href: '/seguranca-lgpd' },
    { label: 'Política de Privacidade LGPD', href: '/privacidade' },
    { label: 'Agentes de IA para WhatsApp e Voz', href: '/solucoes/agentes-ia-whatsapp-voz' },
    { label: 'Guia Técnico de Voz IA, WebRTC e ANATEL', href: '/blog/agentes-ia-voz-whatsapp-atendimento-b2b' },
    { label: 'Solicitar Revisão de Segurança e DPA', href: '/#formulario' },
  ],
};
