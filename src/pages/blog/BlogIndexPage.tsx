import { useState, type FC } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  Clock,
  Layers,
  ShieldCheck,
  Building2,
} from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { Footer } from '../../components/Footer';
import type { RouteMeta } from '../../config/routes';
import type { BlogPillar, BlogPost } from '../../content/blog/types';
import { BLOG_POSTS, BLOG_ROUTES } from '../../content/blog/blogRoutes';

export interface BlogIndexPageProps {
  meta?: RouteMeta;
  posts?: BlogPost[];
  onOpenContact?: () => void;
}

interface PillarFilterItem {
  id: BlogPillar;
  label: string;
}

const PILLAR_FILTERS: PillarFilterItem[] = [
  { id: 'crm-b2b', label: 'CRM B2B' },
  { id: 'agentes-ia-whatsapp-voz', label: 'Agentes IA & Voz' },
  { id: 'automacoes-erp', label: 'Automações & ERP' },
  { id: 'software-sob-medida', label: 'Software Sob Medida' },
  { id: 'seguranca-lgpd', label: 'Segurança & LGPD' },
];

const ECOSYSTEM_LINKS = [
  {
    title: 'METRYS CRM B2B',
    desc: 'Pipeline Kanban integrado ao WhatsApp oficial e previsibilidade comercial.',
    href: '/solucoes/crm-b2b',
  },
  {
    title: 'Agentes de IA & Voz',
    desc: 'Atendimento 24 horas por dia com SLA abaixo de 2s e troncos SIP homologados.',
    href: '/solucoes/agentes-ia-whatsapp-voz',
  },
  {
    title: 'Automações & ERP',
    desc: 'Webhooks resilientes com retry para TOTVS, SAP, Omie e Bling.',
    href: '/solucoes/automacoes-integracoes-erp',
  },
  {
    title: 'Software Sob Medida',
    desc: 'Sistemas corporativos com código-fonte 100% da contratante e RBAC.',
    href: '/solucoes/software-sob-medida',
  },
  {
    title: 'Dossiê Segurança & LGPD',
    desc: 'Arquitetura Zero-Data-Leak, AES-256, TLS 1.3, Art. 5º II, Art. 11, DPA e NDA.',
    href: '/seguranca-lgpd',
  },
  {
    title: 'Arquiteturas Setoriais (/casos)',
    desc: 'Topologias homologadas para Construção Civil, Saúde, Logística e Comércio.',
    href: '/casos',
  },
];

