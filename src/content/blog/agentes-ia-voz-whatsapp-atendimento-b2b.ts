import type { BlogPost } from './types';

export const agentesIaVozWhatsappB2bArticle: BlogPost = {
  slug: 'agentes-ia-voz-whatsapp-atendimento-b2b',
  path: '/blog/agentes-ia-voz-whatsapp-atendimento-b2b',
  pillar: 'agentes-ia-whatsapp-voz',
  pillarLabel: 'Agentes IA & Voz',
  title: 'Agentes de IA de Voz e WhatsApp B2B: WebRTC, PTT OGG/Opus, ANATEL STIR/SHAKEN e LGPD',
  seoTitle: 'Agentes de IA por Voz, WebRTC e ANATEL B2B | METRYS',
  description:
    'Arquitetura de Voz IA B2B: WhatsApp PTT OGG/Opus, Calling API WebRTC, SIP/PSTN com STIR/SHAKEN, Não Me Perturbe, Procons e LGPD Art. 5º II e 11.',
  excerpt:
    'Especificação técnica e regulatória completa de mensageria e voz em produção no Brasil: codecs, WebRTC, telefonia SIP, ANATEL STIR/SHAKEN, higienização DNC e LGPD.',
  datePublished: '2026-11-28',
  dateModified: '2026-11-28',
  authorName: 'Equipe de Engenharia METRYS',
  readingTimeMinutes: 10,
  keywords: [
    'agentes de IA de voz B2B',
    'WhatsApp Calling API WebRTC',
    'WhatsApp PTT OGG Opus',
    'ANATEL STIR SHAKEN',
    'Resolução ANATEL 777 2025',
    'Não Me Perturbe Procons',
    'LGPD voz Art. 5º II Art. 11',
    'troncos SIP homologados',
  ],
  tldr: [
    'Operações B2B maduras separam claramente quatro canais: WhatsApp Texto (1,2s–1,8s), Áudio PTT .ogg/Opus (3,0s–8,0s), WhatsApp Business Calling API via WebRTC (900 ms–1,7s P50) e Telefonia SIP/PSTN em tronco homologado pela Anatel (1,0s–1,8s P50).',
    'A governança ANATEL inclui autenticação criptográfica STIR/SHAKEN (Origem Verificada), suporte opcional a 0303, aderência à Resolução 777/2025 (RGST) e proteção anti-robocall contra chamadas curtas abaixo de 6 segundos.',
    'Chamadas ativas passam por classificação em 3 políticas distintas (telemarketing_ativo, cobranca_cdc42 e operacional_confirmacao) com higienização prévia no Não Me Perturbe, Procons Estaduais e opt-out interno.',
    'Sob a LGPD (Art. 5º, inciso II e Art. 11), a biometria vocal (voiceprint) permanece desabilitada por padrão, há aviso prévio obrigatório de IA e gravação (Art. 6º VI e Art. 9º) e a METRYS atua exclusivamente na camada de software integrada a operadoras homologadas.',
  ],
  sections: [
    {
      id: 'quatro-canais-codecs-slas-latencia',
      heading: 'Os 4 Canais de Atendimento, Codecs e SLAs Reais de Latência',
      answerFirst:
        'Tratar chat, áudio gravado, chamadas VoIP no WhatsApp e telefonia PSTN como se fossem a mesma tecnologia gera falhas de áudio e promessas irreais de latência; cada canal exige protocolo, codec e pipeline específicos.',
      paragraphs: [
        'Na engenharia da METRYS, projetamos o atendimento conversacional sobre quatro trilhas técnicas independentes que compartilham o mesmo núcleo semântico (RAG Zero-Data-Leak e integração com CRM/ERP), mas respeitam as regras físicas e contratuais de cada rede.',
        'No WhatsApp Texto (Cloud API), a entrega ocorre por HTTPS + REST JSON dentro da janela de 24 horas ou por meio de templates aprovados pela Meta, alcançando primeira resposta entre 1,2s e 1,8s. Já no WhatsApp Áudio Assíncrono (PTT — Push-to-Talk), o envio autêntico exige container OGG com codec Opus e parâmetro voice: true para exibir a forma de onda nativa; arquivos MP3 ou AAC comuns acabam tratados como anexos comuns de arquivo. O ciclo completo de transcrição (STT), raciocínio (LLM) e síntese (TTS) leva de 3,0s a 8,0s.',
        'Para chamadas em tempo real dentro do próprio aplicativo, a WhatsApp Business Calling API estabelece sinalização via Graph API Webhooks ou SIP/TLS e transporta mídia exclusivamente via WebRTC (ICE/DTLS/SRTP) em codec Opus, atingindo mediana P50 de 900 ms a 1,7s com VAD e streaming. Importante observar que a Meta proíbe ponte direta da Calling API com a rede PSTN; além disso, chamadas receptivas são gratuitas, enquanto chamadas ativas exigem opt-in in-chat (máximo de 1 pedido em 24h e 2 pedidos em sete dias, validade de três dias ou sete dias conforme janela, regra de 4-strikes e cobrança em pulsos de 6 segundos).',
        'Por fim, quando a empresa precisa atender ou originar ligações telefônicas tradicionais (fixo e celular via PSTN), a camada de URA IA opera por tronco SIP/TLS conectado a SBC (Session Border Controller) e mídia RTP/SRTP em G.711 ou Opus em operadora brasileira homologada pela ANATEL, entregando latência P50 entre 1,0s e 1,8s a partir de borda de mídia na América do Sul.',
      ],
      table: {
        caption: 'Especificação técnica dos 4 canais de WhatsApp e Voz da arquitetura METRYS B2B',
        headers: ['Canal', 'Protocolo & Codec', 'Regras Operacionais Críticas', 'SLA Real de Latência'],
        rows: [
          [
            'WhatsApp Texto (Cloud API)',
            'HTTPS + REST JSON oficial',
            'Janela de 24h após contato ou template aprovado Meta',
            '1,2s a 1,8s (< 2s primeira resposta)',
          ],
          [
            'WhatsApp Áudio PTT',
            'Container OGG + codec Opus (voice: true)',
            'Evitar MP3/AAC para manter player nativo de onda sonora',
            '3,0s a 8,0s ciclo completo STT+LLM+TTS',
          ],
          [
            'WhatsApp Calling API',
            'Sinalização Webhooks/SIP-TLS; mídia WebRTC (ICE/DTLS/SRTP) + Opus',
            'Sem ponte PSTN direta; opt-in in-chat (1 pedido/24h, validade 3 ou 7 dias, 4-strikes, pulsos de 6 segundos)',
            '900 ms a 1,7s P50 com VAD e streaming',
          ],
          [
            'Telefonia URA IA (SIP/PSTN)',
            'SIP/TLS + SBC + RTP/SRTP (G.711 / Opus)',
            'Operadora e tronco SIP parceiros homologados pela ANATEL',
            '1,0s a 1,8s P50 em borda América do Sul',
          ],
        ],
      },
    },
    {
      id: 'conformidade-anatel-stir-shaken-antirobocall',
      heading: 'Conformidade ANATEL: STIR/SHAKEN (Origem Verificada), 0303, Res. 777/2025 e Anti-Robocall',
      answerFirst:
        'Operar telefonia inteligente no Brasil exige autenticação criptográfica STIR/SHAKEN (Origem Verificada), aderência à Resolução ANATEL nº 777/2025 e prevenção técnica rigorosa contra chamadas curtas abaixo de 6 segundos.',
      paragraphs: [
        'Nos últimos anos, a ANATEL endureceu o combate ao tráfego abusivo e às chamadas automatizadas não identificadas ("prova de vida" e discadores agressivos). Soluções de IA por voz sem governança de telecomunicação sofrem marcação imediata de spam, queda abrupta na taxa de atendimento e bloqueios preventivos de 15 dias aplicados pelas prestadoras quando há elevada incidência de chamadas curtas com duração inferior a 6 segundos.',
        'Por isso, nossa camada de integração exige suporte ao ecossistema STIR/SHAKEN — implementado no Brasil sob o selo Origem Verificada em conjunto com a ABR Telecom e suporte a Rich Call Data (RCD) — garantindo assinatura criptográfica que atesta o CNPJ da empresa contratante na chamada originada. Em operações enquadradas no uso do código 0303 ou sob a Resolução ANATEL nº 777/2025 (RGST — Regulamento Geral dos Serviços de Telecomunicações, aplicável especialmente a grandes chamadores acima de 500 mil chamadas mensais), a parametrização segue estritamente as diretrizes do parceiro homologado.',
        'Na engenharia do software de IA, implementamos quatro barreiras anti-robocall: primeiro, o stream de saudação TTS inicia em menos de 1 segundo após o sinal 200 OK e estabelecimento de mídia RTP, eliminando o silêncio inicial que leva o interlocutor a desligar em 3 segundos; segundo, proibimos por código qualquer discagem silenciosa sem agente pronto; terceiro, aplicamos limite de concorrência por DID e CNPJ; quarto, um mecanismo de circuit-breaker throttling reduz automaticamente o ritmo de disparos se a taxa de desconexões precoces subir.',
      ],
      bullets: [
        'STIR/SHAKEN (Origem Verificada): identidade verificada do CNPJ chamador junto às operadoras.',
        'Zero chamadas silenciosas: saudação TTS em < 1s após 200 OK / RTP com pré-aquecimento de sessão.',
        'Proteção contra bloqueio preventivo de 15 dias: monitoramento contínuo de chamadas < 6s com circuit-breaker throttling.',
      ],
    },
    {
      id: 'politica-outbound-nao-me-perturbe-procons',
      heading: '3 Classes de Política Outbound e Higienização (Não Me Perturbe + Procons Estaduais)',
      answerFirst:
        'Nem toda ligação ativa tem a mesma natureza jurídica; cada campanha deve ser classificada entre telemarketing_ativo, cobranca_cdc42 ou operacional_confirmacao e passar por higienização auditável contra Não Me Perturbe, Procons Estaduais e opt-out interno.',
      paragraphs: [
        'Misturar confirmações legítimas de consulta médica ou entrega logística com prospecção comercial fria no mesmo perfil de discagem cria passivos regulatórios desnecessários. A arquitetura da METRYS obriga a classificação explícita de todo fluxo outbound em três políticas com janelas e regras distintas.',
        'Antes de qualquer tentativa ativa de discagem ou acionamento fora de janela, o motor executa um pipeline de higienização pré-discagem e registra o token de verificação em audit_logs: consulta às listas nacionais do Não Me Perturbe (naomeperturbe.com.br), integração às bases dos Procons Estaduais (programas "Não Me Ligue" de estados como SP, PR e MG, aplicáveis de forma ampla a setores comerciais) e checagem da lista internal_opt_out do próprio contratante.',
      ],
      table: {
        caption:
          'Políticas de chamadas ativas (outbound), janelas operacionais e higienização pré-discagem',
        headers: ['Classe Outbound', 'Finalidade Permitida', 'Janela de Acionamento', 'Higienização Obrigatória'],
        rows: [
          [
            'telemarketing_ativo',
            'Prospecção comercial ou oferta ativa de produtos e serviços',
            'Horário comercial estrito (ex.: seg–sex das 08h às 18h e sáb das 08h às 13h)',
            'Não Me Perturbe + Procons Estaduais + internal_opt_out em audit_logs',
          ],
          [
            'cobranca_cdc42',
            'Lembretes e negociação de débitos em aberto sob CDC Art. 42',
            'Janela comercial sem exposição, coação ou constrangimento',
            'Validação de titularidade, respeito a opt-out de canal e trilha de registro',
          ],
          [
            'operacional_confirmacao',
            'Confirmação de agendamento clínico, entrega ou suporte solicitado',
            'Conforme SLA do serviço contratado sem upsell comercial na chamada',
            'Vínculo transacional ativo + respeito imediato a solicitação de bloqueio',
          ],
        ],
      },
    },
    {
      id: 'lgpd-voz-dados-sensiveis-disclaimer',
      heading: 'LGPD para Voz, Dados Sensíveis e Papel da METRYS (Art. 5º II, Art. 6º, Art. 9º e Art. 11)',
      answerFirst:
        'Em voz e saúde, a conformidade com a LGPD exige transparência ativa antes da conversa, vedação de Legítimo Interesse para dados sensíveis (Art. 5º, II e Art. 11), biometria vocal desligada por padrão e separação clara entre software de IA e operadora de telecomunicação.',
      paragraphs: [
        'Nos fluxos que envolvem atendimento de saúde — como clínicas e laboratórios — ou coleta de voz humana, aplicamos integralmente a Lei nº 13.709/2018 (LGPD). O Art. 5º, inciso II enquadra dados referentes à saúde e dados biométricos como sensíveis, e o Art. 11 exige base legal específica (como a tutela da saúde no Art. 11, II, "f", ou consentimento destacado), proibindo o apoio em Legítimo Interesse.',
        'Na engenharia da METRYS, a biometria vocal (voiceprint) vem desabilitada por padrão. Quando é necessário confirmar a identidade do interlocutor antes de informar dados de agenda ou pedido, o agente utiliza autenticação por código OTP ou validação cadastral no CRM, sem extrair assinaturas biométricas da voz. Em cumprimento ao Art. 6º, inciso VI e ao Art. 9º, toda interação inicia com aviso prévio transparente informando atendimento por inteligência artificial e eventual gravação.',
        'Todos os metadados, transcrições e mídias são protegidos por criptografia AES-256 em repouso, TLS 1.3 na sinalização e SRTP/WebRTC no transporte de áudio, com política de retenção e expurgo programado (TTL configurável) definida no DPA entre Contratante (Controladora) e METRYS (Operadora).',
      ],
      callout: {
        title: 'Disclaimer Regulatório de Telecomunicações (STFC/SMP)',
        body: 'A METRYS Tecnologia atua exclusivamente como fornecedora da camada de software e inteligência artificial conversacional. A METRYS não atua como operadora de telefonia STFC ou SMP: toda interconexão com a rede pública de telefonia, numeração DID e certificação STIR/SHAKEN ocorre por meio de operadoras e troncos SIP parceiros devidamente homologados pela ANATEL.',
        variant: 'compliance',
      },
    },
  ],
  relatedSolutionPath: '/solucoes/agentes-ia-whatsapp-voz',
  relatedPaths: [
    { label: 'METRYS Agentes de IA & Voz', href: '/solucoes/agentes-ia-whatsapp-voz' },
    { label: 'Dossiê Segurança & LGPD', href: '/seguranca-lgpd' },
    { label: 'Termos de Uso (Telecom & SLA)', href: '/termos' },
    { label: 'Arquitetura Saúde (/casos)', href: '/casos#saude' },
    { label: 'Solicitar Projeto de Voz IA', href: '/#formulario' },
  ],
};
