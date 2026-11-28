import type { FC } from 'react';
import {
  Building,
  HeartPulse,
  Truck,
  ShoppingBag,
  CheckCircle2,
  ArrowRight,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { InstitutionalLayout } from './InstitutionalLayout';
import { INSTITUTIONAL_ROUTES } from '../../config/institutionalRoutes';
import type { RouteMeta } from '../../config/routes';

export interface CasosPageProps {
  meta?: RouteMeta;
  onOpenContact?: () => void;
}

const SECTOR_ARCHITECTURES = [
  {
    id: 'construcao-civil',
    sector: 'Construção Civil',
    badge: 'CONSTRUTORAS, INCORPORADORAS & ENGENHARIA',
    icon: Building,
    summary:
      'Arquitetura homologada para vendas consultivas de alto ticket, controle de propostas de obra e acompanhamento técnico de múltiplos empreendimentos.',
    challenge:
      'Leads originados por portais imobiliários, campanhas e indicações costumam ficar dispersos entre corretores, planilhas e grupos informais, dificultando o acompanhamento de propostas e a passagem para o financeiro.',
    architecture: [
      'Pipeline Kanban no METRYS CRM estruturado por empreendimento, etapa de negociação e responsável comercial.',
      'Agente de IA no WhatsApp oficial com primeira resposta abaixo de 2 segundos para qualificar perfil, região e prazo de compra.',
      'Sincronização bidirecional de contratos aprovados e medições com ERPs corporativos como TOTVS e Omie.',
      'Histórico centralizado de documentos, revisões de proposta e lembretes automáticos de follow-up.',
    ],
    sla: 'Implantação padrão entre 5 e 15 dias úteis para CRM, WhatsApp e integrações ERP.',
    compliance: 'Isolamento multi-tenant Zero-Data-Leak e registro de consentimento do lead no funil.',
    solutionHref: '/solucoes/crm-b2b',
    solutionLabel: 'Ver Arquitetura METRYS CRM',
  },
  {
    id: 'saude',
    sector: 'Saúde',
    badge: 'CLÍNICAS, LABORATÓRIOS & OPERAÇÕES MÉDICAS',
    icon: HeartPulse,
    summary:
      'Topologia projetada para triagem administrativa, confirmação de agendas e atendimento omnichannel 24 horas por dia com aderência rigorosa à LGPD Art. 11.',
    challenge:
      'Centrais telefônicas e recepções enfrentam picos de demanda fora do horário comercial, gerando filas de espera para agendamento, remarcação e orientações preparatórias de exames.',
    architecture: [
      'Agentes de IA para WhatsApp (texto em 1,2s a 1,8s e recepção de áudio PTT) e voz conectada a troncos SIP parceiros homologados pela Anatel (P50 entre 900 ms e 1,8s).',
      'Integração direta com agendas clínicas (Google Calendar, Microsoft 365 ou API do sistema de gestão) para confirmar e reagendar horários.',
      'Enquadramento estrito sob LGPD Art. 5º, inciso II e Art. 11, II, "f" (tutela da saúde), com vedação de Legítimo Interesse.',
      'Biometria vocal (voiceprint) desabilitada por padrão, redação de dados clínicos em logs e aviso prévio de atendimento por IA.',
    ],
    sla: 'Implantação assistida entre 5 e 15 dias úteis com homologação conjunta de fluxos e scripts.',
    compliance: 'DPA específico para dados sensíveis de saúde, criptografia AES-256 / TLS 1.3 e expurgo TTL de áudios.',
    solutionHref: '/solucoes/agentes-ia-whatsapp-voz',
    solutionLabel: 'Ver Agentes de IA & Voz',
  },
  {
    id: 'logistica',
    sector: 'Logística',
    badge: 'TRANSPORTADORAS, OPERADORES & DISTRIBUIÇÃO',
    icon: Truck,
    summary:
      'Orquestração de eventos em tempo real ligando WhatsApp corporativo, portal de rastreamento e ERP (SAP, TOTVS, Bling) com filas idempotentes e logs auditáveis.',
    challenge:
      'Equipes de operação perdem tempo consultando manualmente status de embarque, comprovantes de entrega e emissão de documentos fiscais entre planilhas e o ERP.',
    architecture: [
      'Webhooks bidirecionais e filas com retry automático conectando ERPs (SAP, TOTVS, Omie, Bling) ao atendimento no WhatsApp.',
      'Consulta automática de status de pedido, nota fiscal e janela de entrega sem exposição direta do banco interno.',
      'Disparo de alertas operacionais e conciliação de ocorrências com trilha 100% auditável por transação.',
      'Painel sob medida opcional para gestão de fretes, comprovantes e indicadores operacionais em tempo real.',
    ],
    sla: '5 a 15 dias úteis para fluxos de automação ERP; 30 a 45 dias úteis para portais sob medida.',
    compliance: 'Logs imutáveis de integração, tokens assinados e segregação estrita por tenant.',
    solutionHref: '/solucoes/automacoes-integracoes-erp',
    solutionLabel: 'Ver Automações & Integrações ERP',
  },
  {
    id: 'comercio',
    sector: 'Comércio',
    badge: 'VAREJO ESTRUTURADO, ATACADO & DISTRIBUIDORES B2B',
    icon: ShoppingBag,
    summary:
      'Atendimento comercial imediato em WhatsApp, qualificação por catálogo e fechamento conectado ao faturamento automático no ERP sem digitação manual.',
    challenge:
      'Equipes comerciais recebem alto volume de mensagens e áudios simultâneos solicitando cotações, disponibilidade de estoque e segunda via de boletos/notas.',
    architecture: [
      'Agente de IA no WhatsApp Business API com resposta em menos de 2 segundos e compreensão de áudios PTT (.ogg/Opus).',
      'Consulta em tempo real a tabelas de preço, regras de pedido mínimo e estoque via API do Omie, Bling ou TOTVS.',
      'Criação automática de oportunidade no METRYS CRM com transbordo contextualizado para o vendedor da carteira.',
      'Emissão automatizada de pedidos, NF-e/NFS-e e conciliação financeira ao confirmar o fechamento no funil.',
    ],
    sla: 'Implantação assistida entre 5 e 15 dias úteis sem interrupção das vendas atuais.',
    compliance: 'Conformidade Tier B (CDC/CONAR) e proteção de carteira de clientes sob arquitetura Zero-Data-Leak.',
    solutionHref: '/solucoes/software-sob-medida',
    solutionLabel: 'Ver Sistemas & Portais B2B',
  },
];

const MATRIX_ROWS = [
  {
    setor: 'Construção Civil',
    modulos: 'METRYS CRM B2B + Agentes de IA WhatsApp + Integração ERP',
    governanca: 'Zero-Data-Leak, RBAC por empreendimento, consentimento de lead',
    sla: '5 a 15 dias úteis',
  },
  {
    setor: 'Saúde',
    modulos: 'METRYS AI (WhatsApp Texto/PTT + Voz SIP/WebRTC) + Agenda',
    governanca: 'LGPD Art. 5º, II e Art. 11 (tutela da saúde), sem voiceprint, DPA',
    sla: '5 a 15 dias úteis',
  },
  {
    setor: 'Logística',
    modulos: 'METRYS Automações ERP + Webhooks com Retry + Portal B2B',
    governanca: 'Trilha 100% auditável, tokens assinados, filas idempotentes',
    sla: '5 a 15 dias úteis (fluxos) / 30 a 45 dias úteis (portal)',
  },
  {
    setor: 'Comércio',
    modulos: 'METRYS AI WhatsApp (< 2s) + METRYS CRM + Omie/Bling/NF-e',
    governanca: 'AES-256, TLS 1.3, proteção de carteira e base de preços',
    sla: '5 a 15 dias úteis',
  },
];

export const CasosPage: FC<CasosPageProps> = ({
  meta = INSTITUTIONAL_ROUTES['/casos'],
  onOpenContact,
}) => {
  return (
    <InstitutionalLayout
      meta={meta}
      badgeIcon={<ShieldCheck className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />}
      answerFirstTitle="Governança Tier B (CDC/CONAR) — Arquiteturas Verificáveis"
      secondaryCtaLabel="Ver Dossiê Segurança & LGPD"
      secondaryCtaHref="/seguranca-lgpd"
      ctaTitle="Quer desenhar a arquitetura para o seu setor?"
      ctaDescription="Nossa equipe de engenharia analisa seus sistemas atuais (ERP, CRM, telefonia e WhatsApp) e entrega um plano de implantação com escopo e SLA definidos."
      ctaButtonLabel="Solicitar Arquitetura para Minha Empresa"
      onOpenContact={onOpenContact}
    >
      {/* Quick-jump Sector Anchors */}
      <section className="py-6 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-wrap items-center gap-3">
          <span className="text-xs font-bold uppercase tracking-wider text-[#475569] mr-2">
            Ir para arquitetura:
          </span>
          {SECTOR_ARCHITECTURES.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#F8FAFC] hover:bg-[#0A1128] text-xs font-bold text-[#0A1128] hover:text-white border border-[#CBD5E1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1128]"
            >
              <span>{item.sector}</span>
            </a>
          ))}
        </div>
      </section>

      {/* 4 Sector Sections */}
      <div className="divide-y divide-[#E2E8F0]">
        {SECTOR_ARCHITECTURES.map((item, idx) => {
          const Icon = item.icon;
          const isAltBg = idx % 2 === 1;
          return (
            <section
              key={item.id}
              id={item.id}
              className={`scroll-mt-24 py-12 sm:py-16 ${isAltBg ? 'bg-white' : 'bg-[#F8FAFC]'}`}
            >
              <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#CBD5E1] text-[11px] font-black tracking-wider text-[#1E2E4A] uppercase">
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{item.badge}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
                    {item.sector}: Arquitetura Homologada
                  </h2>
                  <p className="text-sm sm:text-base text-[#334155] leading-relaxed">{item.summary}</p>

                  <div className="p-4 rounded-xl bg-white border border-[#E2E8F0] space-y-1.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#1E2E4A]">
                      Gargalo Operacional Endereçado
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{item.challenge}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href={item.solutionHref}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0A1128] hover:text-[#2A4365] underline underline-offset-4"
                    >
                      <span>{item.solutionLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href="/#formulario"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#1E2E4A] hover:text-[#0A1128] underline underline-offset-4"
                    >
                      <span>Solicitar Implantação</span>
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-7 rounded-2xl bg-white border border-[#CBD5E1] p-6 sm:p-8 shadow-sm space-y-5">
                  <h3 className="text-lg font-bold text-[#0A1128]">
                    Topologia Técnica e Fluxo de Operação
                  </h3>
                  <ul className="space-y-3">
                    {item.architecture.map((step) => (
                      <li key={step} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155]">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E2E8F0]">
                    <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#1E2E4A]">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>SLA de Implantação</span>
                      </div>
                      <p className="text-xs font-semibold text-[#0A1128]">{item.sla}</p>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
                      <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#1E2E4A]">
                        <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Conformidade &amp; Segurança</span>
                      </div>
                      <p className="text-xs font-semibold text-[#0A1128]">{item.compliance}</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* Semantic Summary Table */}
      <section className="py-12 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
              Comparativo de Arquiteturas por Setor
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Resumo técnico de módulos, governança LGPD e prazos verificáveis para cada segmento homologado.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#CBD5E1] shadow-sm">
            <table className="w-full text-left border-collapse bg-white">
              <caption className="sr-only">
                Comparativo de arquiteturas setoriais homologadas da METRYS Tecnologia para Construção Civil, Saúde, Logística e Comércio
              </caption>
              <thead className="bg-[#0A1128] text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider">
                    Setor
                  </th>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#CBD7E5]">
                    Módulos METRYS
                  </th>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#CBD7E5]">
                    Governança &amp; Compliance
                  </th>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-300">
                    SLA de Implantação
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {MATRIX_ROWS.map((row) => (
                  <tr key={row.setor} className="hover:bg-[#F8FAFC] transition-colors">
                    <th scope="row" className="px-5 py-4 text-xs sm:text-sm font-bold text-[#0A1128] align-top">
                      {row.setor}
                    </th>
                    <td className="px-5 py-4 text-xs sm:text-sm text-[#334155] align-top">{row.modulos}</td>
                    <td className="px-5 py-4 text-xs sm:text-sm text-[#334155] align-top">{row.governanca}</td>
                    <td className="px-5 py-4 text-xs sm:text-sm font-semibold text-[#0A1128] align-top bg-emerald-50/40">
                      {row.sla}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </InstitutionalLayout>
  );
};
