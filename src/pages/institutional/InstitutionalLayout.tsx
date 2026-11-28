import type { FC, ReactNode } from 'react';
import { ArrowRight, CalendarDays, ShieldCheck } from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { Footer } from '../../components/Footer';
import type { RouteMeta } from '../../config/routes';

export interface InstitutionalLayoutProps {
  meta: RouteMeta;
  badgeIcon?: ReactNode;
  answerFirstTitle?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  ctaTitle?: string;
  ctaDescription?: string;
  ctaButtonLabel?: string;
  onOpenContact?: () => void;
  children: ReactNode;
}

function formatDateBr(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export const InstitutionalLayout: FC<InstitutionalLayoutProps> = ({
  meta,
  badgeIcon,
  answerFirstTitle = 'Resumo Executivo & Diretriz Oficial',
  secondaryCtaLabel = 'Ver Segurança e LGPD',
  secondaryCtaHref = '/seguranca-lgpd',
  ctaTitle = 'Pronto para avaliar a arquitetura ideal para sua operação?',
  ctaDescription = 'Converse diretamente com a engenharia da METRYS Tecnologia para mapear integrações, requisitos de LGPD e cronograma de implantação.',
  ctaButtonLabel = 'Solicitar Diagnóstico Técnico',
  onOpenContact,
  children,
}) => {
  const dateIso = meta.dateModified ?? '2026-11-28';

  const handleNavbarContact = () => {
    if (onOpenContact) {
      onOpenContact();
      return;
    }
    if (typeof window !== 'undefined') {
      const target = document.getElementById('formulario') || document.getElementById('contato');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = '/#formulario';
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0A1128] flex flex-col font-sans selection:bg-[#0A1128] selection:text-white">
      <Navbar onOpenContact={handleNavbarContact} />

      <main className="flex-1 pt-24 pb-16">
        {/* Breadcrumb Navigation & Freshness Date */}
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <Breadcrumbs items={meta.breadcrumbs} />
          <div className="inline-flex items-center gap-1.5 text-xs text-[#475569] font-medium">
            <CalendarDays className="w-3.5 h-3.5 text-[#1E2E4A]" aria-hidden="true" />
            <span>
              Atualizado em <time dateTime={dateIso}>{formatDateBr(dateIso)}</time>
            </span>
          </div>
        </div>

        {/* Hero Section */}
        <section className="py-10 sm:py-14">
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
                    {badgeIcon ?? <ShieldCheck className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />}
                    <span>{answerFirstTitle}</span>
                  </div>
                  <p className="text-base sm:text-lg text-[#334155] leading-relaxed font-normal">
                    {meta.answerFirst}
                  </p>
                </div>
              )}

              {/* Primary CTA always linking visibly to /#formulario */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a
                  href="/#formulario"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-[#0A1128] hover:bg-[#1E2E4A] shadow-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1128] focus-visible:ring-offset-2"
                >
                  <span>{ctaButtonLabel}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                {secondaryCtaHref && secondaryCtaHref !== meta.path && (
                  <a
                    href={secondaryCtaHref}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-[#0A1128] bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1128] focus-visible:ring-offset-2"
                  >
                    <span>{secondaryCtaLabel}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Page Specific Content */}
        {children}

        {/* Bottom Corporate CTA Band */}
        <section className="py-12 bg-white border-t border-[#E2E8F0]">
          <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="rounded-2xl bg-[#0A1128] text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                  {ctaTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#CBD7E5] leading-relaxed">
                  {ctaDescription}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-shrink-0">
                <a
                  href="/#formulario"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-[#0A1128] bg-white hover:bg-[#F1F5F9] shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1128]"
                >
                  <span>Agendar Diagnóstico Técnico</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/solucoes/crm-b2b"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm text-white bg-[#1E2E4A] hover:bg-[#2A4365] border border-[#2A4365] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1128]"
                >
                  <span>Explorar Soluções</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
