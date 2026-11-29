import type { BlogPost } from './types';

export const arquiteturaRagMultiTenantZeroDataLeakArticle: BlogPost = {
  slug: 'arquitetura-rag-corporativa-multi-tenant-guardrails-zero-data-leak',
  path: '/blog/arquitetura-rag-corporativa-multi-tenant-guardrails-zero-data-leak',
  pillar: 'seguranca-lgpd',
  pillarLabel: 'Segurança & LGPD',
  title: 'Arquitetura RAG Corporativa Multi-Tenant: Guardrails e Zero-Data-Leak',
  seoTitle: 'Arquitetura RAG Multi-Tenant e Zero-Data-Leak | METRYS',
  description:
    'Como estruturar RAG corporativo em produção: partição vetorial por tenant, RBAC na recuperação, guardrails anti-vazamento e resposta < 2s.',
  excerpt:
    'Anatomia técnica de RAG corporativo em produção: ingestão controlada de PDFs e tabelas de preço, particionamento vetorial isolado por tenant, RBAC na busca, guardrails e auditoria LGPD.',
  datePublished: '2026-11-28',
  dateModified: '2026-11-28',
  authorName: 'Equipe de Engenharia METRYS',
  readingTimeMinutes: 9,
  keywords: [
    'arquitetura RAG corporativa multi-tenant',
    'Zero-Data-Leak inteligência artificial',
    'particionamento vetorial isolado tenant',
    'RBAC recuperação vetorial documentos',
    'guardrails alucinação prompt injection',
    'zero retenção treino modelos públicos',
    'latência RAG WhatsApp menor 2 segundos',
    'auditoria LGPD IA corporativa',
  ],
  tldr: [
    'RAG corporativo seguro separa ingestão, indexação vetorial particionada por tenant e autorização RBAC antes de montar o contexto enviado ao modelo de linguagem.',
    'Catálogos, PDFs técnicos, tabelas de preço e consultas SQL/ERP passam por higienização e chunking semântico com metadados de classificação e vigência.',
    'Guardrails pré e pós-inferência bloqueiam prompt injection, restringem respostas ao contexto recuperado (aterramento factual) e impedem vazamento de instruções internas ou dados de terceiros.',
    'Com cache semântico, busca híbrida otimizada e zero retenção para treino em modelos públicos, o pipeline mantém latência de 1,2s a 1,8s (< 2s) em texto com trilha completa em audit_logs.',
  ],
  sections: [
    {
      id: 'ingestao-segura-catalogos-pdfs-e-erp',
      heading: 'Ingestão segura de catálogos, PDFs técnicos, tabelas de preço e SQL/ERP',
      answerFirst:
        'A confiabilidade de um sistema RAG começa antes da consulta: documentos não estruturados e dados dinâmicos do ERP precisam passar por validação de origem, versionamento, normalização de tabelas e separação estrita entre conhecimento estático e dado transacional em tempo real.',
      paragraphs: [
        'Muitos projetos piloto de inteligência artificial falham ao passar para produção porque despejam PDFs brutos, planilhas desatualizadas e manuais antigos dentro de um único repositório vetorial. Quando tabelas de preço se quebram no meio de um recorte arbitrário de caracteres ou versões obsoletas permanecem indexadas, o agente passa a responder valores incorretos e especificações vencidas.',
        'Na engenharia da METRYS, o pipeline de ingestão distingue duas classes de informação. Materiais técnicos e comerciais — como catálogos de produtos, fichas técnicas em PDF, manuais de garantia e políticas de atendimento — passam por extração consciente de layout (preservando cabeçalhos, listas e tabelas em Markdown estruturado), chunking semântico e rotulagem de metadados com tenant_id, categoria, departamento, data de vigência e hash de versão.',
        'Já informações altamente voláteis — como saldo de estoque por filial, preço líquido por CNPJ, status de pedido ou segunda via de boleto — nunca são embutidas no índice vetorial estático. Para esses casos, o orquestrador executa consultas parametrizadas via API segura ao ERP ou banco SQL em tempo real, aplicando controle de permissões do solicitante antes de apresentar o resultado ao LLM.',
      ],
      bullets: [
        'Pipeline de ingestão versionado: reindexação incremental substitui automaticamente documentos revogados sem deixar chunks órfãos.',
        'Preservação de tabelas e SKUs: bloqueia fragmentação de especificações técnicas ou códigos fiscais entre chunks adjacentes.',
        'Separação RAG vs. Tool Calling ERP: preço vigente, crédito e estoque são consultados ao vivo via API, jamais em PDF vencido.',
      ],
    },
    {
      id: 'particionamento-vetorial-e-rbac-na-recuperacao',
      heading: 'Particionamento vetorial por tenant e RBAC em nível de documento (Zero-Data-Leak)',
      answerFirst:
        'Garantir Zero-Data-Leak exige que o isolamento por tenant e as permissões RBAC sejam impostos no plano de dados da busca vetorial (pré-filtragem obrigatória e namespaces isolados), jamais confiando em instruções no prompt para esconder documentos.',
      paragraphs: [
        'Pedir em um prompt de sistema para o modelo "não mostrar dados de outras empresas" não oferece qualquer garantia de segurança. Se um vetor de busca recuperar trechos de outro cliente ou de um diretório restrito da diretoria e injetá-los na janela de contexto, o vazamento já ocorreu na camada de recuperação.',
        'Nossa arquitetura Zero-Data-Leak impõe isolamento físico ou lógico rigoroso por organização. Cada cliente opera com namespace/collection dedicado ou particionamento obrigatório por tenant_id validado no servidor a partir do token autenticado, impedindo qualquer consulta transversal entre empresas.',
        'Além do isolamento entre empresas, aplicamos controle de acesso baseado em papéis (RBAC) em nível de documento durante a fase de recuperação. Um agente público no WhatsApp comercial recupera apenas catálogos públicos e regras de atendimento externo, enquanto um copiloto interno autenticado pelo gestor financeiro ou de engenharia acessa políticas internas compatíveis com seu nível de permissão — com filtragem aplicada antes do cálculo de similaridade ou na cláusula WHERE da consulta vetorial.',
      ],
      bullets: [
        'Pré-filtragem determinística (pre-filtering): o motor vetorial só avalia vetores pertencentes ao tenant_id e aos papéis autorizados.',
        'Zero compartilhamento de memória: contextos de sessão, embeddings e históricos de conversa permanecem estritamente segregados.',
        'Criptografia AES-256 e TLS 1.3: proteção dos índices vetoriais, metadados e chamadas de inferência ponta a ponta.',
      ],
    },
    {
      id: 'guardrails-pre-e-pos-inferencia-contra-alucinacoes',
      heading: 'Guardrails pré e pós-inferência contra alucinações e vazamento de prompt',
      answerFirst:
        'Um agente corporativo em produção precisa de barreiras determinísticas antes e depois da chamada ao LLM: detecção de prompt injection na entrada, verificação de aterramento factual nas fontes recuperadas e mascaramento de dados restritos na saída.',
      paragraphs: [
        'Usuários mal-intencionados ou entradas acidentais podem tentar induzir o modelo a ignorar instruções corporativas, revelar prompts internos ou inventar condições comerciais inexistentes. Por isso, o modelo de linguagem nunca fica exposto diretamente à entrada bruta sem camadas intermediárias de proteção.',
        'Antes da inferência, um classificador leve inspeciona a mensagem recebida em busca de padrões de jailbreak, tentativa de extração de instruções internas e injeção de comandos. Em seguida, o estágio de recuperação avalia a pontuação de relevância dos chunks retornados; se nenhum documento atingir o limiar mínimo de confiança, o orquestrador aborta a geração livre e aciona resposta segura de fallback ou transbordo humano.',
        'Após a geração da resposta pelo modelo, guardrails de pós-inferência validam que valores monetários, prazos de entrega e regras contratuais citados correspondem aos dados retornados pelas ferramentas do ERP ou pelos trechos indexados, além de aplicar filtros de regex e políticas contra vazamento de chaves, URLs internas ou dados pessoais indevidos.',
      ],
      table: {
        caption: 'Comparação de segurança entre chatbots RAG genéricos e arquitetura METRYS Zero-Data-Leak',
        headers: ['Camada de Proteção', 'Assistente Genérico / Prompt Simples', 'RAG Básico Sem RBAC', 'METRYS RAG Zero-Data-Leak'],
        rows: [
          [
            'Isolamento de dados e treino',
            'Risco de retenção em planos públicos de consumo',
            'Índice único compartilhado sem filtro estrito',
            'Zero retenção para treino; partição isolada por tenant',
          ],
          [
            'Controle de acesso (RBAC)',
            'Inexistente; todos os usuários veem tudo',
            'Tentativa via instrução textual no prompt',
            'RBAC pré-filtro em nível de documento no servidor',
          ],
          [
            'Combate à alucinação',
            'Geração aberta sem citação ou limiar de corte',
            'Sem verificação pós-inferência contra ERP',
            'Limiar de confiança + validação cruzada + fallback',
          ],
          [
            'Latência e auditoria LGPD',
            'Variável sem rastreabilidade de fontes',
            'Logs sem mascaramento ou controle de TTL',
            '1,2s a 1,8s (< 2s) em texto + audit_logs mascarados',
          ],
        ],
      },
    },
    {
      id: 'latencia-menor-2s-zero-retencao-e-auditoria-lgpd',
      heading: 'Latência abaixo de 2 segundos, zero retenção em modelos públicos e auditoria LGPD',
      answerFirst:
        'Segurança e velocidade caminham juntas quando a busca híbrida (vetorial + lexical), o reranqueamento enxuto e a conexão persistente com endpoints corporativos de zero retenção operam dentro de um orçamento rigoroso de latência de 1,2s a 1,8s em texto.',
      paragraphs: [
        'Camadas pesadas de validação não podem transformar o atendimento no WhatsApp em uma fila lenta. O orçamento de latência da METRYS distribui milissegundos com precisão: detecção de intenção e guardrails de entrada executam em dezenas de milissegundos, a busca híbrida no índice particionado recupera os top trechos em baixa latência e o streaming de tokens reduz o tempo até o primeiro caractere útil, mantendo a entrega completa em texto entre 1,2s e 1,8s.',
        'Contratualmente e tecnicamente, todas as integrações com provedores de modelos fundacionais utilizam endpoints corporativos com cláusula explícita de zero retenção para treinamento (zero data retention for training) ou modelos hospedados em VPC privada sob controle dedicado.',
        'Cada turno de conversa registra em audit_logs quais IDs de documentos e quais chamadas de ERP sustentaram aquela resposta, com mascaramento automático de PII/PHI e prazo de retenção (TTL) alinhado ao DPA e à Lei nº 13.709/2018 (LGPD).',
      ],
      callout: {
        title: 'Conformidade LGPD e Governança Zero-Data-Leak',
        body: 'Na arquitetura da METRYS, seus catálogos, tabelas de preço, históricos comerciais e dados pessoais nunca alimentam o treinamento de modelos públicos abertos. Todo ambiente opera com isolamento por tenant, NDA, DPA e implantação assistida em 5 a 15 dias úteis.',
        variant: 'compliance',
      },
    },
    {
      id: 'avaliacao-continua-e-implantacao-assistida-rag',
      heading: 'Avaliação contínua de qualidade (RAGAS) e implantação em 5 a 15 dias úteis',
      answerFirst:
        'Antes de liberar um agente RAG em produção, a engenharia executa bateria de testes de fidelidade ao contexto, precisão de recuperação e resistência a ataques adversariais, concluindo a implantação assistida entre 5 e 15 dias úteis.',
      paragraphs: [
        'Diferente de integrações improvisadas que dependem de validação manual esporádica, o pipeline da METRYS mede continuamente taxa de acertos na recuperação semântica, aderência da resposta ao trecho recuperado e ausência de citações inventadas sobre preços ou normas técnicas.',
        'Durante a janela de implantação de 5 a 15 dias úteis, nossa equipe estrutura a taxonomia documental da contratante, configura os perfis RBAC por canal, valida os fluxos de transbordo humano no CRM e homologa os cenários críticos em conjunto com os gestores antes da virada para atendimento real.',
      ],
      bullets: [
        'Conjunto dourado de validação: perguntas reais de clientes e casos de borda testados antes de cada atualização de base.',
        'Transbordo automático: dúvidas fora da base homologada seguem imediatamente para consultor humano no CRM.',
        'Pacote contratual completo: formalização com NDA, DPA e regras explícitas de retenção e expurgo TTL.',
      ],
    },
  ],
  relatedSolutionPath: '/seguranca-lgpd',
  relatedPaths: [
    { label: 'Dossiê Segurança & LGPD Zero-Data-Leak', href: '/seguranca-lgpd' },
    { label: 'IA Corporativa sob LGPD e Zero-Data-Leak', href: '/blog/ia-corporativa-lgpd-zero-data-leak-implantacao-assistida' },
    { label: 'LGPD Art. 5º II e Art. 11 em Voz IA e Saúde', href: '/blog/lgpd-art-5-ii-art-11-dados-sensiveis-saude-biometria-voz-ia' },
    { label: 'METRYS Agentes de IA & Voz', href: '/solucoes/agentes-ia-whatsapp-voz' },
    { label: 'Simulador de Agente de IA', href: '/ferramentas/simulador-agente-ia' },
    { label: 'Solicitar Arquitetura RAG Segura', href: '/#formulario' },
  ],
};
