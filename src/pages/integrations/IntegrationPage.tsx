import type { FC } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Cpu,
  GitMerge,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { Footer } from '../../components/Footer';
import { ContactSection } from '../../components/ContactSection';
import { INTEGRATIONS_DATA } from './integrationsData';
import type { RouteMeta } from '../../config/routes';

interface IntegrationPageProps {
  meta: RouteMeta;
}

const ALL_INTEGRATIONS = [
  {
    path: '/integracoes/whatsapp-totvs-protheus',
    title: 'WhatsApp Business API + TOTVS Protheus',
    desc: 'Endpoints REST (SA1, SC5/SC6, SF2, SE1), webhooks HMAC, idempotência, retry e DLQ.',
  },
  {
    path: '/integracoes/whatsapp-omie-bling',
    title: 'WhatsApp Oficial + Omie e Bling ERP',
    desc: 'JSON-RPC/REST e OAuth2 v3 para estoque, pedidos, NF-e/NFS-e, boletos e Pix em tempo real.',
  },
  {
    path: '/integracoes/sap-hubspot-rd-station',
    title: 'SAP Business One / S/4HANA + HubSpot e RD Station',
    desc: 'Service Layer, OData e webhooks bidirecionais preservando UTMs até o faturamento.',
  },
];

function formatDateBr(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export const IntegrationPage: FC<IntegrationPageProps> = ({ meta }) => {
  const content = INTEGRATIONS_DATA[meta.path];

  const scrollToContact = () => {
    if (typeof window === 'undefined') return;
    const targetEl = document.getElementById('formulario') || document.getElementById('contato');
    if (targetEl) {
      const navbarOffset = 75;
      const elementPosition = targetEl.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });

      window.setTimeout(() => {
        const input = targetEl.querySelector<HTMLInputElement>('input[type="text"], input');
        input?.focus({ preventScroll: true });
      }, 450);
    }
  };

  if (!content) {
    return null;
  }

  const siblingIntegrations = ALL_INTEGRATIONS.filter((item) => item.path !== meta.path);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0A1128] flex flex-col font-sans selection:bg-[#0A1128] selection:text-white">
      <Navbar onOpenContact={scrollToContact} currentPath={meta.path} />

      <main className="flex-1 pt-24 pb-16">
        {/* Breadcrumb Navigation & Freshness Date */}
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <Breadcrumbs items={meta.breadcrumbs} />
          <div className="inline-flex items-center gap-1.5 text-xs text-[#475569] font-medium">
            <CalendarDays className="w-3.5 h-3.5 text-[#1E2E4A]" aria-hidden="true" />
            <span>
              Atualizado em{' '}
              <time dateTime={meta.dateModified ?? '2026-11-28'}>
                {formatDateBr(meta.dateModified ?? '2026-11-28')}
              </time>
            </span>
          </div>
        </div>

        {/* Hero + Answer-First */}
        <section className="py-10 sm:py-14 border-b border-[#E2E8F0]">
          <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="max-w-4xl space-y-6">
              {meta.badge && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#CBD5E1] shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#1E2E4A]" aria-hidden="true" />
                  <span className="text-[11px] sm:text-xs font-black tracking-widest text-[#0A1128] uppercase font-display">
                    {meta.badge}
                  </span>
                </div>
              )}

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1128] tracking-tight leading-[1.15]">
                {meta.h1}
              </h1>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed">
                {content.subtitle}
              </p>

              {meta.answerFirst && (
                <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1E2E4A] uppercase tracking-wider">
                    <GitMerge className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />
                    <span>Arquitetura de Integração &amp; Escopo Técnico</span>
                  </div>
                  <p className="text-base sm:text-lg text-[#334155] leading-relaxed font-normal">
                    {meta.answerFirst}
                  </p>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a
                  href="#formulario"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToContact();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-[#0A1128] hover:bg-[#1E2E4A] shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1128] focus-visible:ring-offset-2"
                >
                  <span>Solicitar Arquitetura Desta Integração</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                {meta.sla && (
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-100/80 border border-slate-200 text-xs font-semibold text-[#475569]">
                    <Clock className="w-4 h-4 text-[#1E2E4A] flex-shrink-0" aria-hidden="true" />
                    <span>
                      Onboarding e Go-Live:{' '}
                      <strong className="text-[#0A1128]">{meta.sla}</strong>
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Technical Architecture & Protocols */}
        <section className="py-12 bg-white border-b border-[#E2E8F0]">
          <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
            <div className="max-w-3xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#1E2E4A] uppercase tracking-wider">
                <Cpu className="w-4 h-4" aria-hidden="true" />
                <span>Camadas &amp; Protocolos de Comunicação</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
                Arquitetura Técnica e APIs Suportadas
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                {content.stackSummary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {content.architectureItems.map((item) => (
                <article
                  key={item.layer}
                  className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-sm space-y-3"
                >
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#1E2E4A] bg-white px-3 py-1 rounded-full border border-[#CBD5E1]">
                    {item.layer}
                  </span>
                  <h3 className="text-base font-bold text-[#0A1128]">{item.protocol}</h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{item.details}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bidirectional Data Flow Table */}
        <section className="py-12 bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
            <div className="max-w-3xl space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
                Fluxo Bidirecional de Dados
              </h2>
              <p className="text-sm sm:text-base text-[#475569]">
                Mapeamento objetivo de origem, destino, entidade sincronizada e garantia de consistência transacional.
              </p>
            </div>

            <div className="md:overflow-x-auto md:rounded-2xl md:border md:border-[#CBD5E1] md:shadow-sm">
              <table className="block md:table w-full text-left border-collapse md:bg-white">
                <caption className="sr-only">{content.flowTable.caption}</caption>
                <thead className="hidden md:table-header-group bg-[#0A1128] text-white">
                  <tr>
                    <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider">
                      Entidade / Evento
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#CBD7E5]"
                    >
                      Sentido do Fluxo
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#CBD7E5]"
                    >
                      Mecanismo Técnico
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-300"
                    >
                      Confiabilidade &amp; Auditoria
                    </th>
                  </tr>
                </thead>
                <tbody className="block md:table-row-group space-y-4 md:space-y-0 md:divide-y md:divide-[#E2E8F0]">
                  {content.flowTable.rows.map((row) => (
                    <tr
                      key={row.entity}
                      className="block md:table-row rounded-2xl md:rounded-none border border-[#CBD5E1] md:border-0 bg-white overflow-hidden shadow-sm md:shadow-none hover:bg-[#F8FAFC] transition-colors"
                    >
                      <th
                        scope="row"
                        className="block md:table-cell px-4 py-3 md:px-5 md:py-4 text-sm font-black md:font-bold text-white md:text-[#0A1128] bg-[#0A1128] md:bg-transparent align-top"
                      >
                        {row.entity}
                      </th>
                      <td className="block md:table-cell px-4 py-3 md:px-5 md:py-4 text-sm font-semibold text-[#1E2E4A] border-t border-[#E2E8F0] md:border-t-0 align-top">
                        <span className="block md:hidden text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-1">
                          Sentido do Fluxo
                        </span>
                        {row.direction}
                      </td>
                      <td className="block md:table-cell px-4 py-3 md:px-5 md:py-4 text-sm text-[#475569] border-t border-[#E2E8F0] md:border-t-0 align-top">
                        <span className="block md:hidden text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-1">
                          Mecanismo Técnico
                        </span>
                        {row.mechanism}
                      </td>
                      <td className="block md:table-cell px-4 py-3 md:px-5 md:py-4 text-sm font-medium text-[#0A1128] border-t border-[#E2E8F0] md:border-t-0 align-top bg-emerald-50/40">
                        <span className="block md:hidden text-[11px] font-bold uppercase tracking-wider text-emerald-800 mb-1">
                          Confiabilidade &amp; Auditoria
                        </span>
                        {row.reliability}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Webhooks HMAC, Idempotency, Retry & DLQ + LGPD */}
        <section className="py-12 bg-white border-b border-[#E2E8F0]">
          <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#1E2E4A] uppercase tracking-wider">
                  <RefreshCw className="w-4 h-4" aria-hidden="true" />
                  <span>Resiliência Operacional</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
                  Webhooks HMAC, Idempotência, Retry e Dead-Letter Queue (DLQ)
                </h2>
              </div>

              <div className="space-y-4">
                {content.resiliencePillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5"
                  >
                    <h3 className="text-base font-bold text-[#0A1128]">{pillar.title}</h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-6 sm:p-8 space-y-5 self-start">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span>Segurança &amp; Salvaguardas LGPD</span>
              </div>
              <h2 className="text-xl font-black text-[#0A1128]">
                Zero-Data-Leak, Criptografia e Governança
              </h2>
              <ul className="space-y-3">
                {content.lgpdSafeguards.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155]">
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <a
                  href="/seguranca-lgpd"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A1128] hover:text-[#2A4365] underline underline-offset-4"
                >
                  <span>Ler dossiê técnico de Segurança &amp; LGPD</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Onboarding & SLA Phases + Internal Links */}
        <section className="py-12 bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
            <div className="space-y-6">
              <div className="max-w-3xl space-y-2">
                <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
                  Onboarding Assistido e SLA de Implantação (5 a 15 dias úteis)
                </h2>
                <p className="text-sm sm:text-base text-[#475569]">
                  Condução técnica remota junto à TI e à operação comercial, sem interromper o faturamento atual.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {content.onboardingSteps.map((step) => (
                  <article
                    key={step.phase}
                    className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-3"
                  >
                    <span className="inline-block px-3 py-1 rounded-lg bg-[#0A1128] text-white text-[11px] font-bold uppercase tracking-wider">
                      {step.phase}
                    </span>
                    <h3 className="text-base font-bold text-[#0A1128]">{step.title}</h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{step.desc}</p>
                  </article>
                ))}
              </div>
            </div>

            {/* Cross-links to Soluções, Ferramentas e Sibling Integrations */}
            <div className="rounded-2xl bg-white border border-[#CBD5E1] p-6 sm:p-8 space-y-6">
              <div className="space-y-2">
                <h2 className="text-xl font-black text-[#0A1128]">
                  Explore o Ecossistema de Automações e Outras Integrações ERP
                </h2>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href="/solucoes/automacoes-integracoes-erp"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0A1128] text-white text-xs font-bold hover:bg-[#1E2E4A] transition-colors"
                  >
                    <span>Pilar Automações &amp; Integrações ERP</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="/ferramentas/fluxo-integracao-interativo"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#0A1128] text-xs font-bold text-[#0A1128] transition-colors"
                  >
                    <span>Fluxo Interativo WhatsApp, CRM e ERP</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="/ferramentas/calculadora-roi-automacao"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] hover:border-[#0A1128] text-xs font-bold text-[#0A1128] transition-colors"
                  >
                    <span>Calculadora de ROI de Automação</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-[#E2E8F0]">
                {siblingIntegrations.map((item) => (
                  <article
                    key={item.path}
                    className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-1.5">
                      <h3 className="text-base font-bold text-[#0A1128]">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-[#475569]">{item.desc}</p>
                    </div>
                    <a
                      href={item.path}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A1128] hover:text-[#2A4365] underline underline-offset-4"
                    >
                      <span>Ver arquitetura completa</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Inline Contact Form */}
        <ContactSection
          pillarInterest={meta.pillarKey ?? 'flow'}
          initialNotes={`Gostaria de avaliar a integração "${meta.breadcrumbLabel}" para minha empresa.`}
        />
      </main>

      <Footer currentPath={meta.path} />
    </div>
  );
};
