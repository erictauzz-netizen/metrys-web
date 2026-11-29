import type { BlogPost } from './types';

export const integracaoTotvsProtheusWhatsappArticle: BlogPost = {
  slug: 'integracao-totvs-protheus-whatsapp-api-rest-pedidos-nfe',
  path: '/blog/integracao-totvs-protheus-whatsapp-api-rest-pedidos-nfe',
  pillar: 'automacoes-erp',
  pillarLabel: 'Automações & ERP',
  title: 'Integração TOTVS Protheus e WhatsApp via API REST: Pedidos, NF-e e Títulos',
  seoTitle: 'TOTVS Protheus e WhatsApp via API REST e NF-e | METRYS',
  description:
    'Integre TOTVS Protheus (SA1, SC5/SC6, SF2, SE1) ao WhatsApp e CRM via API REST, webhooks HMAC-SHA256, idempotência e DLQ em 5 a 15 dias úteis.',
  excerpt:
    'Como conectar clientes (SA1), pedidos de venda (SC5/SC6), notas fiscais (SF2) e títulos financeiros (SE1) do TOTVS Protheus ao WhatsApp oficial sem trocar seu ERP.',
  datePublished: '2026-11-28',
  dateModified: '2026-11-28',
  authorName: 'Equipe de Engenharia METRYS',
  readingTimeMinutes: 9,
  keywords: [
    'integração TOTVS Protheus WhatsApp',
    'API REST Protheus SA1 SC5 SC6',
    'envio NF-e SF2 WhatsApp',
    'títulos financeiros SE1 Protheus',
    'webhooks HMAC-SHA256 idempotência',
    'retry exponencial DLQ Protheus',
    'METRYS Automações ERP',
    'CRM integrado TOTVS Protheus',
  ],
  tldr: [
    'A integração bidirecional conecta WhatsApp Cloud API e METRYS CRM diretamente às APIs REST oficiais do TOTVS Protheus (SA1 clientes, SC5/SC6 pedidos de venda, SF2 notas fiscais e SE1 títulos financeiros) sem substituir o ERP.',
    'Na ponta comercial, o vendedor ou Agente de IA consulta limite de crédito, tabela de preços, estoque e segunda via de boleto/DANFE diretamente a partir da conversa no WhatsApp.',
    'Na ponta de escrita, webhooks assinados com HMAC-SHA256, chaves determinísticas de idempotência, retry exponencial e Dead-Letter Queue (DLQ) evitam pedidos duplicados ou falhas silenciosas durante janelas de manutenção do Protheus.',
    'A implantação assistida entra em produção entre 5 e 15 dias úteis, respeitando validações fiscais, regras de ADVPL/TLPP existentes e criptografia TLS 1.3 + AES-256.',
  ],
  sections: [
    {
      id: 'arquitetura-apis-rest-protheus-sem-trocar-erp',
      heading: 'APIs REST oficiais do TOTVS Protheus sem substituir o ERP',
      answerFirst:
        'Integrar WhatsApp e CRM ao TOTVS Protheus via camada REST desacoplada preserva integralmente as regras fiscais, contábeis e rotinas ADVPL/TLPP da empresa, eliminando redigitação manual sem exigir troca do ERP.',
      paragraphs: [
        'Em distribuidoras, indústrias e prestadoras de serviço que operam sobre TOTVS Protheus, o ERP é o coração fiscal e financeiro da companhia. Tentativas de substituir o Protheus apenas para ganhar agilidade no atendimento comercial geram projetos longos, alto risco tributário e resistência operacional.',
        'A abordagem recomendada pela engenharia da METRYS mantém o Protheus como fonte única da verdade contábil e expõe seus módulos comerciais e financeiros por meio de APIs REST oficiais (Protheus REST / AppServer) ou serviços TLPP customizados sob autenticação corporativa. Quando a instância do ERP opera em datacenter privado ou nuvem restrita, a comunicação ocorre via túnel TLS 1.3 dedicado ou conector autenticado sem abrir portas inseguras para a internet pública.',
        'Dessa forma, o atendimento no WhatsApp Cloud API e o funil no METRYS CRM conversam diretamente com os cadastros e regras já homologados pela controladoria, respeitando bloqueios de crédito, alçadas de desconto e validações de filial.',
      ],
      bullets: [
        'Preservação total de customizações ADVPL/TLPP, pontos de entrada e regras tributárias do Protheus.',
        'Acesso seguro por OAuth2/JWT ou credenciais rotacionadas dentro de VPC, VPN ou whitelist de IP.',
        'Implantação assistida entre 5 e 15 dias úteis sem paralisar o faturamento vigente.',
      ],
    },
    {
      id: 'mapeamento-tabelas-sa1-sc5-sc6-sf2-se1',
      heading: 'Fluxo bidirecional nas entidades SA1, SC5/SC6, SF2 e SE1',
      answerFirst:
        'A sincronização bidirecional mapeia quatro blocos críticos do Protheus: clientes (SA1), cabeçalho e itens de pedidos de venda (SC5/SC6), documentos de saída/NF-e (SF2) e contas a receber/títulos (SE1) direto para o CRM e WhatsApp.',
      paragraphs: [
        'No fluxo de entrada comercial (WhatsApp/CRM para Protheus), quando uma negociação avança para a etapa de fechamento no Kanban, o orquestrador valida os dados obrigatórios do comprador antes de chamar o ERP. Para clientes novos, consulta ou grava o registro na tabela SA1 (Clientes) conferindo CNPJ válido de 14 dígitos, Inscrição Estadual, código de município IBGE e endereço fiscal completo.',
        'Com o cliente validado na SA1, a camada de automação transmite o pedido de venda para as tabelas SC5 (Cabeçalho de Pedido) e SC6 (Itens do Pedido), respeitando código de produto (SB1), TES (Tipo de Entrada e Saída), tabela de preços e condição de pagamento homologada. Qualquer inconsistência de estoque ou bloqueio de crédito devolve uma mensagem estruturada ao vendedor no card do CRM em segundos.',
        'No sentido inverso (Protheus para WhatsApp/CRM), eventos originados nas tabelas SF2 (Documentos de Saída) e SE1 (Contas a Receber) notificam o cliente e o executivo de contas pelo canal oficial da Meta. Assim que a nota fiscal é autorizada na SF2, o sistema disponibiliza XML e PDF da DANFE; quando um boleto ou Pix vinculado à SE1 vence ou é compensado, o status financeiro atualiza automaticamente no CRM.',
      ],
      table: {
        caption: 'Mapeamento de tabelas TOTVS Protheus na integração com WhatsApp Cloud API e METRYS CRM',
        headers: ['Entidade Protheus', 'Direção do Fluxo', 'Uso Operacional no CRM / WhatsApp', 'Controles Aplicados pela METRYS'],
        rows: [
          [
            'SA1 (Clientes)',
            'Bidirecional (CRM <-> Protheus)',
            'Cadastro e consulta de CNPJ, limite de crédito e filial de faturamento',
            'Validação de schema e prevenção de duplicidade por CNPJ/Loja',
          ],
          [
            'SC5 / SC6 (Pedidos)',
            'Escrita (CRM/WhatsApp -> Protheus)',
            'Conversão de proposta aprovada no Kanban em pedido liberado no ERP',
            'Chave de idempotência por oportunidade e checagem de TES/SKU',
          ],
          [
            'SF2 (Notas Fiscais)',
            'Leitura / Evento (Protheus -> WhatsApp)',
            'Envio automático de XML e DANFE em PDF após autorização SEFAZ',
            'Webhook assinado + armazenamento criptografado AES-256 e trilha em audit_logs',
          ],
          [
            'SE1 (Financeiro)',
            'Leitura / Evento (Protheus -> WhatsApp)',
            'Segunda via de boleto/Pix, lembrete preventivo e baixa de pagamento',
            'Autenticação de contato no CRM antes de liberar documentos financeiros',
          ],
        ],
      },
    },
    {
      id: 'resiliencia-hmac-idempotencia-retry-dlq',
      heading: 'Resiliência em produção: HMAC-SHA256, idempotência, retry exponencial e DLQ',
      answerFirst:
        'Integrações entre WhatsApp e Protheus precisam de webhooks assinados com HMAC-SHA256, chaves de idempotência, retry com backoff exponencial e fila Dead-Letter Queue (DLQ) para absorver timeouts e janelas de backup sem duplicar pedidos.',
      paragraphs: [
        'Em ambientes reais de produção, servidores de aplicação do ERP passam por reinicializações programadas, aplicação de pacotes de atualização, contenção de licenças ou picos de transmissão na SEFAZ no fim do mês. Se o middleware simplesmente disparar uma chamada HTTP síncrona do CRM para o Protheus, uma oscilação momentânea resultará em pedido perdido ou, pior, em dois pedidos idênticos gravados na SC5 quando o usuário clicar novamente.',
        'Por isso, todo evento recebido da WhatsApp Cloud API ou do METRYS CRM passa primeiro pela verificação criptográfica de assinatura HMAC-SHA256 e recebe uma chave determinística de idempotência composta pelo identificador do negócio, versão do payload e etapa do funil. Antes de gravar na SC5/SC6, o worker verifica se aquela chave já foi processada com sucesso, impedindo duplicação mesmo diante de múltiplos reenvios.',
        'Caso o endpoint REST do Protheus retorne erro transitório (timeout, HTTP 429 ou indisponibilidade temporária), a mensagem entra em fila assíncrona com retry exponencial programado. Se após o ciclo completo de retentativas a falha persistir — por exemplo, erro cadastral em um código NCM ou TES bloqueada — o registro é isolado em uma Dead-Letter Queue (DLQ) com alerta imediato para a equipe técnica e possibilidade de reprocessamento seguro com um clique após a correção.',
      ],
      bullets: [
        'Verificação HMAC-SHA256 em todos os webhooks recebidos da Meta Cloud API e conectores internos.',
        'Chave de idempotência determinística impedindo duplicidade de clientes na SA1 e pedidos na SC5/SC6.',
        'Retry com backoff exponencial + DLQ com alerta operacional e replay auditável após correção cadastral.',
      ],
    },
    {
      id: 'autoatendimento-danfe-boletos-whatsapp',
      heading: 'Envio automático de DANFE/NF-e e segunda via de boletos no WhatsApp oficial',
      answerFirst:
        'Conectar SF2 e SE1 ao WhatsApp Business Cloud API permite entregar DANFE, XML e boletos em segundos por disparo automático pós-faturamento ou sob demanda via Agente de IA autenticado.',
      paragraphs: [
        'Grande parte do volume operacional em centrais B2B consiste em pedidos recorrentes de segunda via de boleto, confirmação de chave de acesso da NF-e ou consulta sobre o andamento de faturamento. Quando esses documentos ficam presos dentro do ERP, o comprador aciona vendedores ou o departamento financeiro pelo WhatsApp, gerando filas de espera evitáveis.',
        'Com a arquitetura integrada, dois fluxos funcionam de forma complementar. No fluxo proativo (push), assim que a SF2 registra a autorização da NF-e e a SE1 disponibiliza o título correspondente, o servidor dispara um template oficial aprovado pela Meta enviando o PDF da DANFE, o arquivo XML e o código de barras ou QR Code Pix diretamente para o contato financeiro cadastrado.',
        'No fluxo reativo (pull), o cliente pode solicitar a segunda via de um título vencido ou em aberto diretamente no WhatsApp. O Agente de IA valida a identidade do interlocutor com base no vínculo telefônico no CRM ou código OTP — sem coletar biometria vocal — consulta a SE1 em tempo real e entrega o documento atualizado em menos de 2 segundos em texto após retorno da API.',
      ],
      callout: {
        title: 'Segurança de Dados Fiscais e LGPD',
        body: 'Consultas de títulos na SE1 e entregas de NF-e/DANFE via WhatsApp trafegam sob TLS 1.3, armazenam metadados com criptografia AES-256 e aplicam validação prévia de vínculo de contato para evitar entrega de documentos fiscais a terceiros não autorizados.',
        variant: 'info',
      },
    },
    {
      id: 'implantacao-assistida-5-a-15-dias',
      heading: 'Roteiro de implantação assistida em 5 a 15 dias úteis',
      answerFirst:
        'A entrada em produção entre 5 e 15 dias úteis segue quatro fases controladas — descoberta de dicionário de dados, homologação em ambiente de testes do Protheus, validação de webhooks/DLQ e go-live assistido com monitoramento.',
      paragraphs: [
        'Projetos de integração com TOTVS Protheus exigem atenção aos campos específicos de cada empresa (campos customizados `_X` em SA1 e SC5). Na etapa inicial de diagnóstico, nossa equipe de engenharia mapeia os endpoints REST disponíveis, os campos obrigatórios de negócio e as regras de alçada financeira da contratante.',
        'Em seguida, configuramos os fluxos em ambiente de homologação (base teste do Protheus + número de sandbox/homologação WhatsApp), validando criação de cliente, gravação de pedido, retorno de nota fiscal SF2, consulta à SE1 e simulação controlada de quedas para comprovar o comportamento da DLQ.',
        'Após aprovação conjunta com a TI e a controladoria do cliente, a integração entra em produção assistida entre 5 e 15 dias úteis, com painel de observabilidade, alertas de exceção e suporte direto via WhatsApp com a equipe de engenharia METRYS.',
      ],
      bullets: [
        'Mapeamento de campos nativos e customizados (SA1, SC5, SC6, SF2, SE1) sem alterar a rotina contábil.',
        'Bateria de testes de idempotência e simulação de indisponibilidade do AppServer antes do go-live.',
        'Operação monitorada com logs auditáveis e suporte técnico especializado em ERP brasileiro.',
      ],
    },
  ],
  relatedSolutionPath: '/solucoes/automacoes-integracoes-erp',
  relatedPaths: [
    { label: 'Integração WhatsApp e TOTVS Protheus', href: '/integracoes/whatsapp-totvs-protheus' },
    { label: 'Fluxo Interativo WhatsApp, CRM e ERP', href: '/ferramentas/fluxo-integracao-interativo' },
    { label: 'Emissão Automática de NF-e e NFS-e', href: '/blog/emissao-automatica-nfe-nfse-whatsapp-crm-erp' },
    { label: 'Orquestração n8n, Make, Retry e DLQ', href: '/blog/orquestracao-n8n-make-webhooks-assinados-retry-dlq' },
    { label: 'Arquitetura Logística & ERP (/casos)', href: '/casos#logistica' },
    { label: 'Solicitar Integração Protheus', href: '/#formulario' },
  ],
};
