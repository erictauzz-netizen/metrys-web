import type { BlogPost } from './types';

export const emissaoAutomaticaNfeNfseArticle: BlogPost = {
  slug: 'emissao-automatica-nfe-nfse-whatsapp-crm-erp',
  path: '/blog/emissao-automatica-nfe-nfse-whatsapp-crm-erp',
  pillar: 'automacoes-erp',
  pillarLabel: 'Automações & ERP',
  title: 'Emissão Automática de NF-e e NFS-e via WhatsApp, CRM Kanban e ERP',
  seoTitle: 'Emissão Automática de NF-e e NFS-e via WhatsApp | METRYS',
  description:
    'Dispare NF-e e NFS-e pelo Kanban do CRM ou WhatsApp com validação fiscal, idempotência, entrega de DANFE/XML e retry em instabilidades da SEFAZ.',
  excerpt:
    'Como automatizar o faturamento de produtos (NF-e) e serviços municipais (NFS-e) a partir do CRM e WhatsApp com validação cadastral prévia, idempotência e envio automático ao cliente.',
  datePublished: '2026-11-28',
  dateModified: '2026-11-28',
  authorName: 'Equipe de Engenharia METRYS',
  readingTimeMinutes: 8,
  keywords: [
    'emissão automática NF-e NFS-e',
    'faturamento automático CRM Kanban',
    'enviar DANFE XML WhatsApp',
    'validação fiscal CNPJ IE NCM',
    'idempotência emissão nota fiscal',
    'retry instabilidade SEFAZ prefeitura',
    'automação fiscal ERP Brasil',
    'METRYS Automações',
  ],
  tldr: [
    'Mudanças de etapa no Kanban do METRYS CRM ou confirmações registradas no WhatsApp oficial disparam automaticamente a emissão de NF-e (produto) ou NFS-e (serviço municipal) no ERP ou emissor fiscal homologado.',
    'Antes da transmissão, o middleware executa validação cadastral rigorosa — CNPJ válido de 14 dígitos, Inscrição Estadual, código municipal IBGE, NCM/CFOP e alíquotas — bloqueando erros antes de chegar à SEFAZ.',
    'Chaves determinísticas de idempotência evitam emissão em duplicidade, enquanto filas com retry exponencial absorvem oscilações de SEFAZ estaduais e portais municipais de NFS-e.',
    'Após a autorização, XML, PDF da DANFE/NFS-e e boleto ou Pix seguem automaticamente pelo WhatsApp Business API com trilha completa em audit_logs e implantação assistida em 5 a 15 dias úteis.',
  ],
  sections: [
    {
      id: 'gatilhos-kanban-whatsapp-para-faturamento',
      heading: 'Gatilhos de emissão: mudança de etapa no Kanban e confirmação no WhatsApp',
      answerFirst:
        'Vincular a emissão de NF-e e NFS-e a transições auditáveis no Kanban do CRM ou à aprovação formal no WhatsApp elimina o intervalo ocioso entre venda fechada e faturamento no ERP.',
      paragraphs: [
        'Em muitas operações B2B, o vendedor encerra a negociação, o cliente aprova o orçamento pelo WhatsApp, mas a nota fiscal só é gerada no fim do expediente ou no dia seguinte porque o pedido aguarda digitação manual na fila do departamento financeiro. Esse atraso trava a expedição logística, posterga o vencimento do boleto e aumenta a carga de conferência.',
        'Na arquitetura da METRYS, o gatilho de faturamento nasce diretamente do evento de negócio: mover um card para a coluna "Aprovado para Faturamento" no Kanban do CRM ou registrar o aceite formal de proposta dentro do atendimento no WhatsApp oficial. Esse evento dispara um webhook autenticado que consolida itens, valores, descontos, transportadora e condição de pagamento sem intervenção de planilhas intermediárias.',
        'É importante distinguir os dois fluxos tributários brasileiros. Para mercadorias e produtos físicos, o conector aciona o módulo de NF-e (modelo 55) junto ao ERP conectado (como TOTVS Protheus, SAP, Omie ou Bling) para autorização na SEFAZ estadual correspondente. Para prestação de serviços, o motor aciona o layout de NFS-e conforme o padrão municipal vigente (ABRASF, Ginfes, Betha ou Padrão Nacional), respeitando código de serviço LC 116 e retenções aplicáveis.',
      ],
      bullets: [
        'Separação clara de roteamento entre NF-e estadual (produtos) e NFS-e municipal (serviços).',
        'Aprovação opcional com dupla alçada no CRM antes de liberar pedidos acima de determinado valor.',
        'Sincronização nativa com a tabela fiscal e séries configuradas no ERP já utilizado pela empresa.',
      ],
    },
    {
      id: 'validacao-cadastral-antes-da-sefaz',
      heading: 'Validação cadastral prévia: CNPJ de 14 dígitos, IE, código municipal e alíquotas',
      answerFirst:
        'Rejeições na SEFAZ e em prefeituras acontecem quase sempre por dados incompletos digitados na origem; validar CNPJ de 14 dígitos, Inscrição Estadual, código IBGE, NCM e alíquotas antes da transmissão impede filas travadas.',
      paragraphs: [
        'Transmitir um lote fiscal sem saneamento prévio gera códigos de rejeição conhecidos — como divergência de Inscrição Estadual, município do tomador incompatível com a tabela do IBGE, NCM extinto ou erro de cálculo de base tributária. Quando isso acontece apenas na tela do financeiro, alguém precisa ligar para o vendedor ou para o comprador pedindo correção cadastral.',
        'Para eliminar esse vaivém, a camada de integração executa um checklist determinístico no momento em que o lead ou pedido é preparado no WhatsApp e no CRM. O validador confere dígitos verificadores de CNPJ válido com 14 dígitos (ou CPF de 11 dígitos quando aplicável), verifica a consistência entre UF, CEP e código de município IBGE e consulta a situação cadastral e o indicador de contribuinte de ICMS antes de submeter o pedido ao ERP.',
        'Nos itens da venda, o sistema confirma a presença de SKU ativo, NCM válido, CFOP compatível com operação interna ou interestadual e regras de alíquotas configuradas na matriz tributária da contratante. Se algum dado obrigatório faltar, o fluxo pausa antes da transmissão fiscal e notifica o responsável diretamente no card do CRM com a indicação exata do campo faltante.',
      ],
      table: {
        caption: 'Checklist de pré-validação fiscal e tratamento de falhas antes da transmissão',
        headers: ['Camada de Validação', 'Sem Automação (Manual)', 'Com Middleware Simples', 'Arquitetura METRYS (CRM + ERP)'],
        rows: [
          [
            'Dados do Destinatário',
            'Digitação manual sujeita a CNPJ ou IE incorretos',
            'Erro só aparece após rejeição da SEFAZ',
            'Checagem prévia de CNPJ de 14 dígitos, IE e código IBGE',
          ],
          [
            'Parâmetros Tributários',
            'Risco de NCM, CFOP ou alíquotas desatualizadas',
            'Falta de amarração com matriz fiscal do ERP',
            'Leitura direta de regras tributárias e TES/serviço no ERP',
          ],
          [
            'Controle de Duplicidade',
            'Risco de emitir duas notas para o mesmo pedido',
            'Reenvios geram lotes duplicados na fila',
            'Chave de idempotência única por pedido e etapa fiscal',
          ],
          [
            'Instabilidade SEFAZ / Prefeitura',
            'Operador precisa tentar manualmente várias vezes',
            'Falha silenciosa perde a solicitação de nota',
            'Retry exponencial automático, DLQ e trilha em audit_logs',
          ],
        ],
      },
    },
    {
      id: 'idempotencia-e-retry-instabilidades-sefaz-prefeituras',
      heading: 'Idempotência fiscal e retry automático contra instabilidades de SEFAZ e prefeituras',
      answerFirst:
        'Emitir duas notas fiscais para a mesma venda gera custo tributário e retrabalho de cancelamento; chaves de idempotência e retry exponencial garantem emissão única mesmo diante de timeouts em prefeituras e SEFAZ.',
      paragraphs: [
        'Portais municipais de NFS-e e autorizadores estaduais de NF-e sofrem oscilações conhecidas, especialmente nos primeiros e últimos dias úteis do mês. Um timeout de resposta após a transmissão pode deixar o integrador sem saber se a nota foi autorizada ou se o lote nem chegou a ser processado.',
        'Na engenharia da METRYS, cada solicitação de faturamento gera um identificador único e imutável de transação antes do envio. Caso ocorra perda de conexão durante a transmissão, o worker não dispara uma nova emissão cega: ele primeiro consulta o protocolo ou chave de referência no ERP/emissor para verificar se o documento já foi protocolado ou autorizado, prevenindo duplicidade fiscal.',
        'Se o serviço da SEFAZ ou da prefeitura estiver momentaneamente fora do ar (HTTP 502, 503 ou timeout de rede), a tarefa entra em fila assíncrona com retry exponencial e intervalos crescentes. Persistindo erro de regra tributária — como certificado digital vencido ou alteração de alíquota municipal — o evento é encaminhado à fila de exceção (DLQ) com alerta imediato para a equipe financeira e registro completo em audit_logs.',
      ],
      bullets: [
        'Consulta de status antes de retransmitir após timeout, evitando dupla tributação.',
        'Suporte a retorno assíncrono (RPS para NFS-e e consulta de recibo/chave para NF-e).',
        'Trilha auditável imutável registrando usuário disparador, payload validado, protocolo e XML autorizado.',
      ],
    },
    {
      id: 'entrega-automatica-xml-danfe-whatsapp',
      heading: 'Entrega automática de XML, PDF (DANFE/NFS-e) e cobrança no WhatsApp oficial',
      answerFirst:
        'Assim que o documento fiscal recebe autorização, o mesmo fluxo envia automaticamente o XML oficial, o PDF da DANFE ou NFS-e e o boleto ou Pix ao comprador pelo WhatsApp Business API.',
      paragraphs: [
        'A automação só entrega ganho operacional completo quando fecha a última milha de comunicação com o cliente. Sem integração com a mensageria oficial, o financeiro ainda precisa baixar o PDF e o XML, anexar em e-mails ou encaminhar manualmente no WhatsApp para cada comprador.',
        'Com a conclusão da emissão no ERP, um webhook de retorno captura o arquivo XML estruturado, o PDF da DANFE (ou espelho da NFS-e) e o documento de cobrança gerado na mesma operação. O envio acontece pelo canal oficial da empresa na WhatsApp Cloud API utilizando templates aprovados pela Meta quando fora da janela de 24 horas.',
        'Simultaneamente, os arquivos e a chave de acesso de 44 dígitos ficam anexados ao histórico do card no METRYS CRM, permitindo que o time comercial ou logístico acompanhe a conclusão da venda em tempo real e reenvie comprovantes em um clique caso o cliente solicite posteriormente.',
      ],
      callout: {
        title: 'Conformidade Contábil e Preservação de Regras Fiscais',
        body: 'A automação METRYS não substitui o ERP nem altera cálculos contábeis homologados pelo contador da empresa. O disparo apenas orquestra eventos autorizados utilizando as séries fiscais, certificados digitais A1/A3 configurados no emissor e tabelas tributárias mantidas pela contratante.',
        variant: 'compliance',
      },
    },
    {
      id: 'implantacao-observabilidade-5-a-15-dias',
      heading: 'Observabilidade fiscal e implantação assistida em 5 a 15 dias úteis',
      answerFirst:
        'A implantação assistida conecta o funil do CRM ao módulo fiscal do ERP em 5 a 15 dias úteis, validando emissões em ambiente de homologação da SEFAZ/prefeitura antes de liberar notas em produção.',
      paragraphs: [
        'Nenhuma automação fiscal entra no ar sem bateria completa de testes em ambiente de homologação (notas sem valor fiscal). Durante os 5 a 15 dias úteis de implantação assistida, simulamos vendas de produtos, prestações de serviço com retenções, erros cadastrais propositais e quedas simuladas de endpoint.',
        'Além da emissão bem-sucedida, validamos todo o ciclo de exceção: cancelamento dentro do prazo legal quando acionado no ERP, atualização de status no card do CRM e mascaramento de dados pessoais nos logs técnicos de depuração sob criptografia AES-256 e TLS 1.3.',
        'Ao entrar em produção, o gestor financeiro dispõe de painel claro mostrando notas emitidas, documentos entregues no WhatsApp e eventuais pendências cadastrais sinalizadas antes da transmissão.',
      ],
      bullets: [
        'Homologação obrigatória de cenários NF-e e NFS-e sem valor fiscal antes da virada para produção.',
        'Logs auditáveis com timestamp, protocolo de autorização e status de entrega no WhatsApp.',
        'Suporte técnico direto com a engenharia METRYS para evoluções de regras e novos municípios.',
      ],
    },
  ],
  relatedSolutionPath: '/solucoes/automacoes-integracoes-erp',
  relatedPaths: [
    { label: 'Integração WhatsApp, Omie e Bling', href: '/integracoes/whatsapp-omie-bling' },
    { label: 'Integração WhatsApp e TOTVS Protheus', href: '/integracoes/whatsapp-totvs-protheus' },
    { label: 'Calculadora de ROI de Automação', href: '/ferramentas/calculadora-roi-automacao' },
    { label: 'TOTVS Protheus e WhatsApp via API REST', href: '/blog/integracao-totvs-protheus-whatsapp-api-rest-pedidos-nfe' },
    { label: 'Omie, Bling e Conciliação Bancária', href: '/blog/omie-bling-conciliacao-bancaria-automatica-whatsapp-erp' },
    { label: 'Solicitar Automação Fiscal', href: '/#formulario' },
  ],
};
