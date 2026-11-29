import type { BlogPost } from './types';

export const governancaFollowUpB2bWhatsappArticle: BlogPost = {
  slug: 'governanca-follow-up-b2b-whatsapp-oficial-sla-pipeline',
  path: '/blog/governanca-follow-up-b2b-whatsapp-oficial-sla-pipeline',
  pillar: 'crm-b2b',
  pillarLabel: 'CRM B2B',
  title: 'Governança de Follow-up B2B no WhatsApp Oficial: SLA, Janela e Pipeline',
  seoTitle: 'Governança de Follow-up B2B no WhatsApp e CRM | METRYS',
  description:
    'Elimine leads esquecidos sem bloqueio na Meta: SLA inicial em 1,2s a 1,8s, janela de 24 horas, templates, aging Kanban e handoff ao ERP.',
  excerpt:
    'Como estruturar SLA inicial de atendimento, reabertura por templates aprovados pela Meta, regras de aging no Kanban, handoff com resumo da IA e registro de perda no CRM integrado ao ERP.',
  datePublished: '2026-11-28',
  dateModified: '2026-11-28',
  authorName: 'Equipe de Engenharia METRYS',
  readingTimeMinutes: 8,
  keywords: [
    'governança follow-up B2B WhatsApp',
    'SLA resposta WhatsApp Business API',
    'templates aprovados Meta janela 24 horas',
    'regras aging etapa Kanban CRM',
    'handoff IA para vendedor CRM',
    'motivos de perda pipeline B2B',
    'CRM integrado ERP WhatsApp oficial',
    'METRYS CRM B2B',
  ],
  tldr: [
    'Responder o primeiro contato em 1,2s a 1,8s na janela gratuita de 24 horas da WhatsApp Cloud API evita que o lead esfrie enquanto aguarda retorno manual.',
    'Após encerrar a janela de 24 horas, a retomada só deve ocorrer via templates utilitários ou de marketing previamente aprovados pela Meta, com cadência controlada e opt-out imediato para evitar bloqueios de número.',
    'Regras de aging por etapa do Kanban detectam negócios parados antes que morram, disparando alertas ao vendedor ou reengajamento assistido sobre a totalidade dos leads ativos.',
    'A passagem de bastão (handoff) entrega ao executivo um resumo estruturado pela IA, exige registro obrigatório do motivo de perda no encerramento e sincroniza pedidos aprovados com o ERP em 5 a 15 dias úteis.',
  ],
  sections: [
    {
      id: 'sla-resposta-inicial-e-janela-24-horas',
      heading: 'SLA inicial em 1,2s a 1,8s e proteção na janela de 24 horas da Meta',
      answerFirst:
        'Em vendas B2B pelo WhatsApp oficial, a velocidade da primeira resposta define a retenção do comprador; atender entre 1,2s e 1,8s dentro da janela de 24 horas qualifica o lead no auge do interesse sem custo de template adicional.',
      paragraphs: [
        'Grande parte do investimento comercial em mídia paga, SEO e indicações evapora por um motivo operacional simples: o lead preenche um formulário ou chama no WhatsApp e fica sem resposta qualificada por minutos ou até o dia seguinte. Quando o vendedor finalmente responde, o comprador já avançou na conversa com outro fornecedor.',
        'Por outro lado, automatizar retornos sem critério usando disparos não oficiais ou mensagens em massa gera denúncias de spam, queda na classificação de qualidade da conta comercial e suspensão permanente do número pela Meta. A solução de engenharia consiste em combinar resposta instantânea via Agente de IA na WhatsApp Cloud API oficial com regras rígidas de governança comercial.',
        'Assim que o contato envia a primeira mensagem — abrindo a janela de atendimento de 24 horas — o agente realiza o acolhimento e a triagem inicial em 1,2s a 1,8s no texto, coleta contexto técnico (empresa, segmento, necessidade e urgência) e cria ou atualiza automaticamente o card correspondente no METRYS CRM com toda a atribuição de origem preservada.',
      ],
      bullets: [
        'Cobertura da totalidade dos leads: nenhum contato vindo do site, anúncio ou WhatsApp fica sem registro e acompanhamento.',
        'Atendimento fora do expediente: recepção e qualificação operando 24 horas por dia, sete dias por semana, com agendamento automático para o consultor.',
        'Qualidade da conta Meta protegida: uso exclusivo da API oficial com respeito estrito ao consentimento e solicitação de descadastro.',
      ],
    },
    {
      id: 'templates-aprovados-apos-janela-de-24-horas',
      heading: 'Reabertura segura após 24 horas com templates aprovados pela Meta',
      answerFirst:
        'Quando a janela de conversa de 24 horas expira sem resposta do comprador, o sistema nunca deve enviar texto livre; a retomada precisa usar templates pré-aprovados pela Meta, espaçados por cadência inteligente e interrompidos ao menor sinal de recusa.',
      paragraphs: [
        'Na política oficial da WhatsApp Business Platform, mensagens de texto livre só são entregues enquanto houver uma janela de atendimento de 24 horas aberta pela última mensagem recebida do usuário. Passado esse prazo, tentativas de disparo comum falham na API ou exigem envio de modelos estruturados (Message Templates) submetidos e aprovados pela Meta.',
        'Uma governança madura de follow-up classifica cada retomada na categoria correta — utilidade para confirmações de proposta, agenda técnica ou cobrança prevista, e marketing apenas quando há opt-in explícito e contexto comercial claro. Em vez de bombardear o contato todos os dias, a cadência respeita intervalos progressivos adaptados ao ciclo B2B.',
        'Toda mensagem de retomada registra status de entrega e leitura no card do CRM e inclui mecanismo claro para o interlocutor encerrar o contato caso não tenha mais interesse, atualizando instantaneamente o bloqueio na base para preservar o score verde do número corporativo.',
      ],
      bullets: [
        'Bloco de validação pré-envio: checa se a janela de 24 horas está ativa antes de decidir entre mensagem de sessão ou template aprovado.',
        'Limites de frequência por contato: trava automática impede que dois fluxos ou vendedores disparem templates simultâneos ao mesmo CNPJ.',
        'Sincronia bidirecional: se o cliente responder ao template, a janela de 24 horas reabre e o histórico volta imediatamente para a fila ativa do vendedor.',
      ],
    },
    {
      id: 'regras-aging-kanban-e-handoff-estruturado',
      heading: 'Regras de aging no Kanban e handoff com resumo da IA para o vendedor',
      answerFirst:
        'Definir prazos máximos de permanência (aging) por coluna do Kanban e entregar a passagem de bastão com resumo estruturado da IA impede que propostas envelheçam invisíveis e evita que o cliente precise repetir tudo ao falar com o humano.',
      paragraphs: [
        'Mesmo com o lead qualificado rapidamente na entrada, negócios B2B costumam travar nas etapas intermediárias: "Proposta Enviada", "Aguardando Retorno Técnico" ou "Em Negociação". Sem limites visuais e automáticos de aging, um pipeline cheio de oportunidades antigas gera falsa sensação de saúde comercial.',
        'No METRYS CRM, cada coluna do Kanban carrega um limite próprio de tempo sem interação registrada. Quando um card atinge o limiar de atenção, o sistema sinaliza visualmente o atraso, notifica o responsável e pode acionar um acompanhamento contextualizado com autorização do gestor comercial.',
        'No momento da transição do Agente de IA para o consultor humano (handoff), o CRM anexa um resumo objetivo da conversa contendo perfil da empresa, dor mapeada, volume estimado, sistemas/ERPs já utilizados e próximos passos combinados. O vendedor assume a conversa no mesmo número oficial com contexto completo.',
      ],
      table: {
        caption: 'Governança de follow-up B2B: abordagem informal vs. pipeline governado METRYS',
        headers: ['Etapa do Ciclo', 'WhatsApp Pessoal / Planilha', 'CRM Genérico Sem Governança', 'METRYS CRM + WhatsApp Oficial'],
        rows: [
          [
            'Primeira resposta ao lead',
            'Depende da disponibilidade do vendedor',
            'Notificação por e-mail sem SLA ativo',
            'Triagem IA em 1,2s a 1,8s na janela de 24 horas',
          ],
          [
            'Retomada pós-24 horas',
            'Mensagens manuais com risco de bloqueio',
            'Sem controle de janela Meta ou limite de envio',
            'Templates aprovados Meta + cadência e opt-out',
          ],
          [
            'Handoff e controle de aging',
            'Histórico preso no celular do vendedor',
            'Cards parados sem alerta de envelhecimento',
            'Resumo da IA no card + regras de aging por coluna',
          ],
          [
            'Encerramento e integração ERP',
            'Leads perdidos sem justificativa registrada',
            'Digitação manual de pedidos ganhos no ERP',
            'Motivo de perda obrigatório + sync nativa com ERP',
          ],
        ],
      },
    },
    {
      id: 'motivos-perda-obrigatorios-e-integracao-erp',
      heading: 'Registro obrigatório de motivos de perda e fechamento integrado ao ERP',
      answerFirst:
        'Um funil B2B só melhora suas taxas de conversão quando exige motivo estruturado ao mover negócios para perdido e conecta automaticamente negócios ganhos ao ERP, devolvendo dados reais de receita para marketing e vendas.',
      paragraphs: [
        'Sem taxonomia padronizada de perda — preço fora de orçamento, falta de aderência técnica, prazo de implantação, preferência por concorrente ou contato sem resposta após cadência completa — o gestor não sabe se o gargalo está na qualidade dos leads de mídia, na abordagem comercial ou no produto.',
        'Por isso, o pipeline do METRYS CRM bloqueia o arquivamento de qualquer oportunidade sem a seleção de um motivo de perda categorizado e observação objetiva. Esses dados alimentam o relatório gerencial de conversão por canal de origem e orientam ajustes nas campanhas de aquisição e no script de qualificação da IA.',
        'Na ponta oposta, quando o negócio avança para ganho, a integração nativa com TOTVS, SAP, Omie ou Bling envia os dados do cliente e itens diretamente para faturamento em fluxo auditável, concluindo a implantação assistida desse ecossistema completo em 5 a 15 dias úteis.',
      ],
      callout: {
        title: 'Equilíbrio entre Automação e Contato Humano',
        body: 'Na metodologia METRYS, a IA executa a resposta imediata, o registro em CRM e o acompanhamento disciplinado da totalidade dos leads, liberando os consultores humanos para conduzir reuniões consultivas e negociações complexas.',
        variant: 'info',
      },
    },
    {
      id: 'atribuicao-e-implantacao-crm-whatsapp',
      heading: 'Atribuição first-touch no pipeline e implantação assistida em 5 a 15 dias úteis',
      answerFirst:
        'Conectar a governança de follow-up à captura first-touch de UTMs, landing_page e initial_referrer fecha o ciclo entre mídia, atendimento no WhatsApp oficial e pedido faturado no ERP em 5 a 15 dias úteis.',
      paragraphs: [
        'Sem vincular cada conversa do WhatsApp oficial ao canal que originou o lead, o departamento de marketing otimiza campanhas apenas por volume de cliques e não por receita fechada. No METRYS CRM, os parâmetros de origem permanecem acoplados ao histórico desde a primeira interação até a assinatura do contrato.',
        'A implantação assistida pela nossa engenharia cobre desenho das colunas do Kanban, parametrização dos SLAs de aging, submissão de templates oficiais na Meta e capacitação prática da equipe comercial para adoção imediata sem perda do histórico em andamento.',
      ],
      bullets: [
        'Telemetria ponta a ponta: atribuição preservada até pedidos sincronizados no TOTVS, SAP, Omie ou Bling.',
        'Treinamento operacional: onboarding prático de SDRs, executivos e gestores dentro da janela de 5 a 15 dias úteis.',
        'Conformidade LGPD: registro explícito de opt-in, histórico centralizado na empresa e controle de acesso RBAC.',
      ],
    },
  ],
  relatedSolutionPath: '/solucoes/crm-b2b',
  relatedPaths: [
    { label: 'METRYS CRM B2B', href: '/solucoes/crm-b2b' },
    { label: 'METRYS CRM vs. HubSpot, RD, Pipedrive e Kommo', href: '/comparativos/metrys-crm-vs-hubspot-rd-pipedrive-kommo' },
    { label: 'Field Sales vs. Inside Sales no Kanban', href: '/blog/crm-b2b-field-sales-vs-inside-sales-whatsapp-kanban' },
    { label: 'Pipeline Comercial B2B e Follow-up', href: '/blog/pipeline-comercial-b2b-crm-follow-up-automatico' },
    { label: 'Diagnóstico de IA para Empresas', href: '/ferramentas/diagnostico-ia-empresa' },
    { label: 'Solicitar Implantação de CRM B2B', href: '/#formulario' },
  ],
};
