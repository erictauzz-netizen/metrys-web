import type { BlogPost } from './types';

export const anatelStirShakenVozIaArticle: BlogPost = {
  slug: 'anatel-stir-shaken-0303-nao-me-perturbe-agentes-voz-ia',
  path: '/blog/anatel-stir-shaken-0303-nao-me-perturbe-agentes-voz-ia',
  pillar: 'agentes-ia-whatsapp-voz',
  pillarLabel: 'Agentes IA & Voz',
  title: 'ANATEL STIR/SHAKEN, 0303, Res. 777/2025 e Não Me Perturbe em Agentes de Voz IA',
  seoTitle: 'ANATEL STIR/SHAKEN, 0303 e Voz IA no Brasil | METRYS',
  description:
    'Governança ANATEL para Voz IA B2B: STIR/SHAKEN Origem Verificada, 0303, Res. 777/2025, anti-robocall, Não Me Perturbe e Procons Estaduais.',
  excerpt:
    'Arquitetura regulatória e de telecomunicação para campanhas ativas e URAs inteligentes no Brasil: três políticas outbound, Origem Verificada, proteção anti-robocall e higienização DNC.',
  datePublished: '2026-11-28',
  dateModified: '2026-11-28',
  authorName: 'Equipe de Engenharia METRYS',
  readingTimeMinutes: 9,
  keywords: [
    'ANATEL STIR SHAKEN Origem Verificada',
    'Resolução ANATEL 777 2025 RGST',
    'código 0303 telemarketing ativo',
    'Não Me Perturbe Procons Estaduais',
    'anti-robocall chamadas curtas',
    'agentes de voz IA B2B',
    'troncos SIP homologados ANATEL',
    'cobranca CDC Art. 42',
  ],
  tldr: [
    'Toda discagem automatizada por Agentes de Voz IA precisa classificar a chamada em três classes jurídicas distintas: telemarketing_ativo, cobranca_cdc42 e operacional_confirmacao sem upsell.',
    'A autenticação criptográfica STIR/SHAKEN (Origem Verificada / ABR Telecom) com Rich Call Data comprova a identidade do CNPJ chamador, enquanto o prefixo 0303 é parametrizado conforme enquadramento na Resolução ANATEL nº 777/2025.',
    'Para evitar bloqueios preventivos de 15 dias por elevada proporção de chamadas curtas abaixo de 6 segundos, a engenharia garante saudação TTS em menos de 1 segundo após 200 OK/RTP, zero chamadas silenciosas e circuit-breaker throttling.',
    'Antes de qualquer tentativa ativa, o motor higieniza o destino no Não Me Perturbe, nos Procons Estaduais e em internal_opt_out com registro em audit_logs; a METRYS fornece apenas a camada de software conectada a operadoras STFC/SMP homologadas.',
  ],
  sections: [
    {
      id: 'tres-politicas-outbound-enquadramento',
      heading: 'As 3 classes de política outbound para Agentes de Voz IA no Brasil',
      answerFirst:
        'Unificar ligações comerciais frias, cobranças e confirmações de agenda sob a mesma regra de discagem cria passivos na ANATEL e no Procon; cada campanha deve ser classificada em telemarketing_ativo, cobranca_cdc42 ou operacional_confirmacao antes da execução.',
      paragraphs: [
        'Em operações B2B e B2C brasileiras, o erro mais comum ao implantar agentes conversacionais por telefonia é tratar toda ligação automatizada como se tivesse a mesma base jurídica e a mesma janela horária. Na prática, uma confirmação de consulta clínica ou de entrega logística solicitada pelo cliente possui natureza transacional completamente distinta de uma abordagem ativa de venda.',
        'Na camada de governança da METRYS, nenhum fluxo outbound é liberado em produção sem receber uma das três classes de política obrigatórias no motor de regras. Essa classificação determina automaticamente o horário permitido de disparo, a obrigatoriedade de código identificável, o nível de checagem em listas de bloqueio e as restrições de conteúdo no roteiro do agente.',
        'Em telemarketing_ativo, o acionamento fica restrito ao horário comercial estrito de segunda a sexta-feira das 08h às 18h e aos sábados das 08h às 13h, respeitando regras setoriais e regionais mais restritivas quando aplicável. Em cobranca_cdc42, o roteiro segue integralmente o Art. 42 do Código de Defesa do Consumidor, proibindo exposição ao ridículo, ameaça, repetição abusiva ou contato em horários incompatíveis com o repouso. Já operacional_confirmacao atende exclusivamente à confirmação de agendamentos, entregas ou chamados em curso, com trava contratual e técnica proibindo qualquer oferta comercial ou upsell durante a ligação.',
      ],
      bullets: [
        'telemarketing_ativo: prospecção e oferta ativa, janela seg–sex das 08h às 18h e sáb das 08h às 13h, sujeita a bloqueio integral DNC.',
        'cobranca_cdc42: negociação e lembretes de adimplência sob CDC Art. 42, sem exposição nem constrangimento e com respeito a opt-out.',
        'operacional_confirmacao: aviso transacional de consulta, visita técnica ou entrega, com proibição estrita de script de upsell.',
      ],
    },
    {
      id: 'stir-shaken-origem-verificada-0303-res-777',
      heading: 'STIR/SHAKEN (Origem Verificada), prefixo 0303 e Resolução ANATEL nº 777/2025',
      answerFirst:
        'A Resolução ANATEL nº 777/2025 (RGST) consolidou a exigência de transparência e rastreabilidade para grandes chamadores acima de 500.000 chamadas mensais, tornando a assinatura STIR/SHAKEN (Origem Verificada) e a parametrização opcional do 0303 pilares de entregabilidade telefônica.',
      paragraphs: [
        'Sem autenticação na rede de telecomunicações, chamadas originadas por sistemas automatizados chegam ao aparelho do destinatário rotuladas como suspeita de fraude ou spam, derrubando drasticamente a taxa de atendimento. O ecossistema STIR/SHAKEN — adotado no Brasil sob o selo Origem Verificada em coordenação com a ABR Telecom — resolve esse problema ao assinar criptograficamente o cabeçalho SIP Identity com certificado associado ao CNPJ da empresa contratante.',
        'Quando combinado ao suporte a Rich Call Data (RCD) nas prestadoras compatíveis, o telefone receptor exibe o nome comercial autenticado, o motivo resumido da chamada e o indicador de verificação antes mesmo do atendimento. Isso reduz rejeições imediatas e diferencia operações corporativas legítimas de discadores clandestinos.',
        'Com a entrada em vigor da Resolução ANATEL nº 777/2025, que aprovou o novo Regulamento Geral dos Serviços de Telecomunicações (RGST), grandes originadores que superam 500.000 chamadas mensais passaram a enfrentar fiscalização mais rigorosa sobre origem de tráfego, uso de numeração e atendimento às medidas cautelares contra chamadas abusivas. Nessa arquitetura, o prefixo 0303 tornou-se opcional conforme a opção regulatória e o plano de numeração da operadora quando a empresa utiliza autenticação verificada e respeita os critérios de identificação exigidos pelas prestadoras.',
      ],
      table: {
        caption: 'Mecanismos regulatórios ANATEL e implementação na camada de Voz IA METRYS',
        headers: ['Requisito Regulatório', 'Escopo na Rede PSTN', 'Risco Sem Governança', 'Arquitetura Aplicada pela METRYS'],
        rows: [
          [
            'STIR/SHAKEN (Origem Verificada)',
            'Assinatura SIP Identity via ABR Telecom e suporte a RCD',
            'Etiqueta de spam e bloqueio por operadoras receptoras',
            'Integração com troncos SIP certificados vinculados ao CNPJ da contratante',
          ],
          [
            'Prefixo 0303 Opcional',
            'Identificação padronizada para ofertas ativas quando aplicável',
            'Incompatibilidade com regras de telemarketing da prestadora',
            'Roteamento parametrizável por classe de campanha junto à operadora parceira',
          ],
          [
            'Resolução ANATEL nº 777/2025 (RGST)',
            'Obrigações de transparência para grandes chamadores (> 500.000/mês)',
            'Multas, suspensão de numeração e medidas cautelares',
            'Telemetria de volume por CNPJ, DID e classe outbound com trilha em audit_logs',
          ],
          [
            'Selo de Origem e Software',
            'Separação entre software de IA e operadora STFC/SMP',
            'Passivo regulatório por exercício irregular de telecom',
            'METRYS entrega camada de software integrada a operadoras homologadas',
          ],
        ],
      },
    },
    {
      id: 'engenharia-anti-robocall-chamadas-curtas',
      heading: 'Engenharia anti-robocall: zero chamadas silenciosas e proteção contra bloqueio de 15 dias',
      answerFirst:
        'Operadoras aplicam bloqueio preventivo de 15 dias quando detectam elevada proporção de chamadas curtas abaixo de 6 segundos; para evitar essa penalidade, o agente TTS inicia a saudação em menos de 1 segundo após 200 OK/RTP com circuit-breaker throttling ativo.',
      paragraphs: [
        'As medidas cautelares da ANATEL miram diretamente o chamado tráfego de robocall e as ligações de "prova de vida" em que o discador derruba a chamada em poucos segundos ou deixa o usuário ouvindo silêncio enquanto busca um operador disponível. Quando um tronco acumula elevada proporção de chamadas curtas com duração inferior a 6 segundos, a prestadora aciona o bloqueio automático de originamento por 15 dias.',
        'Na engenharia de baixa latência da METRYS, eliminamos a causa técnica mais frequente de desligamento precoce: o atraso entre o atendimento e o primeiro áudio. Nossa pipeline pré-aquece a sessão do sintetizador de voz (TTS) e o contexto da chamada durante a fase de sinalização SIP (180 Ringing / 183 Session Progress). Assim que a operadora confirma 200 OK e abre o canal de mídia RTP, o fluxo de saudação começa em menos de 1 segundo, informando de forma natural e clara quem está ligando.',
        'Além disso, proibimos por arquitetura qualquer discagem preditiva que origine ligação sem capacidade instantânea de agente de IA disponível — garantindo zero chamadas silenciosas. Um controlador de concorrência por DID e CNPJ monitora em tempo real a taxa de chamadas abaixo de 6 segundos; caso oscilações de rede ou baixa aderência elevem esse indicador, o circuit-breaker throttling reduz automaticamente a cadência de discagem e alerta a operação antes de atingir qualquer limiar punitivo da operadora.',
      ],
      bullets: [
        'Pré-aquecimento de TTS e buffer de áudio antes do atendimento: saudação iniciada em < 1s após 200 OK / RTP.',
        'Proibição arquitetural de chamadas silenciosas: nenhuma discagem parte sem slot de inferência e mídia alocado.',
        'Circuit-breaker throttling em tempo real: desaceleração automática diante de aumento de desconexões < 6s para prevenir bloqueio de 15 dias.',
      ],
    },
    {
      id: 'higienizacao-nao-me-perturbe-procons-opt-out',
      heading: 'Higienização pré-discagem: Não Me Perturbe, Procons Estaduais e internal_opt_out',
      answerFirst:
        'Toda tentativa ativa deve consultar antes da discagem as bases do Não Me Perturbe, os cadastros dos Procons Estaduais e a lista internal_opt_out do cliente, gravando evidência imutável da checagem em audit_logs.',
      paragraphs: [
        'Mesmo com autenticação STIR/SHAKEN ativa, ligar para titulares que manifestaram oposição ao contato comercial configura infração direta e gera reclamações formais que contaminam a reputação do CNPJ e do DID. Por isso, a verificação de bloqueio não pode depender de exportação esporádica de planilhas antes da campanha.',
        'O orquestrador da METRYS executa um portão síncrono de higienização pré-discagem imediatamente antes de enfileirar cada chamada ativa no tronco SIP. Esse middleware consulta a base nacional do Não Me Perturbe (originalmente voltada a telecom e consignado, mas tratada como filtro preventivo padrão em operações rigorosas), cruza os registros aplicáveis dos Procons Estaduais (programas estaduais de bloqueio de telemarketing como SP, PR, MG e RS) e verifica a tabela internal_opt_out mantida dentro do tenant da contratante.',
        'Se o número solicitou bloqueio por voz ("não me ligue mais"), por comando no WhatsApp ou por formulário, a inclusão em internal_opt_out ocorre em tempo real e passa a valer imediatamente para todas as campanhas futuras. Cada consulta pré-discagem grava em audit_logs o identificador da campanha, o hash do número consultado, o resultado das três bases e o carimbo de tempo, produzindo prova auditável caso haja questionamento administrativo.',
      ],
      bullets: [
        'Consulta automática ao Não Me Perturbe e sincronização periódica das listas de Procons Estaduais.',
        'Atualização instantânea de internal_opt_out por intenção verbal detectada pelo agente ou via WhatsApp.',
        'Registro completo de cada validação pré-discagem em audit_logs com retenção controlada pela contratante.',
      ],
    },
    {
      id: 'arquitetura-integrada-lgpd-disclaimer-telecom',
      heading: 'Integração com WhatsApp, CRM, LGPD e limites do papel de software (STFC/SMP)',
      answerFirst:
        'A METRYS entrega exclusivamente a camada de software, orquestração conversacional e governança LGPD, operando sempre integrada a operadoras e troncos SIP homologados pela ANATEL que detêm as outorgas de STFC ou SMP.',
      paragraphs: [
        'Em projetos B2B de alta complexidade, a telefonia SIP não opera isolada do restante da jornada comercial. Quando um cliente não atende uma confirmação operacional ou pede o envio de documentos durante a ligação, o agente aciona webhooks do METRYS CRM e dispara um template aprovado pela Meta no WhatsApp Business Cloud API, mantendo todo o histórico unificado no mesmo card.',
        'Do ponto de vista da Lei Geral de Proteção de Dados (Lei nº 13.709/2018), toda chamada inicia com aviso transparente sobre o uso de inteligência artificial e eventual gravação, mantendo biometria vocal (voiceprint) desabilitada por padrão e aplicando criptografia AES-256 em repouso e TLS 1.3 / SRTP em trânsito.',
        'É fundamental delimitar responsabilidades regulatórias: o licenciamento de espectro, a portabilidade numérica, a emissão de numeração DID/0303 e o provimento de Serviço Telefônico Fixo Comutado (STFC) ou Serviço Móvel Pessoal (SMP) competem exclusivamente às operadoras parceiras autorizadas pela ANATEL.',
      ],
      callout: {
        title: 'Disclaimer Regulatório STFC / SMP e Papel da METRYS',
        body: 'A METRYS Tecnologia atua estritamente como fornecedora de software e inteligência artificial conversacional. A METRYS não é operadora de telecomunicações STFC nem SMP: toda conectividade PSTN, atribuição de numeração DID e assinatura criptográfica STIR/SHAKEN na rede pública é executada por operadoras e troncos SIP homologados pela ANATEL contratados para a operação.',
        variant: 'compliance',
      },
    },
  ],
  relatedSolutionPath: '/solucoes/agentes-ia-whatsapp-voz',
  relatedPaths: [
    { label: 'Simulador de Agente de IA e Voz', href: '/ferramentas/simulador-agente-ia' },
    { label: 'METRYS AI vs. Take Blip, Zenvia e Zaia', href: '/comparativos/agentes-ia-whatsapp-vs-blip-zenvia-zaia' },
    { label: 'Agentes de IA de Voz, WebRTC e PTT', href: '/blog/agentes-ia-voz-whatsapp-atendimento-b2b' },
    { label: 'WhatsApp Business Calling API (WebRTC)', href: '/blog/whatsapp-business-calling-api-webrtc-voz-ia-b2b' },
    { label: 'Dossiê Segurança & LGPD', href: '/seguranca-lgpd' },
    { label: 'Solicitar Projeto de Voz IA', href: '/#formulario' },
  ],
};
