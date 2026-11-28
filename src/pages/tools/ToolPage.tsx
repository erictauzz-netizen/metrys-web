import { useState, type FC } from 'react';
import {
  ArrowRight,
  Calculator,
  CalendarDays,
  CheckCircle2,
  Clock,
  Cpu,
  GitMerge,
  HelpCircle,
  Sparkles,
} from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { Footer } from '../../components/Footer';
import { ContactSection } from '../../components/ContactSection';
import { RoiCalculator } from '../../components/RoiCalculator';
import { CompanyDiagnostic } from '../../components/CompanyDiagnostic';
import { AiPlayground } from '../../components/AiPlayground';
import { WorkflowInteractive } from '../../components/WorkflowInteractive';
import { updatePillarInterest } from '../../lib/attribution';
import type { RouteMeta } from '../../config/routes';

interface ToolPageProps {
  meta: RouteMeta;
}

const SISTER_TOOLS = [
  {
    path: '/ferramentas/calculadora-roi-automacao',
    title: 'Calculadora de ROI de Automação',
    desc: 'Estime a economia operacional mensal e anual ao eliminar tarefas manuais com automação e IA.',
  },
  {
    path: '/ferramentas/diagnostico-ia-empresa',
    title: 'Diagnóstico de IA para Empresas',
    desc: 'Responda 3 perguntas objetivas e descubra quais módulos do ecossistema METRYS resolvem seu gargalo.',
  },
  {
    path: '/ferramentas/simulador-agente-ia',
    title: 'Simulador de Agente de IA (WhatsApp & Voz)',
    desc: 'Teste ao vivo triagem comercial, voz SIP/WebRTC, webhooks em ERP e arquitetura LGPD Zero-Data-Leak.',
  },
  {
    path: '/ferramentas/fluxo-integracao-interativo',
    title: 'Fluxo Interativo WhatsApp, CRM e ERP',
    desc: 'Inspecione passo a passo a esteira de captação, qualificação por IA, CRM e faturamento no ERP.',
  },
];

const SOLUTION_LINKS = [
  { href: '/solucoes/crm-b2b', label: 'METRYS CRM B2B' },
  { href: '/solucoes/agentes-ia-whatsapp-voz', label: 'Agentes de IA WhatsApp e Voz' },
  { href: '/solucoes/automacoes-integracoes-erp', label: 'Automações & Integrações ERP' },
  { href: '/solucoes/software-sob-medida', label: 'Software Sob Medida' },
  { href: '/seguranca-lgpd', label: 'Segurança & LGPD Zero-Data-Leak' },
];

