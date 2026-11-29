import type { FC } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  FileText,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import { Navbar } from '../../components/Navbar';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { Footer } from '../../components/Footer';
import type { RouteMeta } from '../../config/routes';
import type { BlogPost } from '../../content/blog/types';
import { BLOG_BY_SLUG, BLOG_POSTS, BLOG_ROUTES } from '../../content/blog/blogRoutes';

export interface BlogPostPageProps {
  post?: BlogPost;
  meta?: RouteMeta;
  onOpenContact?: () => void;
}

function formatDateBr(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  return `${parts[2]}/${parts[1]}/${parts[0]}`;
}

export const BlogPostPage: FC<BlogPostPageProps> = ({
  post,
  meta,
  onOpenContact,
}) => {
  const resolvedPost =
    post ?? (meta?.blogSlug ? BLOG_BY_SLUG[meta.blogSlug] : undefined) ?? BLOG_POSTS[0];
  const resolvedMeta = meta ?? BLOG_ROUTES[resolvedPost.path];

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

  const samePillarPosts = BLOG_POSTS.filter(
    (item) => item.slug !== resolvedPost.slug && item.pillar === resolvedPost.pillar
  );
  const otherPillarPosts = BLOG_POSTS.filter(
    (item) => item.slug !== resolvedPost.slug && item.pillar !== resolvedPost.pillar
  );
  const otherPosts = [...samePillarPosts, ...otherPillarPosts].slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0A1128] flex flex-col font-sans selection:bg-[#0A1128] selection:text-white">
      <Navbar onOpenContact={handleNavbarContact} />

      <main className="flex-1 pt-24 pb-16">
        {/* Breadcrumb Navigation & Freshness Date */}
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <Breadcrumbs items={resolvedMeta.breadcrumbs} />
          <div className="inline-flex items-center gap-1.5 text-xs text-[#475569] font-medium">
            <CalendarDays className="w-3.5 h-3.5 text-[#1E2E4A]" aria-hidden="true" />
            <span>
              Atualizado em{' '}
              <time dateTime={resolvedPost.dateModified}>
                {formatDateBr(resolvedPost.dateModified)}
              </time>
            </span>
          </div>
        </div>

        {/* Article Header & Answer-First Summary */}
        <section className="py-6 sm:py-12">
          <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="max-w-3xl space-y-4 sm:space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#CBD5E1] shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#1E2E4A]" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-black tracking-widest text-[#0A1128] uppercase font-display">
                  {resolvedPost.pillarLabel}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1128] tracking-tight leading-[1.15]">
                {resolvedPost.title}
              </h1>

              <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
                {resolvedPost.excerpt}
              </p>

              {/* Editorial Metadata Row */}
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#475569] pt-1">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#0A1128]">
                  <UserCheck className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />
                  <span>{resolvedPost.authorName}</span>
                </span>
                <span aria-hidden="true" className="text-[#CBD5E1]">
                  •
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />
                  <span>
                    Publicado em{' '}
                    <time dateTime={resolvedPost.datePublished}>
                      {formatDateBr(resolvedPost.datePublished)}
                    </time>
                  </span>
                </span>
                <span aria-hidden="true" className="text-[#CBD5E1]">
                  •
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />
                  <span>{resolvedPost.readingTimeMinutes} min de leitura</span>
                </span>
              </div>

              {/* Answer-First Executive Summary Card */}
              <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-3 sm:space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1E2E4A] uppercase tracking-wider">
                  <BookOpen className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />
                  <span>Resumo Executivo</span>
                </div>
                <ul className="space-y-2.5">
                  {resolvedPost.tldr.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-[#334155] leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Quick-Jump Table of Contents */}
        <section className="py-5 bg-white border-y border-[#E2E8F0]">
          <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#475569] mr-1">
                Seções do artigo:
              </span>
              {resolvedPost.sections.map((section, idx) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F8FAFC] hover:bg-[#0A1128] text-xs font-bold text-[#0A1128] hover:text-white border border-[#CBD5E1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1128]"
                >
                  <span>
                    {idx + 1}. {section.heading}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Article Body Sections */}
        <article className="divide-y divide-[#E2E8F0]">
          {resolvedPost.sections.map((section, idx) => {
            const isAltBg = idx % 2 === 0;
            return (
              <section
                key={section.id}
                id={section.id}
                className={`scroll-mt-24 py-10 sm:py-12 ${isAltBg ? 'bg-[#F8FAFC]' : 'bg-white'}`}
              >
                <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
                  <div className="max-w-3xl space-y-5 sm:space-y-6">
                    <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
                      {section.heading}
                    </h2>

                    {/* Answer-First Lead Block */}
                    <div className="p-5 rounded-2xl bg-white border border-[#CBD5E1] shadow-sm space-y-2">
                      <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#1E2E4A]">
                        <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Síntese Técnica Direta</span>
                      </div>
                      <p className="text-sm sm:text-base font-medium text-[#0A1128] leading-relaxed">
                        {section.answerFirst}
                      </p>
                    </div>

                    {/* Technical Paragraphs */}
                    <div className="space-y-4">
                      {section.paragraphs.map((paragraph) => (
                        <p
                          key={paragraph}
                          className="text-sm sm:text-base text-[#334155] leading-relaxed"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {/* Optional Bullets */}
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="space-y-2.5 pt-1">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-sm sm:text-base text-[#334155] leading-relaxed"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {/* Optional Semantic HTML Table */}
                    {section.table && (
                      <div className="md:overflow-x-auto md:rounded-2xl md:border md:border-[#CBD5E1] md:shadow-sm">
                        <table className="block md:table w-full text-left border-collapse md:bg-white">
                          <caption className="sr-only">{section.table.caption}</caption>
                          <thead className="hidden md:table-header-group bg-[#0A1128] text-white">
                            <tr>
                              {section.table.headers.map((header, hIdx) => (
                                <th
                                  key={header}
                                  scope="col"
                                  className={`px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider ${
                                    hIdx === 0
                                      ? 'text-white'
                                      : hIdx === section.table!.headers.length - 1
                                        ? 'text-emerald-300'
                                        : 'text-[#CBD7E5]'
                                  }`}
                                >
                                  {header}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="block md:table-row-group space-y-4 md:space-y-0 md:divide-y md:divide-[#E2E8F0]">
                            {section.table.rows.map((row, rIdx) => (
                              <tr
                                key={`${rIdx}-${row[0]}`}
                                className="block md:table-row rounded-2xl md:rounded-none border border-[#CBD5E1] md:border-0 bg-white overflow-hidden shadow-sm md:shadow-none hover:bg-[#F8FAFC] transition-colors"
                              >
                                {row.map((cell, cIdx) =>
                                  cIdx === 0 ? (
                                    <th
                                      key={`${cIdx}-${cell}`}
                                      scope="row"
                                      className="block md:table-cell px-4 py-3 md:px-5 md:py-4 text-sm font-black md:font-bold text-white md:text-[#0A1128] bg-[#0A1128] md:bg-transparent align-top"
                                    >
                                      {cell}
                                    </th>
                                  ) : (
                                    <td
                                      key={`${cIdx}-${cell}`}
                                      className={`block md:table-cell px-4 py-3 md:px-5 md:py-4 text-sm border-t border-[#E2E8F0] md:border-t-0 align-top ${
                                        cIdx === row.length - 1
                                          ? 'font-semibold text-[#0A1128] bg-emerald-50/40'
                                          : 'text-[#334155]'
                                      }`}
                                    >
                                      {section.table?.headers[cIdx] && (
                                        <span className="block md:hidden text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-1">
                                          {section.table.headers[cIdx]}
                                        </span>
                                      )}
                                      {cell}
                                    </td>
                                  )
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {/* Optional Callout */}
                    {section.callout && (
                      <div
                        className={`p-5 rounded-2xl border space-y-2 ${
                          section.callout.variant === 'compliance'
                            ? 'border-emerald-200 bg-emerald-50/40'
                            : 'border-[#CBD5E1] bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <ShieldCheck
                            className={`w-4 h-4 flex-shrink-0 ${
                              section.callout.variant === 'compliance'
                                ? 'text-emerald-700'
                                : 'text-[#1E2E4A]'
                            }`}
                            aria-hidden="true"
                          />
                          <h3 className="text-sm sm:text-base font-bold text-[#0A1128]">
                            {section.callout.title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">
                          {section.callout.body}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </section>
            );
          })}
        </article>

        {/* Related Links & Cluster Navigation */}
        <section className="py-12 bg-white border-t border-[#E2E8F0]">
          <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
            <div className="rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-6 sm:p-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-[#0A1128] tracking-tight">
                    Próximos Passos e Documentação Relacionada
                  </h2>
                  <p className="text-xs sm:text-sm text-[#475569]">
                    Páginas técnicas e especificações oficiais conectadas a este tema.
                  </p>
                </div>
                <a
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0A1128] hover:text-[#2A4365] underline underline-offset-4"
                >
                  <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Voltar ao Blog Técnico</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={resolvedPost.relatedSolutionPath}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-[#0A1128] hover:bg-[#1E2E4A] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1128]"
                >
                  <span>Explorar Solução Principal</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                {resolvedPost.relatedPaths
                  .filter((item) => item.href !== resolvedPost.relatedSolutionPath)
                  .map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl font-bold text-xs sm:text-sm text-[#0A1128] bg-white hover:bg-[#F1F5F9] border border-[#CBD5E1] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1128]"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ))}
              </div>
            </div>

            {/* Related Editorial Articles */}
            <div className="space-y-4">
              <h2 className="text-xl font-black text-[#0A1128] tracking-tight">
                Outros Artigos de Engenharia da METRYS
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {otherPosts.map((other) => (
                  <article
                    key={other.slug}
                    className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col justify-between space-y-3"
                  >
                    <div className="space-y-2">
                      <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#1E2E4A]">
                        {other.pillarLabel}
                      </span>
                      <h3 className="text-base font-bold text-[#0A1128] leading-snug">
                        <a
                          href={other.path}
                          className="hover:text-[#1E2E4A] transition-colors focus-visible:outline-none focus-visible:underline"
                        >
                          {other.title}
                        </a>
                      </h3>
                    </div>
                    <a
                      href={other.path}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A1128] underline underline-offset-4"
                    >
                      <span>Ler artigo</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Corporate CTA Band */}
        <section className="py-12 bg-[#F8FAFC] border-t border-[#E2E8F0]">
          <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
            <div className="rounded-2xl bg-[#0A1128] text-white p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                  Pronto para aplicar esta arquitetura na sua empresa?
                </h2>
                <p className="text-sm sm:text-base text-[#CBD7E5] leading-relaxed">
                  Converse diretamente com os especialistas da METRYS Tecnologia para mapear ERPs, fluxos de atendimento, segurança LGPD e prazo de implantação.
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
                  href="/seguranca-lgpd"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-bold text-sm text-white bg-[#1E2E4A] hover:bg-[#2A4365] border border-[#2A4365] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A1128]"
                >
                  <span>Ver Segurança &amp; LGPD</span>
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