function formatDateBr(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export const BlogIndexPage: FC<BlogIndexPageProps> = ({
  meta = BLOG_ROUTES['/blog'],
  posts = BLOG_POSTS,
  onOpenContact,
}) => {
  const [activePillar, setActivePillar] = useState<'all' | BlogPillar>('all');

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

  const availablePillars = PILLAR_FILTERS.filter((item) =>
    posts.some((post) => post.pillar === item.id)
  );

  const visiblePosts =
    activePillar === 'all' ? posts : posts.filter((post) => post.pillar === activePillar);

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
                    <BookOpen className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />
                    <span>Acervo Técnico de Engenharia &amp; Conformidade</span>
                  </div>
                  <p className="text-base sm:text-lg text-[#334155] leading-relaxed font-normal">
                    {meta.answerFirst}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Pillar Filter & Articles Grid */}
        <section className="py-10 sm:py-12 bg-white border-y border-[#E2E8F0]">
          <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="space-y-1">
                <h2 className="text-xl sm:text-2xl font-black text-[#0A1128] tracking-tight">
                  Artigos Técnicos por Pilar de Engenharia
                </h2>
                <p className="text-xs sm:text-sm text-[#475569]">
                  Exibindo {visiblePosts.length} de {posts.length} guias técnicos de engenharia e negócios.
                </p>
              </div>

              {/* Direct sibling button group for interactive filtering */}
              <div
                role="group"
                aria-label="Filtrar artigos por pilar"
                className="flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  aria-pressed={activePillar === 'all'}
                  onClick={() => setActivePillar('all')}
                  className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-bold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1128] ${
                    activePillar === 'all'
                      ? 'bg-[#0A1128] text-white border-[#0A1128]'
                      : 'bg-[#F8FAFC] text-[#0A1128] border-[#CBD5E1] hover:bg-[#F1F5F9]'
                  }`}
                >
                  Todos
                </button>
                {availablePillars.map((pillar) => {
                  const isActive = activePillar === pillar.id;
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActivePillar(pillar.id)}
                      className={`min-h-[44px] px-4 py-2 rounded-full text-xs font-bold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1128] ${
                        isActive
                          ? 'bg-[#0A1128] text-white border-[#0A1128]'
                          : 'bg-[#F8FAFC] text-[#0A1128] border-[#CBD5E1] hover:bg-[#F1F5F9]'
                      }`}
                    >
                      {pillar.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visiblePosts.map((post) => (
                <article
                  key={post.slug}
                  className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#CBD5E1] shadow-sm flex flex-col justify-between space-y-5 transition-colors"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white border border-[#CBD5E1] text-[11px] font-bold text-[#1E2E4A] uppercase tracking-wider">
                        {post.pillarLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[#475569] font-medium">
                        <Clock className="w-3.5 h-3.5 text-[#1E2E4A]" aria-hidden="true" />
                        <span>{post.readingTimeMinutes} min</span>
                      </span>
                    </div>

                    <h2 className="text-lg sm:text-xl font-black text-[#0A1128] tracking-tight leading-snug">
                      <a
                        href={post.path}
                        className="hover:text-[#1E2E4A] transition-colors focus-visible:outline-none focus-visible:underline"
                      >
                        {post.title}
                      </a>
                    </h2>

                    <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-3">
                    <time
                      dateTime={post.datePublished}
                      className="text-xs font-medium text-[#475569]"
                    >
                      {formatDateBr(post.datePublished)}
                    </time>
                    <a
                      href={post.path}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0A1128] hover:text-[#2A4365] underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1128] rounded"
                    >
                      <span>Ler artigo técnico</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Internal Cross-Navigation Ecosystem */}
        <section className="py-12 bg-[#F8FAFC]">
          <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
            <div className="max-w-3xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E2E4A]">
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>Arquitetura &amp; Documentação Relacionada</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
                Explore os Módulos e Dossiês da METRYS Tecnologia
              </h2>
              <p className="text-sm sm:text-base text-[#475569]">
                Acesse diretamente nossas páginas técnicas de solução, conformidade LGPD e cenários homologados por setor.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {ECOSYSTEM_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="p-5 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#0A1128] shadow-sm flex flex-col justify-between space-y-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1128]"
                >
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-[#0A1128]">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E2E4A]">
                    <span>Acessar especificação</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Corporate CTA Band */}
        <section className="py-12 bg-white border-t border-[#E2E8F0]">
          <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="rounded-2xl bg-[#0A1128] text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-300">
                  <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Engenharia B2B sob NDA e DPA</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                  Quer desenhar sua arquitetura de CRM, IA ou integração ERP?
                </h2>
                <p className="text-sm sm:text-base text-[#CBD7E5] leading-relaxed">
                  Converse com a equipe de engenharia da METRYS Tecnologia para mapear requisitos de segurança, fluxos de WhatsApp/Voz e cronograma de implantação.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-shrink-0">
                <a
                  href="/#formulario"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm text-[#0A1128] bg-white hover:bg-[#F1F5F9] shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1128]"
                >
                  <span>Solicitar Diagnóstico Técnico</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/casos"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm text-white bg-[#1E2E4A] hover:bg-[#2A4365] border border-[#2A4365] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1128]"
                >
                  <Building2 className="w-4 h-4" aria-hidden="true" />
                  <span>Ver Arquiteturas Setoriais</span>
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
