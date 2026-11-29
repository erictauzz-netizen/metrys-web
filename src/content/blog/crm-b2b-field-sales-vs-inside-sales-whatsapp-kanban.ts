import type { BlogPost } from './types';

export const crmB2bFieldVsInsideSalesArticle: BlogPost = {
  slug: 'crm-b2b-field-sales-vs-inside-sales-whatsapp-kanban',
  path: '/blog/crm-b2b-field-sales-vs-inside-sales-whatsapp-kanban',
  pillar: 'crm-b2b',
  pillarLabel: 'CRM B2B',
  title: 'CRM B2B: Field Sales vs. Inside Sales com WhatsApp Oficial e Kanban',
  seoTitle: 'CRM B2B: Field Sales vs. Inside Sales no Kanban | METRYS',
  description:
    'Compare Inside Sales e Field Sales no CRM B2B: SLA menor que 2s no WhatsApp oficial, lead scoring, visitas externas, UTMs e sincronia com o ERP.',
  excerpt:
    'Como desenhar pipelines Kanban distintos para Inside Sales e Field Sales dentro do METRYS CRM, preservando atribuição first-touch, histórico no WhatsApp oficial e integração ao ERP.',
  datePublished: '2026-11-28',
  dateModified: '2026-11-28',
  authorName: 'Equipe de Engenharia METRYS',
  readingTimeMinutes: 8,
  keywords: [
    'CRM B2B Field Sales Inside Sales',
    'funil Kanban WhatsApp oficial',
    'SLA atendimento WhatsApp B2B',
    'lead scoring atribuição first-touch',
    'gestão carteira regional vendas externas',
    'previsão fechamento CRM B2B',
    'integração CRM ERP 5 a 15 dias úteis',
    'METRYS CRM',
  ],
  tldr: [
    'Inside Sales e Field Sales possuem cadências, critérios de passagem e metas de SLA incompatíveis para dividir o mesmo funil Kanban sem segmentação.',
    'Operações de Inside Sales dependem de resposta inicial rápida no WhatsApp oficial (1,2s a 1,8s / < 2s com agente de triagem), lead scoring automático, cadências curtas e reuniões remotas.',
    'Equipes de Field Sales exigem etapas para visita técnica externa, carteira regional e orçamentos complexos, mantendo todas as tratativas no WhatsApp oficial para não perder histórico em aparelhos pessoais.',
    'O METRYS CRM unifica ambos os modelos com atribuição first-touch (landing_page, initial_referrer e UTMs), previsão de fechamento e sincronia com ERP em implantação assistida de 5 a 15 dias úteis.',
  ],
  sections: [
    {
      id: 'por-que-separar-funis-inside-e-field-sales',
      heading: 'Por que Inside Sales e Field Sales não cabem em um único funil genérico',
      answerFirst:
        'Forçar vendedores internos de alta velocidade e consultores externos de campo a usar as mesmas colunas de Kanban distorce a previsão de receita, mascara gargalos de visita técnica e gera abandono do CRM.',
      paragraphs: [
        'Empresas B2B brasileiras nos setores de engenharia, construção civil, indústria, atacado e saúde corporativa frequentemente operam com estrutura comercial híbrida. Uma parte das contas entra por canais digitais ou atendimento receptivo e fecha em poucas interações remotas; outra parte exige levantamento técnico presencial em obra, fábrica ou clínica, aprovação de engenharia e negociação com múltiplos decisores.',
        'Quando a diretoria tenta colocar esses dois fluxos dentro de um único funil Kanban genérico, os indicadores perdem precisão rapidamente. Uma oportunidade de venda externa parada por cinco dias aguardando visita agendada aparece como "atraso de funil" se medida pela régua de Inside Sales, enquanto um lead digital que esfriou em poucas horas acaba esquecido no meio de negociações longas de campo.',
        'No METRYS CRM, a modelagem separa pipelines especializados dentro da mesma base única de empresas e contatos. Isso permite que SDRs e executivos de Inside Sales trabalhem com ritmo ágil de qualificação e passagem de bastão estruturada, enquanto representantes e engenheiros de Field Sales conduzem ciclos consultivos com visibilidade gerencial fiel.',
      ],
      bullets: [
        'Métricas de aging e conversão calibradas separadamente para ciclos curtos remotos e ciclos consultivos presenciais.',
        'Passagem de bastão auditável quando o SDR de Inside Sales qualifica uma conta e agenda visita para o consultor de Field Sales.',
        'Visão consolidada por diretoria sem obrigar cada equipe a preencher etapas artificiais.',
      ],
    },
    {
      id: 'arquitetura-inside-sales-sla-whatsapp-lead-scoring',
      heading: 'Arquitetura de Inside Sales: SLA < 2s no WhatsApp, lead scoring e cadências curtas',
      answerFirst:
        'No funil de Inside Sales, a velocidade da primeira abordagem define o aproveitamento do tráfego pago e orgânico: o WhatsApp oficial com triagem de IA entrega primeira resposta de 1,2s a 1,8s (< 2s) com lead scoring imediato.',
      paragraphs: [
        'Leads B2B que preenchem um formulário técnico ou iniciam conversa pelo WhatsApp raramente aguardam retornos demorados sem consultar concorrentes. Em operações internas de alta demanda, deixar o primeiro contato depender apenas de distribuição manual em fila gera gargalos nos horários de pico e fora do expediente comercial.',
        'Para resolver esse ponto, o METRYS CRM acopla o módulo de Agentes de IA diretamente na porta de entrada da WhatsApp Business Cloud API. Em texto, a primeira resposta contextualizada ocorre entre 1,2s e 1,8s (abaixo de 2 segundos), realizando triagem objetiva de porte, cidade/UF, ERP ou infraestrutura atual e urgência do projeto, sem inventar dados nem prometer escopos fora das diretrizes aprovadas.',
        'Com base nessas respostas e nos atributos preenchidos, o motor de lead scoring pontua a oportunidade em tempo real e a roteia para a coluna inicial do executivo adequado, disparando cadências curtas automatizadas por WhatsApp oficial e agendando reuniões remotas diretamente no card da negociação.',
      ],
      bullets: [
        'SLA técnico de primeira resposta em texto de 1,2s a 1,8s no WhatsApp oficial, disponível 24 horas por dia.',
        'Lead scoring configurável por faturamento estimado, urgência, segmento e aderência técnica.',
        'Cadências curtas estruturadas dentro da janela oficial da Meta ou via templates aprovados com opt-out claro.',
      ],
    },
    {
      id: 'arquitetura-field-sales-visitas-whatsapp-centralizado',
      heading: 'Arquitetura de Field Sales: visitas externas, carteira regional e fim do WhatsApp pessoal',
      answerFirst:
        'Em Field Sales, o maior vazamento de conhecimento acontece quando negociações, fotos de obra e orçamentos ficam presos nos celulares pessoais dos vendedores externos; centralizar tudo no WhatsApp oficial ligado ao Kanban protege a carteira regional.',
      paragraphs: [
        'Vendedores externos e consultores técnicos passam boa parte da semana em trânsito, visitando canteiros de obra, plantas industriais ou centros de distribuição. Por conveniência, acabam enviando áudios, plantas, medições e revisões de proposta pelo próprio aparelho pessoal, deixando o CRM apenas com um resumo superficial preenchido às pressas na sexta-feira.',
        'Essa prática cria dois riscos críticos: a diretoria não enxerga em qual revisão está um orçamento complexo e, caso haja troca de representante regional, anos de contexto comercial e histórico de decisões somem junto com o chip pessoal.',
        'No METRYS CRM, toda comunicação com compradores e engenheiros de campo passa pelo número oficial da empresa via WhatsApp Business Cloud API, com registro automático no histórico do card e vínculo com a carteira regional (UF, microrregião ou segmento). Áudios PTT em formato OGG/Opus e anexos técnicos enviados em campo ficam indexados na linha do tempo da oportunidade, permitindo que engenharia, orçamentação e diretoria acompanhem cada etapa sem interromper o consultor.',
      ],
      table: {
        caption: 'Comparativo arquitetural entre funis Inside Sales e Field Sales no METRYS CRM B2B',
        headers: ['Dimensão Operacional', 'Inside Sales (METRYS CRM)', 'Field Sales (METRYS CRM)'],
        rows: [
          [
            'Porta de Entrada e SLA Inicial',
            'WhatsApp oficial + IA com primeira resposta 1,2s a 1,8s (< 2s)',
            'Qualificação prévia ou indicação com distribuição por carteira regional',
          ],
          [
            'Etapas Típicas do Kanban',
            'Novo Lead -> Triagem IA -> Reunião Remota -> Proposta -> Fechamento',
            'Qualificado -> Visita Agendada -> Levantamento Técnico -> Orçamento Complexo -> Comitê -> Ganho',
          ],
          [
            'Gestão de Mensageria e Áudios',
            'Cadências curtas, templates aprovados e link de agendamento',
            'WhatsApp oficial centralizado no card, preservando áudios e anexos de campo',
          ],
          [
            'Governança de Carteira e Dados',
            'Roteamento por score, fila dinâmica e controle RBAC por squad',
            'Trava por região/CNPJ, histórico protegido contra perda em celular pessoal',
          ],
        ],
      },
    },
    {
      id: 'atribuicao-first-touch-previsao-fechamento',
      heading: 'Atribuição first-touch (landing_page, initial_referrer, UTMs) e previsão de fechamento',
      answerFirst:
        'Preservar landing_page, initial_referrer e parâmetros UTM desde o primeiro acesso até a venda ganha no ERP permite calcular previsão de fechamento realista e saber exatamente quais canais B2B geram receita em Inside e Field Sales.',
      paragraphs: [
        'Negociações B2B consultivas raramente fecham na mesma sessão em que o visitante clicou em um anúncio ou encontrou um artigo técnico no Google, Bing ou mecanismo de busca por IA. Sem persistência de origem na entrada, o CRM registra a oportunidade apenas como "direto" ou atribui o crédito ao último clique de formulário, cegando o investimento de marketing.',
        'Na arquitetura integrada da METRYS, a camada de captura registra dados first-touch na sessão inicial do visitante — preservando `landing_page`, `initial_referrer` e os cinco parâmetros `utm_source`, `utm_medium`, `utm_campaign`, `utm_term` e `utm_content` — e encaminha esses metadados diretamente ao lead e ao card do Kanban.',
        'Com as colunas do Kanban amarradas a critérios objetivos de saída (visita realizada, orçamento validado pela engenharia, aprovação jurídica), os relatórios de previsão de fechamento calculam o pipeline ponderado por etapa, ciclo médio e origem de aquisição com fidelidade auditável.',
      ],
      callout: {
        title: 'Governança de Previsão Comercial e Compliance',
        body: 'Todas as projeções no METRYS CRM refletem exclusivamente dados históricos reais registrados nas colunas do pipeline da própria contratante, com permissões RBAC por gestor e logs de alteração de etapa e valor.',
        variant: 'info',
      },
    },
    {
      id: 'sincronia-erp-implantacao-5-a-15-dias',
      heading: 'Sincronia nativa com ERP e implantação assistida em 5 a 15 dias úteis',
      answerFirst:
        'Ao mover um negócio para ganho em qualquer um dos funis, webhooks idempotentes criam cliente e pedido no ERP (TOTVS, SAP, Omie ou Bling), com implantação assistida completa entre 5 e 15 dias úteis.',
      paragraphs: [
        'Tanto o fechamento ágil de Inside Sales quanto a aprovação de um orçamento complexo de Field Sales convergem para o mesmo gargalo se o pedido precisar ser redigitado no faturamento. Por isso, o METRYS CRM já nasce conectado à camada de automações ERP via webhooks assinados e chaves de idempotência.',
        'Ao marcar a oportunidade como ganha, o sistema valida CNPJ de 14 dígitos, endereço IBGE, condições comerciais e anexos aprovados e envia o pedido diretamente para TOTVS Protheus, SAP, Omie ou Bling, retornando número do pedido, nota fiscal e boletos para o próprio card.',
        'Toda a modelagem dos dois funis, importação de carteiras legadas, conexão com WhatsApp Business API e treinamento prático dos times interno e externo acontece na implantação assistida entre 5 e 15 dias úteis.',
      ],
      bullets: [
        'Mapeamento sob medida das colunas Kanban para Inside Sales e Field Sales sem alterar o ERP.',
        'Capacitação presencial remota em vídeo para SDRs, vendedores de campo e gestores.',
        'Suporte direto via WhatsApp com equipe de engenharia para ajustes pós-go-live.',
      ],
    },
  ],
  relatedSolutionPath: '/solucoes/crm-b2b',
  relatedPaths: [
    { label: 'METRYS CRM vs. HubSpot, RD e Pipedrive', href: '/comparativos/metrys-crm-vs-hubspot-rd-pipedrive-kommo' },
    { label: 'Pipeline B2B, Kanban e Follow-up', href: '/blog/pipeline-comercial-b2b-crm-follow-up-automatico' },
    { label: 'Governança de Follow-up B2B e SLA', href: '/blog/governanca-follow-up-b2b-whatsapp-oficial-sla-pipeline' },
    { label: 'Arquitetura Construção Civil (/casos)', href: '/casos#construcao-civil' },
    { label: 'Diagnóstico Interativo de IA e CRM', href: '/ferramentas/diagnostico-ia-empresa' },
    { label: 'Solicitar Diagnóstico de Funil', href: '/#formulario' },
  ],
};
