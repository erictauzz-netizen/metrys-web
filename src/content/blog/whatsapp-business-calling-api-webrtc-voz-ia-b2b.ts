import type { BlogPost } from './types';

export const whatsappBusinessCallingApiWebrtcArticle: BlogPost = {
  slug: 'whatsapp-business-calling-api-webrtc-voz-ia-b2b',
  path: '/blog/whatsapp-business-calling-api-webrtc-voz-ia-b2b',
  pillar: 'agentes-ia-whatsapp-voz',
  pillarLabel: 'Agentes IA & Voz',
  title: 'WhatsApp Business Calling API: WebRTC, Opt-in e Voz IA de Baixa Latência',
  seoTitle: 'WhatsApp Calling API WebRTC para Voz IA B2B | METRYS',
  description:
    'Arquitetura da WhatsApp Calling API: WebRTC/Opus, proibição de ponte PSTN, opt-in ativo, 4-strikes, pulsos de 6s e latência P50 900 ms a 1,7s.',
  excerpt:
    'Especificação de engenharia da WhatsApp Business Calling API para Agentes de Voz IA: sinalização Graph API/SIP-TLS, mídia WebRTC Opus, regras de opt-in, 4-strikes e conformidade LGPD.',
  datePublished: '2026-11-28',
  dateModified: '2026-11-28',
  authorName: 'Equipe de Engenharia METRYS',
  readingTimeMinutes: 10,
  keywords: [
    'WhatsApp Business Calling API',
    'WebRTC ICE DTLS SRTP Opus',
    'voz IA baixa latência WhatsApp',
    'opt-in chamadas ativas WhatsApp',
    'regra 4-strikes Calling API',
    'proibição ponte PSTN Meta',
    'pipeline VAD STT LLM TTS streaming',
    'LGPD voz WebRTC METRYS',
  ],
  tldr: [
    'A WhatsApp Business Calling API opera exclusivamente na Cloud API oficial da Meta com sinalização via Graph API Webhooks ou SIP sobre TLS e mídia exclusivamente WebRTC (ICE/DTLS/SRTP) em codec Opus.',
    'A Meta proíbe estritamente ponte direta da Calling API com a rede telefônica PSTN; operações que exigem discagem para fixo/celular operam em trilha separada com troncos SIP homologados pela ANATEL.',
    'Chamadas receptivas iniciadas pelo cliente são gratuitas sob consentimento implícito, enquanto chamadas ativas exigem opt-in explícito in-chat (máximo de 1 pedido em 24 horas e 2 pedidos em sete dias, validade de três dias ou sete dias, regra 4-strikes e cobrança em pulsos de 6 segundos).',
    'Com borda de mídia otimizada e streaming completo (WebRTC + VAD + STT + LLM TTFT + TTS), a arquitetura METRYS entrega mediana P50 de 900 ms a 1,7s por turno com conformidade total à LGPD.',
  ],
  sections: [
    {
      id: 'arquitetura-sinalizacao-webrtc-e-restricao-pstn',
      heading: 'Sinalização Graph API/SIP-TLS, mídia WebRTC Opus e proibição de ponte PSTN',
      answerFirst:
        'Na WhatsApp Business Calling API, a sinalização ocorre por Graph API Webhooks ou SIP sobre TLS e o áudio trafega obrigatoriamente sobre WebRTC (ICE/DTLS/SRTP) com codec Opus; a Meta proíbe conectar chamadas da API diretamente à rede pública PSTN.',
      paragraphs: [
        'Diferente do envio assíncrono de mensagens de voz gravadas (PTT em container .ogg/Opus com voice: true), a WhatsApp Business Calling API habilita chamadas de voz síncronas em tempo real diretamente dentro da interface do WhatsApp. Para equipes de engenharia B2B, compreender os limites de protocolo da plataforma é essencial antes de desenhar a topologia de atendimento.',
        'O fluxo de controle suporta dois modelos de sinalização à escolha da arquitetura: eventos de chamada entregues via Graph API Webhooks (com oferta e resposta SDP gerenciadas pelo servidor de mídia da empresa) ou integração via SIP sobre TLS diretamente com a borda da Meta. Em ambos os casos, a mídia de áudio em tempo real é transportada via WebRTC protegido por ICE, DTLS e SRTP utilizando o codec Opus.',
        'Um ponto arquitetural inegociável da política da Meta é a proibição de ponte direta (bridging) entre chamadas da WhatsApp Calling API e a rede telefônica tradicional (PSTN). Quando uma empresa precisa atender e originar ligações convencionais para números fixos ou móveis fora do WhatsApp, a METRYS implementa essa trilha de forma separada sobre troncos SIP de operadoras parceiras homologadas pela ANATEL, preservando conformidade técnica e regulatória.',
      ],
      bullets: [
        'Elegibilidade Cloud API: disponível apenas na Cloud API oficial, normalmente liberada em contas comerciais com tier de volume e qualidade saudáveis.',
        'Mídia cifrada ponta a ponta no transporte: WebRTC com negociação ICE, DTLS para troca de chaves e SRTP em codec Opus.',
        'Separação de trilhas: Calling API atende chamadas nativas dentro do app WhatsApp; URA SIP/PSTN atende telefonia convencional sem ponte proibida.',
      ],
    },
    {
      id: 'governanca-receptivo-vs-ativo-optin-e-4-strikes',
      heading: 'Chamadas receptivas vs. ativas: opt-in in-chat, limites, validade e regra 4-strikes',
      answerFirst:
        'Enquanto chamadas receptivas iniciadas pelo cliente no WhatsApp são gratuitas e têm consentimento implícito, ligações ativas da empresa exigem opt-in explícito in-chat, respeitam teto de pedidos, validade limitada e revogação automática na regra 4-strikes, com cobrança em pulsos de 6 segundos.',
      paragraphs: [
        'A Meta desenhou a Calling API para proteger o usuário contra spam de voz dentro do mensageiro. Por isso, existe uma assimetria rigorosa entre o fluxo receptivo (inbound) e o fluxo ativo (outbound). Quando o próprio comprador clica no ícone de chamada no perfil comercial verificado ou em um botão interativo no chat, a chamada receptiva não gera tarifa de minuto e conta com consentimento implícito daquela sessão.',
        'Para que o Agente de Voz IA ou um consultor humano possa originar uma chamada ativa pelo WhatsApp, o sistema precisa primeiro obter permissão explícita do usuário dentro da conversa (opt-in in-chat). A plataforma limita essa solicitação a no máximo 1 pedido em 24 horas e 2 pedidos em sete dias para o mesmo contato.',
        'Uma vez concedida, a autorização permanece válida por três dias ou sete dias conforme o escopo aprovado pelo usuário, e chamadas ativas atendidas são tarifadas em pulsos de 6 segundos. Caso a empresa realize 4 chamadas ativas consecutivas sem atendimento (regra 4-strikes), a permissão é revogada automaticamente e o motor comercial deve retornar ao canal de texto ou aguardar nova autorização expressa.',
      ],
      table: {
        caption: 'Regras operacionais da WhatsApp Business Calling API (Receptivo vs. Ativo)',
        headers: ['Parâmetro da Plataforma', 'Chamada Receptiva (Inbound)', 'Chamada Ativa (Outbound)'],
        rows: [
          [
            'Consentimento exigido',
            'Implícito ao usuário iniciar a ligação no app',
            'Opt-in explícito aprovado pelo usuário in-chat',
          ],
          [
            'Limite de solicitações de opt-in',
            'Não aplicável',
            'Máximo de 1 pedido em 24 horas e 2 pedidos em sete dias',
          ],
          [
            'Janela de validade e revogação',
            'Sessão iniciada pelo próprio cliente',
            'Validade de três dias ou sete dias; revogação após 4-strikes sem atendimento',
          ],
          [
            'Modelo de tarifação e mídia',
            'Gratuita na Calling API; WebRTC (Opus) + registro CRM',
            'Cobrança em pulsos de 6 segundos; WebRTC (Opus) sem ponte PSTN',
          ],
        ],
      },
    },
    {
      id: 'pipeline-baixa-latencia-900ms-1700ms',
      heading: 'Pipeline de baixa latência (900 ms a 1,7s P50): WebRTC, VAD, STT, LLM e TTS',
      answerFirst:
        'A naturalidade de um Agente de Voz em WebRTC depende de processar captura de áudio, detecção de fim de fala (VAD), transcrição, inferência e síntese vocal em fluxo contínuo (streaming), mantendo a resposta mediana P50 entre 900 ms e 1,7s.',
      paragraphs: [
        'Em chamadas síncronas por voz, qualquer pausa superior a dois segundos quebra o ritmo da conversa e faz o interlocutor perguntar se a ligação caiu. Diferente do áudio PTT gravado — onde o usuário espera alguns segundos pela resposta — o WebRTC em tempo real exige paralelismo de ponta a ponta.',
        'Na engenharia da METRYS, o servidor de mídia recebe os pacotes Opus via WebRTC com latência de transporte entre 50 ms e 120 ms em borda regional e alimenta imediatamente um detector de atividade vocal (VAD — Voice Activity Detection) calibrado entre 250 ms e 400 ms para reconhecer pausas naturais e interrupções (barge-in) sem cortar frases no meio.',
        'Enquanto o usuário ainda está falando, o módulo de reconhecimento de fala (STT streaming) já transcreve os fragmentos em 150 ms a 300 ms após o fim do turno. O texto segue para o núcleo RAG Zero-Data-Leak e LLM com streaming (TTFT entre 300 ms e 600 ms), cujas primeiras sentenças são imediatamente convertidas em áudio Opus por TTS em streaming (150 ms a 300 ms), consolidando uma latência percebida P50 entre 900 ms e 1,7s com transição imediata para consultor humano no CRM quando necessário.',
      ],
      bullets: [
        'Suporte a interrupção (barge-in): se o cliente falar enquanto o agente responde, o buffer de saída TTS é limpo instantaneamente.',
        'Contexto unificado com CRM e ERP: durante a própria chamada WebRTC, o agente consulta pedidos, agenda ou estoque em tempo real.',
        'Fallback inteligente: em caso de qualidade ruim de rede do usuário ou esgotamento de janela, o agente envia o resumo e próximos passos no chat de texto.',
      ],
    },
    {
      id: 'lgpd-e-delimitacao-regulatoria-voz-ia',
      heading: 'Conformidade LGPD na Calling API, voiceprint desligado e transparência ativa',
      answerFirst:
        'Toda chamada de voz por IA via WebRTC deve cumprir integralmente a LGPD: aviso prévio de atendimento automatizado e eventual gravação, biometria vocal desabilitada por padrão e armazenamento cifrado sob controle de retenção e DPA.',
      paragraphs: [
        'Mesmo trafegando exclusivamente sobre dados IP dentro do WhatsApp sem passar pela rede PSTN, a voz humana continua sujeita às garantias da Lei nº 13.709/2018 (LGPD). Em cumprimento aos Arts. 6º (inciso VI) e 9º, toda interação inicia com comunicação clara ao titular informando que o atendimento é conduzido por inteligência artificial e sinalizando eventual gravação ou transcrição para registro no CRM.',
        'Para mitigar riscos sob o Art. 5º, inciso II e Art. 11 da LGPD, o sistema da METRYS mantém o reconhecimento biométrico por impressão vocal (voiceprint) desabilitado por padrão. A validação de identidade para consultas sensíveis ou confirmação de pedidos ocorre por códigos de uso único (OTP) no próprio chat autenticado ou confirmação cadastral controlada.',
        'Transcrições, resumos e registros de chamada são cifrados em trânsito via DTLS/SRTP e TLS 1.3, armazenados com criptografia AES-256 em repouso e governados por políticas de expurgo programado (TTL), NDA e DPA. Como em toda oferta de voz da METRYS, nossa entrega cobre a camada de software e IA conversacional integrada às APIs oficiais da Meta ou a troncos SIP parceiros homologados pela ANATEL quando há telefonia tradicional envolvida.',
      ],
      callout: {
        title: 'Escopo Técnico e Regulatório (WebRTC vs. Telefonia SIP)',
        body: 'A WhatsApp Business Calling API opera exclusivamente em WebRTC dentro da Cloud API da Meta e não permite ponte direta com PSTN. Para operações que também demandam discagem telefônica tradicional, a METRYS implanta trilha paralela de software integrada a operadoras parceiras homologadas pela ANATEL, com prazo típico de 5 a 15 dias úteis.',
        variant: 'compliance',
      },
    },
  ],
  relatedSolutionPath: '/solucoes/agentes-ia-whatsapp-voz',
  relatedPaths: [
    { label: 'METRYS Agentes de IA & Voz', href: '/solucoes/agentes-ia-whatsapp-voz' },
    { label: 'Comparativo: METRYS AI vs. Blip, Zenvia e Zaia', href: '/comparativos/agentes-ia-whatsapp-vs-blip-zenvia-zaia' },
    { label: 'Agentes de IA de Voz e WhatsApp B2B', href: '/blog/agentes-ia-voz-whatsapp-atendimento-b2b' },
    { label: 'ANATEL STIR/SHAKEN, 0303 e Voz IA', href: '/blog/anatel-stir-shaken-0303-nao-me-perturbe-agentes-voz-ia' },
    { label: 'Simulador de Agente de IA (WhatsApp & Voz)', href: '/ferramentas/simulador-agente-ia' },
    { label: 'Solicitar Projeto de Voz WebRTC', href: '/#formulario' },
  ],
};