function formatDateBr(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

function mapDiagnosticNamesToPillar(solutionNames: string[]): string {
  if (solutionNames.length >= 4) return 'all';
  const normalized = solutionNames.map((item) => item.toUpperCase());
  if (normalized.some((item) => item.includes('AI'))) return 'ai';
  if (normalized.some((item) => item.includes('CRM'))) return 'crm';
  if (normalized.some((item) => item.includes('AUTOMA'))) return 'flow';
  if (normalized.some((item) => item.includes('SOB MEDIDA'))) return 'systems';
  return 'all';
}

export const ToolPage: FC<ToolPageProps> = ({ meta }) => {
  const [pillar, setPillar] = useState<string>(meta.pillarKey ?? 'flow');
  const [notes, setNotes] = useState<string>(
    `Interesse na ferramenta ${meta.solutionName ?? meta.breadcrumbLabel} para avaliação na minha empresa.`
  );
  const [contactSeed, setContactSeed] = useState(0);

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

  const applyToolContextToContact = (nextPillar: string, nextNotes: string) => {
    updatePillarInterest(nextPillar);
    setPillar(nextPillar);
    setNotes(nextNotes);
    setContactSeed((prev) => prev + 1);
    scrollToContact();
  };

  const renderToolIcon = () => {
    switch (meta.toolKey) {
      case 'roi':
        return <Calculator className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />;
      case 'diagnostic':
        return <HelpCircle className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />;
      case 'playground':
        return <Cpu className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />;
      case 'workflow':
        return <GitMerge className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />;
      default:
        return <Sparkles className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />;
    }
  };

  const renderActiveTool = () => {
    switch (meta.toolKey) {
      case 'roi':
        return (
          <RoiCalculator
            onOpenContactWithValues={({ employees, hoursSaved, savings }) => {
              applyToolContextToContact(
                'flow',
                `Simulação ROI concluída: equipe de ${employees} colaboradores, projeção de ${hoursSaved} por mês em tempo poupado (em horas) e economia mensal estimada de R$ ${savings.toLocaleString('pt-BR')}.`
              );
            }}
          />
        );
      case 'diagnostic':
        return (
          <CompanyDiagnostic
            onRecommendationSelect={(solutionNames) => {
              const resolvedPillar = mapDiagnosticNamesToPillar(solutionNames);
              applyToolContextToContact(
                resolvedPillar,
                `Diagnóstico B2B concluído — módulos recomendados: ${solutionNames.join(', ')}. Gostaria de solicitar uma proposta para essa arquitetura.`
              );
            }}
          />
        );
      case 'playground':
        return (
          <AiPlayground
            onOpenContact={(toolNotes) => {
              applyToolContextToContact(
                'ai',
                toolNotes ||
                  'Testei o Simulador de Agente de IA METRYS e gostaria de implementar atendimento automatizado no WhatsApp e Voz.'
              );
            }}
          />
        );
      case 'workflow':
        return (
          <WorkflowInteractive
            onOpenContact={(toolNotes) => {
              applyToolContextToContact(
                'flow',
                toolNotes ||
                  'Analisei o Fluxo de Integração Interativo e gostaria de conectar WhatsApp, CRM B2B e ERP na minha operação.'
              );
            }}
          />
        );
      default:
        return null;
    }
  };

  const sisterTools = SISTER_TOOLS.filter((tool) => tool.path !== meta.path);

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

        {/* Hero Section */}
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

              {meta.answerFirst && (
                <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#1E2E4A] uppercase tracking-wider">
                    {renderToolIcon()}
                    <span>Visão Geral &amp; Como Usar Esta Ferramenta</span>
                  </div>
                  <p className="text-base sm:text-lg text-[#334155] leading-relaxed font-normal">
                    {meta.answerFirst}
                  </p>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-[#0A1128] hover:bg-[#1E2E4A] shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1128] focus-visible:ring-offset-2"
                >
                  <span>Solicitar Avaliação com Especialista</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                {meta.sla && (
                  <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-100/80 border border-slate-200 text-xs font-semibold text-[#475569]">
                    <Clock className="w-4 h-4 text-[#1E2E4A] flex-shrink-0" aria-hidden="true" />
                    <span>
                      Implantação Padrão:{' '}
                      <strong className="text-[#0A1128]">{meta.sla}</strong>
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Active Interactive Tool Component */}
        {renderActiveTool()}

        {/* Cross-Links to Sister Tools & Solutions */}
        <section className="py-12 bg-white border-b border-[#E2E8F0]">
          <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
            <div className="space-y-6">
              <div className="max-w-3xl space-y-2">
                <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
                  Outras Ferramentas Interativas do Ecossistema METRYS
                </h2>
                <p className="text-sm sm:text-base text-[#475569]">
                  Combine simulações de retorno, diagnóstico de gargalos, testes de IA conversacional e fluxos integrados de ponta a ponta.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {sisterTools.map((tool) => (
                  <article
                    key={tool.path}
                    className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-sm flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2">
                      <h3 className="text-base font-bold text-[#0A1128]">{tool.title}</h3>
                      <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{tool.desc}</p>
                    </div>
                    <a
                      href={tool.path}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A1128] hover:text-[#2A4365] underline underline-offset-4"
                    >
                      <span>Acessar ferramenta</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </article>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-6 sm:p-8 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1E2E4A] uppercase tracking-wider">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span>Explorar Pilares e Governança Técnica</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {SOLUTION_LINKS.map((link) => (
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
        </section>

        {/* Inline Contact Form */}
        <ContactSection
          key={contactSeed}
          pillarInterest={pillar}
          initialNotes={notes}
        />
      </main>

      <Footer currentPath={meta.path} />
    </div>
  );
};
