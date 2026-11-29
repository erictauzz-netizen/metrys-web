import type { BlogPost } from './types';

export const lgpdArt5Art11DadosSensiveisArticle: BlogPost = {
  slug: 'lgpd-art-5-ii-art-11-dados-sensiveis-saude-biometria-voz-ia',
  path: '/blog/lgpd-art-5-ii-art-11-dados-sensiveis-saude-biometria-voz-ia',
  pillar: 'seguranca-lgpd',
  pillarLabel: 'Segurança & LGPD',
  title: 'LGPD Art. 5º II e Art. 11 em Voz IA e Saúde: Biometria Vocal e Zero-Data-Leak',
  seoTitle: 'LGPD Art. 5º II e Art. 11 em Voz IA e Saúde | METRYS',
  description:
    'LGPD na Voz IA e saúde: Art. 5º II e Art. 11, vedação de Legítimo Interesse, voiceprint desabilitado, AES-256, TLS 1.3/SRTP, NDA e DPA completo.',
  excerpt:
    'Como arquitetar agentes de voz e atendimento em saúde sob a Lei nº 13.709/2018: bases legais do Art. 11, bloqueio padrão de biometria vocal, transparência ativa e proteção técnica do Art. 46.',
  datePublished: '2026-11-28',
  dateModified: '2026-11-28',
  authorName: 'Equipe de Engenharia METRYS',
  readingTimeMinutes: 9,
  keywords: [
    'LGPD Art. 5º II dados sensíveis',
    'LGPD Art. 11 tutela da saúde',
    'biometria vocal voiceprint LGPD',
    'vedação legítimo interesse Art. 7 IX',
    'LGPD Art. 46 segurança dados',
    'aviso prévio IA Art. 6 VI Art. 9',
    'Zero-Data-Leak NDA DPA',
    'agentes de voz saúde LGPD',
  ],
  tldr: [
    'A Lei nº 13.709/2018 (Art. 5º, inciso II) classifica dados de saúde e dados biométricos vinculados a pessoa natural como dados pessoais sensíveis, exigindo regime jurídico reforçado.',
    'O Art. 11 veda o uso do Legítimo Interesse (Art. 7º, inciso IX) para dados sensíveis; operações de saúde e voz apoiam-se na tutela da saúde (Art. 11, II, alínea f) ou no consentimento específico e destacado (Art. 11, I).',
    'Na engenharia METRYS, a biometria vocal (voiceprint) permanece desabilitada por padrão, utilizando validação via OTP ou cadastro no CRM e iniciando toda interação com aviso prévio obrigatório de IA e gravação (Art. 6º VI e Art. 9º).',
    'Controles do Art. 46 incluem criptografia AES-256 em repouso, TLS 1.3 e SRTP em trânsito, mascaramento de PII/PHI em logs, TTL/expurgo configurável, isolamento Zero-Data-Leak, NDA e DPA Controlador/Operadora.',
  ],
  sections: [
    {
      id: 'enquadramento-art-5-ii-saude-biometria',
      heading: 'Dados sensíveis na Lei nº 13.709/2018: Art. 5º, inciso II em saúde e voz',
      answerFirst:
        'Pelo Art. 5º, inciso II da LGPD, informações sobre saúde em clínicas ou laboratórios e características biométricas de voz utilizadas para identificar indivíduos são dados pessoais sensíveis que demandam arquitetura isolada desde a concepção.',
      paragraphs: [
        'Quando uma organização corporativa adota agentes conversacionais em WhatsApp, áudio PTT ou telefonia SIP/WebRTC, a fronteira entre dados cadastrais comuns e dados pessoais sensíveis precisa ser mapeada antes de escrever prompts ou configurar fluxos. Em clínicas médicas, hospitais, planos de saúde e laboratórios diagnósticos, até mesmo um agendamento de exame ou confirmação de preparo carrega contexto clínico protegido.',
        'O Art. 5º, inciso II da Lei nº 13.709/2018 define como dado pessoal sensível aquele sobre origem racial ou étnica, convicção religiosa, opinião política, filiação sindical ou a organização de caráter religioso, filosófico ou político, dado referente à saúde ou à vida sexual, dado genético ou biométrico, quando vinculado a uma pessoa natural.',
        'No caso específico de agentes de voz, surge uma distinção técnica crítica: gravar e transcrever a fala para compreender a intenção semântica do usuário não equivale automaticamente à criação de um perfil biométrico, desde que não se extraiam vetores acústicos para reconhecimento único do titular. Entretanto, se a plataforma habilitar assinatura vocal (voiceprint) para autenticar quem está falando, o dado entra diretamente no escopo biométrico do Art. 5º, inciso II.',
      ],
      bullets: [
        'Contextos clínicos (consultas, laudos, especialidades e convênios) enquadram-se como dados referentes à saúde.',
        'Extração de assinatura vocal (voiceprint) caracteriza tratamento de dado biométrico sensível.',
        'Transcrições e áudios exigem segregação lógica rigorosa (Zero-Data-Leak) sem retenção para treino de modelos públicos.',
      ],
    },
    {
      id: 'art-11-vedacao-legitimo-interesse-bases-validas',
      heading: 'Art. 11 da LGPD: vedação do Legítimo Interesse e bases legais aplicáveis',
      answerFirst:
        'O Art. 11 da LGPD não contempla o Legítimo Interesse previsto no Art. 7º, inciso IX; para tratar dados sensíveis de saúde ou voz biométrica, o controlador deve usar tutela da saúde (Art. 11, II, f) ou consentimento específico e destacado (Art. 11, I).',
      paragraphs: [
        'Um equívoco jurídico recorrente em projetos de CRM e automação é justificar qualquer fluxo com base no "legítimo interesse do controlador" previsto no Art. 7º, inciso IX da LGPD. Embora essa hipótese exista para dados pessoais comuns mediante teste de balanceamento, ela não foi reproduzida no rol taxativo do Art. 11, que governa exclusivamente os dados pessoais sensíveis.',
        'Em atendimento automatizado na área da saúde — como confirmação de agendas, triagem administrativa e entrega de orientações de preparo — a base legal adequada costuma ser a tutela da saúde, prevista no Art. 11, inciso II, alínea "f", exclusivamente em procedimento realizado por profissionais de saúde, serviços de saúde ou autoridade sanitária. Essa base exige aderência estrita à finalidade assistencial, vedando aproveitamento para marketing não autorizado.',
        'Quando a operação não se enquadra em tutela da saúde ou envolve alguma funcionalidade opcional fora da prestação assistencial, a alternativa exigida pelo Art. 11, inciso I é o consentimento do titular ou de seu responsável legal, manifestado de forma específica e destacada, para finalidades determinadas e previamente informadas.',
      ],
      table: {
        caption: 'Enquadramento jurídico de fluxos de Voz IA e Saúde conforme a LGPD (Lei nº 13.709/2018)',
        headers: ['Cenário Operacional', 'Base Legal Inválida', 'Base Legal Aplicável (Art. 11)', 'Controles na Engenharia METRYS'],
        rows: [
          [
            'Confirmação de consulta ou exame em clínica',
            'Legítimo Interesse (Art. 7º, IX vedado para dados sensíveis)',
            'Tutela da saúde (Art. 11, II, alínea f) por serviço de saúde',
            'Fluxo operacional_confirmacao com trava anti-upsell e acesso RBAC restrito',
          ],
          [
            'Triagem com consentimento explícito em canal digital',
            'Aceite genérico escondido em termos amplos',
            'Consentimento específico e destacado (Art. 11, I)',
            'Registro de opt-in granular e horário em audit_logs vinculado ao contato',
          ],
          [
            'Autenticação do titular no atendimento por voz',
            'Coleta compulsória de voiceprint sem base válida',
            'Minimização sem biometria ou consentimento destacado',
            'Biometria vocal (voiceprint) desabilitada por padrão; uso de OTP ou CRM',
          ],
          [
            'Proteção técnica e sigilo em trânsito/repouso',
            'Logs abertos e treino em modelos de terceiros',
            'Medidas de segurança técnicas e administrativas (Art. 46)',
            'Zero-Data-Leak, AES-256, TLS 1.3/SRTP, mascaramento PII/PHI e TTL',
          ],
        ],
      },
    },
    {
      id: 'biometria-vocal-desabilitada-aviso-previo-transparencia',
      heading: 'Biometria vocal desabilitada por padrão, autenticação OTP e aviso prévio obrigatório',
      answerFirst:
        'Para reduzir exposição biométrica e cumprir o princípio da transparência (Art. 6º VI e Art. 9º), a arquitetura METRYS mantém o voiceprint desligado por padrão, autentica via código OTP/CRM e anuncia IA e gravação antes de iniciar a conversa.',
      paragraphs: [
        'Seguir o princípio da necessidade e da minimização de dados significa não coletar atributos biométricos quando mecanismos convencionais resolvem a segurança da autenticação com menor risco. Na plataforma METRYS, o módulo de biometria vocal (voiceprint) vem desabilitado por padrão em todos os tenants, evitando a formação de repositórios biométricos sensíveis sem justificativa jurídica formalizada pelo Controlador.',
        'Sempre que um agente de voz ou WhatsApp precisa confirmar a identidade do titular antes de consultar agendamentos, status de entrega ou documentos financeiros, o fluxo utiliza verificação em duas etapas baseada em código OTP enviado ao canal validado ou cruzamento cadastral seguro no CRM (como data de nascimento ou código de atendimento).',
        'Adicionalmente, em estrita observância ao Art. 6º, inciso VI (princípio da transparência) e ao Art. 9º da LGPD (direito de acesso facilitado às informações sobre o tratamento), toda sessão de voz ou áudio inicia com um aviso prévio claro e objetivo informando que o atendimento é conduzido por inteligência artificial, indicando eventual gravação da chamada e a finalidade daquele contato.',
      ],
      bullets: [
        'Voiceprint desabilitado por padrão: zero extração de vetores biométricos vocais sem escopo contratual explícito.',
        'Autenticação alternativa via OTP ou validação cadastral no CRM, preservando agilidade sem risco biométrico.',
        'Aviso prévio auditável no primeiro turno de áudio ou mensagem (Art. 6º, VI e Art. 9º).',
      ],
    },
    {
      id: 'controles-art-46-criptografia-mascaramento-ttl',
      heading: 'Defesa técnica sob o Art. 46: AES-256, TLS 1.3/SRTP, mascaramento PII/PHI e TTL',
      answerFirst:
        'O Art. 46 da LGPD obriga agentes de tratamento a adotar medidas técnicas aptas a proteger dados contra acessos não autorizados e vazamentos; aplicamos AES-256, TLS 1.3/SRTP, mascaramento de PII/PHI em logs e expurgo automático por TTL.',
      paragraphs: [
        'A conformidade legal não se sustenta apenas em cláusulas contratuais se os arquivos de log ou os buckets de áudio permanecerem expostos em texto claro. Sob o Art. 46 da LGPD, a segurança precisa ser verificável na infraestrutura e no pipeline de observabilidade.',
        'No ecossistema METRYS, toda persistência em banco de dados e armazenamento de objetos (áudios OGG/Opus, gravações de chamadas, anexos fiscais e documentos clínicos) utiliza cifragem AES-256 em repouso. Em trânsito, APIs REST e webhooks operam exclusivamente sobre TLS 1.3, enquanto chamadas WebRTC da WhatsApp Calling API e troncos SIP homologados adotam SRTP/DTLS para proteger o fluxo de mídia.',
        'Nos registros técnicos (audit_logs e telemetria de erros), filtros automáticos aplicam mascaramento de PII (dados pessoais identificáveis) e PHI (informações protegidas de saúde), ofuscando CPFs, telefones completos e termos clínicos antes da gravação do log. Por fim, cada tenant define em contrato o prazo de retenção (TTL — Time to Live), executando o expurgo programado e definitivo de áudios e transcrições assim que a janela legal ou operacional expira.',
      ],
      bullets: [
        'AES-256 em repouso para bases PostgreSQL, índices vetoriais isolados e storage de mídia.',
        'TLS 1.3 em sinalização/webhooks e SRTP/DTLS criptografado nos canais de voz.',
        'Redação automática de PII/PHI em logs operacionais e expurgo automático por TTL configurável.',
      ],
    },
    {
      id: 'zero-data-leak-nda-dpa-controlador-operadora',
      heading: 'Zero-Data-Leak, NDA, DPA Controlador/Operadora e governança contratual',
      answerFirst:
        'O isolamento lógico Zero-Data-Leak garante que nenhum dado trafegado treine modelos públicos ou cruze fronteiras de tenant, formalizado por NDA no diagnóstico técnico e DPA delimitando Contratante (Controladora) e METRYS (Operadora).',
      paragraphs: [
        'Em arquiteturas RAG (Retrieval-Augmented Generation) multi-tenant, o risco de contaminação cruzada entre bases de empresas distintas é neutralizado pelo particionamento lógico estrito por identificador de tenant em vetores, metadados e chaves de acesso. Além disso, os conectores de inferência contratados operam com política contratual e técnica de retenção zero para treinamento, assegurando que prontuários, políticas comerciais e gravações jamais alimentem modelos públicos abertos.',
        'Na frente documental, toda avaliação técnica de arquitetura inicia sob Acordo de Confidencialidade (NDA). Para a operação em produção, formalizamos o DPA (Data Processing Agreement — Acordo de Tratamento de Dados) definindo claramente os papéis da Lei nº 13.709/2018: a empresa cliente atua como Controladora, definindo finalidades, bases legais do Art. 11 e prazos de TTL; a METRYS Tecnologia atua como Operadora, executando o tratamento estritamente conforme instruções documentadas, com lista transparente de suboperadores e protocolo de resposta a incidentes.',
      ],
      callout: {
        title: 'Responsabilidade Compartilhada em Saúde e Telecom',
        body: 'Como Operadora nos termos do DPA, a METRYS fornece controles técnicos do Art. 46, isolamento Zero-Data-Leak e aviso prévio configurável. Cabe ao Controlador (clínica, operadora de saúde ou empresa contratante) validar a base legal do Art. 11 junto ao seu DPO/Jurídico antes de ativar fluxos assistenciais ou gravações.',
        variant: 'compliance',
      },
    },
  ],
  relatedSolutionPath: '/seguranca-lgpd',
  relatedPaths: [
    { label: 'Agentes de IA para WhatsApp e Voz', href: '/solucoes/agentes-ia-whatsapp-voz' },
    { label: 'IA Corporativa sob LGPD Zero-Data-Leak', href: '/blog/ia-corporativa-lgpd-zero-data-leak-implantacao-assistida' },
    { label: 'Arquitetura RAG Corporativa Multi-Tenant', href: '/blog/arquitetura-rag-corporativa-multi-tenant-guardrails-zero-data-leak' },
    { label: 'Arquitetura Saúde (/casos)', href: '/casos#saude' },
    { label: 'Política de Privacidade LGPD', href: '/privacidade' },
    { label: 'Solicitar Revisão LGPD e DPA', href: '/#formulario' },
  ],
};
