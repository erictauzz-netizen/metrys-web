import type { FC } from 'react';
import {
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Layers,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { Footer } from '../../components/Footer';
import { ContactSection } from '../../components/ContactSection';
import { COMPARISONS_DATA } from './comparisonsData';
import type { RouteMeta } from '../../config/routes';

interface ComparisonPageProps {
  meta: RouteMeta;
}

const ALL_COMPARISONS = [
  {
    path: '/comparativos/metrys-crm-vs-hubspot-rd-pipedrive-kommo',
    title: 'METRYS CRM vs. HubSpot, RD Station, Pipedrive e Kommo',
    desc: 'WhatsApp oficial, integração a ERPs brasileiros, implantação assistida e governança LGPD.',
  },
  {
    path: '/comparativos/agentes-ia-whatsapp-vs-blip-zenvia-zaia',
    title: 'METRYS AI vs. Take Blip, Zenvia e Zaia (WhatsApp & Voz)',
    desc: 'Canais de texto, áudio PTT OGG/Opus, Voz WebRTC/SIP, RAG Zero-Data-Leak e Art. 11 LGPD.',
  },
  {
    path: '/comparativos/software-sob-medida-vs-saas-prateleira',
    title: 'Software Sob Medida vs. SaaS de Prateleira e Fábrica Tradicional',
    desc: 'Propriedade de código-fonte, eliminação de vendor lock-in, RBAC e sinergia com IA/ERP.',
  },
];

function formatDateBr(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export const ComparisonPage: FC<ComparisonPageProps> = ({ meta }) => {
  const content = COMPARISONS_DATA[meta.path];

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

  const siblingComparisons = ALL_COMPARISONS.filter((item) => item.path !== meta.path);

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
                    <Scale className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />
                    <span>Resumo Executivo &amp; Síntese Comparativa (Answer-First)</span>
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
                  <span>Solicitar Avaliação de Arquitetura</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                {meta.sla && (
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-100/80 border border-slate-200 text-xs font-semibold text-[#475569]">
                    <Clock className="w-4 h-4 text-[#1E2E4A] flex-shrink-0" aria-hidden="true" />
                    <span>
                      Prazo de Referência:{' '}
                      <strong className="text-[#0A1128]">{meta.sla}</strong>
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Semantic HTML Comparison Table */}
        <section className="py-12 bg-white border-b border-[#E2E8F0]">
          <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
            <div className="max-w-3xl space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
                {content.tableSectionTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#475569]">{content.tableSectionLead}</p>
            </div>

            <div className="md:overflow-x-auto md:rounded-2xl md:border md:border-[#CBD5E1] md:shadow-sm">
              <table className="block md:table w-full text-left border-collapse md:bg-white">
                <caption className="sr-only">{content.table.caption}</caption>
                <thead className="hidden md:table-header-group bg-[#0A1128] text-white">
                  <tr>
                    <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider">
                      {content.table.columns[0]}
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-300"
                    >
                      {content.table.columns[1]}
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#CBD7E5]"
                    >
                      {content.table.columns[2]}
                    </th>
                    <th
                      scope="col"
                      className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#CBD7E5]"
                    >
                      {content.table.columns[3]}
                    </th>
                  </tr>
                </thead>
                <tbody className="block md:table-row-group space-y-4 md:space-y-0 md:divide-y md:divide-[#E2E8F0]">
                  {content.table.rows.map((row) => (
                    <tr
                      key={row.criterion}
                      className="block md:table-row rounded-2xl md:rounded-none border border-[#CBD5E1] md:border-0 bg-white overflow-hidden shadow-sm md:shadow-none hover:bg-[#F8FAFC] transition-colors"
                    >
                      <th
                        scope="row"
                        className="block md:table-cell px-4 py-3 md:px-5 md:py-4 text-sm font-black md:font-bold text-white md:text-[#0A1128] bg-[#0A1128] md:bg-transparent align-top"
                      >
                        {row.criterion}
                      </th>
                      <td className="block md:table-cell px-4 py-3 md:px-5 md:py-4 text-sm font-semibold text-[#0A1128] border-t border-[#E2E8F0] md:border-t-0 align-top bg-emerald-50/40">
                        <span className="block md:hidden text-[11px] font-bold uppercase tracking-wider text-emerald-800 mb-1">
                          {content.table.columns[1]}
                        </span>
                        {row.metrys}
                      </td>
                      <td className="block md:table-cell px-4 py-3 md:px-5 md:py-4 text-sm text-[#475569] border-t border-[#E2E8F0] md:border-t-0 align-top">
                        <span className="block md:hidden text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-1">
                          {content.table.columns[2]}
                        </span>
                        {row.peerGroupA}
                      </td>
                      <td className="block md:table-cell px-4 py-3 md:px-5 md:py-4 text-sm text-[#475569] border-t border-[#E2E8F0] md:border-t-0 align-top">
                        <span className="block md:hidden text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-1">
                          {content.table.columns[3]}
                        </span>
                        {row.peerGroupB}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Factual Architectural Comparison Blocks */}
        <section className="py-12 bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
            <div className="max-w-3xl space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
                Diferenças Arquiteturais na Operação Real
              </h2>
              <p className="text-sm sm:text-base text-[#475569]">
                Critérios técnicos que determinam custo de manutenção, aderência à LGPD e velocidade de entrega.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {content.architectureBlocks.map((block) => (
                <article
                  key={block.title}
                  className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-4 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-[#0A1128]">{block.title}</h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{block.summary}</p>
                    <ul className="space-y-2.5 pt-2 border-t border-[#F1F5F9]">
                      {block.points.map((point) => (
                        <li key={point} className="flex items-start gap-2 text-xs sm:text-sm text-[#334155]">
                          <CheckCircle2
                            className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            {/* Objective Fit Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#CBD5E1] shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase tracking-wider">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  <span>Quando a Arquitetura METRYS é Mais Indicada</span>
                </div>
                <ul className="space-y-2.5">
                  {content.decisionFit.whenMetrys.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#0A1128]">
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1E2E4A] uppercase tracking-wider">
                  <Layers className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />
                  <span>Quando Avaliar Alternativas de Mercado</span>
                </div>
                <ul className="space-y-2.5">
                  {content.decisionFit.whenAlternatives.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#475569]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1E2E4A] flex-shrink-0 mt-2" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Cross-Links to Solutions, Interactive Tools & Sibling Comparisons */}
        <section className="py-12 bg-white border-b border-[#E2E8F0]">
          <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-6 space-y-4">
                <h2 className="text-lg font-black text-[#0A1128]">Soluções e Governança Relacionadas</h2>
                <div className="flex flex-wrap gap-3">
                  {content.relatedSolutions.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#CBD5E1] hover:border-[#0A1128] text-xs font-bold text-[#0A1128] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-6 space-y-4">
                <h2 className="text-lg font-black text-[#0A1128]">Ferramentas Interativas de Apoio</h2>
                <div className="flex flex-wrap gap-3">
                  {content.relatedTools.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#CBD5E1] hover:border-[#0A1128] text-xs font-bold text-[#0A1128] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-[#0A1128]">Outros Comparativos Técnicos B2B</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {siblingComparisons.map((item) => (
                  <article
                    key={item.path}
                    className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-sm flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <h3 className="text-base font-bold text-[#0A1128]">{item.title}</h3>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{item.desc}</p>
                    </div>
                    <a
                      href={item.path}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A1128] hover:text-[#2A4365] underline underline-offset-4"
                    >
                      <span>Ler comparativo completo</span>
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
          pillarInterest={meta.pillarKey ?? 'all'}
          initialNotes={`Li o comparativo "${meta.breadcrumbLabel}" e gostaria de avaliar a arquitetura para a minha empresa.`}
        />
      </main>

      <Footer currentPath={meta.path} />
    </div>
  );
};
