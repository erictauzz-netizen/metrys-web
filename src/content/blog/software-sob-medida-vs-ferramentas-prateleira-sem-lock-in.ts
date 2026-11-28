import type { BlogPost } from './types';

export const softwareSobMedidaArticle: BlogPost = {
  slug: 'software-sob-medida-vs-ferramentas-prateleira-sem-lock-in',
  path: '/blog/software-sob-medida-vs-ferramentas-prateleira-sem-lock-in',
  pillar: 'software-sob-medida',
  pillarLabel: 'Software Sob Medida',
  title: 'Software Sob Medida vs. Ferramentas de Prateleira: Como Eliminar o Vendor Lock-in',
  seoTitle: 'Software Sob Medida vs SaaS sem Lock-in | METRYS',
  description:
    'Compare software corporativo sob medida (React, Node.js, PostgreSQL, RBAC e código 100% da contratante) contra ferramentas SaaS de prateleira.',
  excerpt:
    'Análise arquitetural sobre custo total de propriedade, propriedade intelectual, integrações com ERPs legados e entrega ágil de software sob medida sem dependência de fornecedor.',
  datePublished: '2026-11-28',
  dateModified: '2026-11-28',
  authorName: 'Equipe de Engenharia METRYS',
  readingTimeMinutes: 7,
  keywords: [
    'software sob medida',
    'desenvolvimento de software corporativo',
    'vendor lock-in',
    'SaaS vs software sob medida',
    'arquitetura React Node.js PostgreSQL',
    'propriedade intelectual código-fonte',
    'RBAC',
    'METRYS Tecnologia',
  ],
  tldr: [
    'Ferramentas SaaS de prateleira resolvem processos padronizados, mas criam gargalos quando a operação exige regras próprias de precificação, alçadas ou integração profunda com ERP.',
    'No modelo METRYS Software Sob Medida, o código-fonte é 100% da contratante, eliminando o risco de vendor lock-in e reajustes unilaterais por assento.',
    'A stack moderna — React, TypeScript, Next.js, Node.js e PostgreSQL — combina RBAC granular, criptografia AES-256 em repouso e TLS 1.3 em trânsito.',
    'As entregas ocorrem em sprints quinzenais com ambiente de homologação contínua e MVP estruturado a partir de 30 a 45 dias úteis.',
  ],
  sections: [
    {
      id: 'custo-oculto-saas-prateleira',
      heading: 'O custo oculto do SaaS de prateleira e do vendor lock-in',
      answerFirst:
        'Ferramentas SaaS genéricas parecem econômicas na contratação inicial, mas impõem custos crescentes quando a empresa precisa adaptar sua operação às limitações do fornecedor, pagar licenças por usuário ativo ou construir contornos manuais em planilhas paralelas.',
      paragraphs: [
        'Em operações B2B maduras, o diferencial competitivo raramente reside em tarefas genéricas de escritório. Ele costuma estar nas regras de formação de preço, nos fluxos de aprovação multi-nível, nas validações fiscais regionais e na forma como pedidos circulam entre equipe comercial, logística e faturamento.',
        'Quando uma empresa tenta encaixar essas regras particulares em plataformas fechadas de prateleira, três efeitos aparecem rapidamente: o time passa a manter controles paralelos fora do sistema, o orçamento mensal escala com cobranças por assento ou pacote de automações, e a companhia fica refém do roadmap de um fornecedor terceiro.',
        'Além do aspecto financeiro, existe o risco técnico de vendor lock-in. APIs com limites rígidos de requisições, formatos proprietários de exportação e ausência de acesso direto ao modelo relacional dificultam migrações futuras e encarecem qualquer integração com ERPs brasileiros como TOTVS, SAP, Omie ou Bling.',
      ],
      bullets: [
        'Limitações de schema: campos customizados não substituem entidades relacionais e regras transacionais consistentes.',
        'Escala punitiva por licença: cada novo operador de filial ou parceiro externo eleva o custo fixo recorrente.',
        'Fragilidade operacional: dezenas de gambiarras em planilhas surgem para suprir o que o SaaS não modela nativamente.',
        'Dependência de terceiros: alterações críticas de fluxo ficam bloqueadas esperando prioridades de outro fabricante.',
      ],
    },
    {
      id: 'arquitetura-metrys-sob-medida',
      heading: 'Arquitetura METRYS Sob Medida: Stack, RBAC e Segurança',
      answerFirst:
        'A engenharia da METRYS projeta plataformas web, portais B2B e sistemas internos sobre React, TypeScript, Next.js, Node.js e PostgreSQL, com controle de acesso RBAC granular, validação server-side obrigatória, criptografia AES-256 e TLS 1.3.',
      paragraphs: [
        'Ao contrário de protótipos construídos sem disciplina arquitetural, um sistema corporativo sob medida precisa nascer preparado para auditoria, crescimento de carga e manutenção por diferentes equipes ao longo dos anos. Por isso, adotamos tipagem estrita em TypeScript de ponta a ponta e modelagem relacional normalizada em PostgreSQL.',
        'Toda regra sensível de negócio — cálculo de comissões, alçadas de desconto, aprovação financeira e isolamento entre filiais ou clientes — é validada exclusivamente no backend. O frontend nunca atua como barreira única de segurança, evitando manipulações de payload e garantindo integridade transacional.',
        'Em termos de infraestrutura, o sistema pode operar em nuvem gerenciada (AWS, Vercel ou Azure) ou dentro da VPC e do banco de dados dedicados da própria contratante. Essa flexibilidade assegura governança plena de rede, backups automatizados e aderência às políticas internas de TI e segurança da informação.',
      ],
      bullets: [
        'Controle de acesso RBAC multi-perfil: permissões granulares por filial, unidade de negócio, carteira ou módulo.',
        'Criptografia e sigilo: AES-256 em repouso para dados persistidos e TLS 1.3 em todas as rotas de API e painéis.',
        'Observabilidade e auditoria: registro estruturado de alterações críticas, quem executou cada ação e timestamp imutável.',
        'Documentação técnica completa: diagramas de domínio, contratos OpenAPI e guias de deploy para continuidade autônoma.',
      ],
      callout: {
        title: 'Segurança desde o primeiro sprint (Security by Design)',
        body: 'Todo projeto sob medida incorpora revisão de autenticação, segregação por tenant, higienização de logs sem exposição de credenciais e assinatura prévia de NDA desde o discovery técnico.',
        variant: 'compliance',
      },
    },
    {
      id: 'comparativo-sob-medida-vs-saas',
      heading: 'Comparativo Técnico: Software Sob Medida vs. SaaS vs. Fábrica Tradicional',
      answerFirst:
        'A escolha entre software sob medida, SaaS de prateleira e fábricas de software tradicionais deve considerar propriedade do código, aderência às regras de negócio, capacidade de integração com IA e ERPs e previsibilidade do cronograma de entrega.',
      paragraphs: [
        'Muitas diretorias hesitam em contratar desenvolvimento personalizado porque associam o modelo a projetos intermináveis de fábricas tradicionais, com escopo engessado em contratos em cascata. A abordagem por sprints curtos com entregas demonstráveis elimina essa distância entre engenharia e operação.',
        'A tabela abaixo resume os critérios práticos avaliados por lideranças de TI, operações e compras antes de decidir pela construção de uma plataforma proprietária.',
      ],
      table: {
        caption:
          'Comparativo técnico entre SaaS de prateleira, fábrica tradicional e METRYS Software Sob Medida',
        headers: [
          'Critério de Decisão',
          'Ferramenta SaaS de Prateleira',
          'Fábrica Tradicional (Cascata)',
          'METRYS Software Sob Medida',
        ],
        rows: [
          [
            'Propriedade Intelectual',
            'Licença de uso temporária; zero acesso ao código-fonte',
            'Variável conforme contrato; frequentemente com dependência operacional',
            'Código-fonte 100% da contratante com repositório e documentação',
          ],
          [
            'Aderência às Regras B2B',
            'Operação precisa se adaptar às telas e limites do SaaS',
            'Modelagem lenta e pouco responsiva a mudanças durante o projeto',
            'Sistema moldado aos fluxos reais com validação contínua',
          ],
          [
            'Integração com ERP e IA',
            'Conectores genéricos e limites de API por plano',
            'Integrações tratadas como aditivos caros fora do escopo inicial',
            'APIs REST dedicadas para TOTVS, SAP, Omie, Bling, CRM e Agentes IA',
          ],
          [
            'Cronograma de Entrega',
            'Ativação rápida apenas para o que já vem pronto',
            'Meses até a primeira visualização funcional em tela',
            'Sprints ágeis com MVP estruturado a partir de 30 a 45 dias úteis',
          ],
        ],
      },
    },
    {
      id: 'convivencia-erp-legado-sprints',
      heading: 'Convivência com ERP legado via portais e APIs dedicadas',
      answerFirst:
        'Construir software sob medida não exige substituir o ERP atual da empresa; na maioria dos cenários B2B, a solução ideal cria portais dedicados e camadas de API que preservam o backoffice contábil enquanto modernizam a ponta operacional.',
      paragraphs: [
        'Substituir um ERP consolidado como TOTVS Protheus, TOTVS RM ou SAP Business One costuma demandar projetos longos e alto risco fiscal. Quando o gargalo está na experiência de representantes externos, clientes B2B, equipes de campo ou aprovações comerciais, trocar o ERP inteiro é o caminho mais caro.',
        'A engenharia da METRYS adota o padrão de desacoplamento progressivo: o sistema sob medida assume a interface web, o portal do cliente ou o fluxo de pedidos e aprovações, comunicando-se via APIs REST autenticadas ou filas de webhooks com o ERP existente.',
        'Desse modo, o primeiro MVP entra em operação a partir de 30 a 45 dias úteis por meio de sprints semanais ou quinzenais, entregando valor mensurável à diretoria enquanto o núcleo contábil e fiscal permanece intacto.',
      ],
      bullets: [
        'Portais B2B para distribuidoras e indústrias com tabela de preços dinâmica por CNPJ e pedido mínimo.',
        'Aplicações de campo e vistorias conectadas em tempo real ao estoque e faturamento do backoffice.',
        'Camadas de orquestração que unificam WhatsApp Business API, CRM comercial e ERP em um único histórico.',
      ],
    },
    {
      id: 'governanca-contratual-propriedade-intelectual',
      heading: 'Governança contratual e transferência de propriedade intelectual',
      answerFirst:
        'A eliminação definitiva do vendor lock-in depende tanto da arquitetura quanto do contrato: repositórios organizados, infraestrutura sob controle da contratante e cessão explícita dos direitos patrimoniais sobre o código desenvolvido sob encomenda.',
      paragraphs: [
        'Nos Termos de Uso e nos contratos específicos da METRYS Tecnologia, há separação clara entre eventuais módulos SaaS licenciados e o desenvolvimento de Software Sob Medida. No escopo sob encomenda, após a quitação das entregas acordadas, todos os direitos patrimoniais e o código-fonte passam a pertencer integralmente à empresa contratante.',
        'Para garantir autonomia real após o handover, entregamos histórico completo em repositório Git, variáveis de ambiente documentadas, esquema de banco de dados versionado por migrações e orientação arquitetural para o time interno ou parceiro futuro da contratante.',
        'Todo esse ciclo é acompanhado por Acordo de Confidencialidade (NDA) desde as primeiras reuniões de levantamento e por Acordo de Processamento de Dados (DPA) em conformidade com a LGPD, assegurando previsibilidade jurídica para compras, compliance e diretoria executiva.',
      ],
      callout: {
        title: 'Quer avaliar se sua demanda pede SaaS, automação ou Software Sob Medida?',
        body: 'Nossa equipe realiza discovery arquitetural para comparar prazo, custo de manutenção e aderência antes de você comprometer orçamento.',
        variant: 'info',
      },
    },
  ],
  relatedSolutionPath: '/solucoes/software-sob-medida',
  relatedPaths: [
    { label: 'METRYS Software Sob Medida', href: '/solucoes/software-sob-medida' },
    { label: 'Termos de Uso e Propriedade Intelectual', href: '/termos' },
    { label: 'Dossiê Segurança & LGPD', href: '/seguranca-lgpd' },
    { label: 'Solicitar Diagnóstico Arquitetural', href: '/#formulario' },
  ],
};
