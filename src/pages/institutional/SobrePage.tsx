import type { FC } from 'react';
import {
  Building2,
  Globe2,
  Mail,
  Phone,
  ShieldAlert,
  ArrowRight,
  Database,
  PhoneCall,
  Layers,
  Code2,
  CheckCircle2,
} from 'lucide-react';
import { InstitutionalLayout } from './InstitutionalLayout';
import { BrandSignatureBanner } from '../../components/BrandSignatureBanner';
import { INSTITUTIONAL_ROUTES } from '../../config/institutionalRoutes';
import { ENTITY_CONFIG } from '../../config/entity';
import { trackWhatsAppClick } from '../../lib/attribution';
import type { RouteMeta } from '../../config/routes';

export interface SobrePageProps {
  meta?: RouteMeta;
  onOpenContact?: () => void;
}

const PILLAR_SUMMARY = [
  {
    icon: Database,
    name: 'METRYS CRM',
    subtitle: 'Gestão Comercial B2B',
    desc: 'Pipeline Kanban integrado ao WhatsApp corporativo, registro automático de interações e follow-up estruturado em 5 a 15 dias úteis.',
    href: '/solucoes/crm-b2b',
    linkLabel: 'Explorar METRYS CRM',
  },
  {
    icon: PhoneCall,
    name: 'METRYS AI',
    subtitle: 'Agentes de IA para WhatsApp e Voz',
    desc: 'Triagem e qualificação 24/7 com resposta em texto abaixo de 2 segundos, suporte a áudio PTT e integração a troncos SIP parceiros homologados pela Anatel.',
    href: '/solucoes/agentes-ia-whatsapp-voz',
    linkLabel: 'Explorar Agentes de IA',
  },
  {
    icon: Layers,
    name: 'METRYS Automações',
    subtitle: 'Integrações ERP & Workflows',
    desc: 'Sincronização bidirecional entre WhatsApp, CRM e ERPs brasileiros (TOTVS, SAP, Omie, Bling) com webhooks resilientes e logs auditáveis.',
    href: '/solucoes/automacoes-integracoes-erp',
    linkLabel: 'Explorar Automações ERP',
  },
  {
    icon: Code2,
    name: 'METRYS Sob Medida',
    subtitle: 'Sistemas Web & Portais B2B',
    desc: 'Engenharia em React, Next.js, Node.js e PostgreSQL com controle RBAC, MVP a partir de 30 a 45 dias úteis e código-fonte 100% da contratante.',
    href: '/solucoes/software-sob-medida',
    linkLabel: 'Explorar Software Sob Medida',
  },
];

const DISAMBIGUATION_ROWS = [
  {
    entidade: 'METRYS Tecnologia (Oficial)',
    dominio: 'https://metrys.com.br',
    situacao: 'Entidade oficial deste portal. Ecossistema B2B de CRM, Agentes de IA, Automações ERP e Software Sob Medida no Brasil.',
  },
  {
    entidade: 'metry.cc',
    dominio: 'metry.cc',
    situacao: 'Empresa terceira independente. Sem vínculo societário, comercial ou técnico com a METRYS Tecnologia.',
  },
  {
    entidade: 'metries.com.br',
    dominio: 'metries.com.br',
    situacao: 'Domínio terceiro independente. Não pertence nem representa a METRYS Tecnologia.',
  },
  {
    entidade: 'metry.com.br',
    dominio: 'metry.com.br',
    situacao: 'Domínio terceiro independente. Não possui afiliação ou parceria com a METRYS Tecnologia.',
  },
  {
    entidade: 'metry.io',
    dominio: 'metry.io',
    situacao: 'Projeto internacional independente. Sem qualquer ligação jurídica ou operacional com a METRYS Tecnologia.',
  },
];

export const SobrePage: FC<SobrePageProps> = ({
  meta = INSTITUTIONAL_ROUTES['/sobre'],
  onOpenContact,
}) => {
  const whatsappDigits = ENTITY_CONFIG.phone.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    'Olá! Vim pela página institucional da METRYS Tecnologia e gostaria de falar com um especialista.'
  )}`;
  const displayPhone = '+55 (71) 99170-2563';

  return (
    <InstitutionalLayout
      meta={meta}
      badgeIcon={<Building2 className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />}
      answerFirstTitle="Identidade Oficial da Organização"
      secondaryCtaLabel="Conhecer Segurança e LGPD"
      secondaryCtaHref="/seguranca-lgpd"
      ctaTitle="Fale diretamente com a engenharia da METRYS Tecnologia"
      ctaDescription="Atendemos empresas em todo o Brasil com diagnóstico técnico assistido para CRM B2B, Agentes de IA, integrações ERP e Software Sob Medida."
      ctaButtonLabel="Solicitar Diagnóstico B2B"
      onOpenContact={onOpenContact}
    >
      {/* Institutional Positioning + Coverage */}
      <section className="py-12 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
              Quem Somos e Como Atuamos no Brasil
            </h2>
            <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
              A <strong className="text-[#0A1128]">{ENTITY_CONFIG.legalName}</strong> projeta, integra e implanta
              sistemas corporativos com inteligência artificial aplicada para médias e grandes empresas em todo o{' '}
              <strong className="text-[#0A1128]">Brasil</strong>. Nosso modelo operacional combina arquitetura de
              software sob medida, orquestração de fluxos com ERPs brasileiros e atendimento comercial assistido por
              especialistas humanos.
            </p>
            <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
              Em vez de forçar a empresa a abandonar seus sistemas de retaguarda ou adotar soluções engessadas de
              prateleira, conectamos WhatsApp Business API, CRM B2B, voz via operadoras parceiras e plataformas como
              TOTVS, SAP, Omie e Bling em uma única operação rastreável e em conformidade com a LGPD.
            </p>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#CBD5E1] text-xs font-bold text-[#0A1128]">
              <Globe2 className="w-3.5 h-3.5 text-[#1E2E4A]" aria-hidden="true" />
              <span>Operação Nacional — Brasil (PT-BR)</span>
            </div>
            <ul className="space-y-3 text-xs sm:text-sm text-[#334155]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#0A1128]">Atendimento 100% remoto e implantação assistida:</strong> acompanhamento
                  direto de engenheiros e consultores em todo o território brasileiro.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#0A1128]">Prazos claros de engenharia:</strong> 5 a 15 dias úteis para CRM,
                  Agentes de IA e Automações padrão; a partir de 30 a 45 dias úteis para MVP de Software Sob Medida.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-[#0A1128]">Governança transparente:</strong> sigilo corporativo (NDA), DPA e
                  arquitetura Zero-Data-Leak publicados em{' '}
                  <a href="/seguranca-lgpd" className="font-bold text-[#0A1128] underline underline-offset-2">
                    /seguranca-lgpd
                  </a>
                  .
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4-Pillar Ecosystem Links */}
      <section className="py-12 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
              Os 4 Pilares do Ecossistema METRYS
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Cada módulo pode ser implantado de forma independente ou integrado aos demais pilares da operação.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLAR_SUMMARY.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.href}
                  className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] flex items-center justify-center text-[#0A1128]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#0A1128]">{pillar.name}</h3>
                      <p className="text-xs font-semibold text-[#1E2E4A]">{pillar.subtitle}</p>
                    </div>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{pillar.desc}</p>
                  </div>

                  <a
                    href={pillar.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0A1128] hover:text-[#2A4365] underline underline-offset-4"
                  >
                    <span>{pillar.linkLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </article>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs sm:text-sm font-bold">
            <a
              href="/casos"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#CBD5E1] text-[#0A1128] hover:bg-[#F1F5F9] transition-colors"
            >
              <span>Ver Arquiteturas Setoriais</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="/blog"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white border border-[#CBD5E1] text-[#0A1128] hover:bg-[#F1F5F9] transition-colors"
            >
              <span>Acessar Hub Técnico (/blog)</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Official Brand Signature Banner */}
      <section className="py-12 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
              Assinatura Oficial do Ecossistema METRYS
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Acesse diretamente qualquer um dos quatro pilares da plataforma corporativa ou conecte seus ERPs existentes.
            </p>
          </div>
          <BrandSignatureBanner />
        </div>
      </section>

      {/* Official Brand Disambiguation */}
      <section className="py-12 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
          <div className="rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2.5">
              <ShieldAlert className="w-5 h-5 text-[#1E2E4A] flex-shrink-0" aria-hidden="true" />
              <h2 className="text-xl sm:text-2xl font-black text-[#0A1128] tracking-tight">
                Desambiguação Oficial de Marca e Domínio
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
              Para proteção de clientes, parceiros e mecanismos de busca, declaramos formalmente que a{' '}
              <strong className="text-[#0A1128]">METRYS Tecnologia</strong> opera exclusivamente pelo domínio oficial{' '}
              <strong className="text-[#0A1128]">https://metrys.com.br</strong>. Não possuímos qualquer vínculo
              jurídico, operacional ou comercial com os domínios semelhantes listados abaixo:
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#CBD5E1] shadow-sm">
            <table className="w-full text-left border-collapse bg-white">
              <caption className="sr-only">
                Tabela de desambiguação oficial da METRYS Tecnologia contra domínios terceiros sem vínculo
              </caption>
              <thead className="bg-[#0A1128] text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider">
                    Identificação / Domínio
                  </th>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#CBD7E5]">
                    Endereço Web
                  </th>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-300">
                    Relação com a METRYS Tecnologia
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {DISAMBIGUATION_ROWS.map((row, index) => (
                  <tr key={row.dominio} className="hover:bg-[#F8FAFC] transition-colors">
                    <th scope="row" className="px-5 py-4 text-xs sm:text-sm font-bold text-[#0A1128] align-top">
                      {row.entidade}
                    </th>
                    <td className="px-5 py-4 text-xs sm:text-sm font-mono text-[#1E2E4A] align-top">
                      {row.dominio}
                    </td>
                    <td
                      className={`px-5 py-4 text-xs sm:text-sm align-top ${
                        index === 0 ? 'font-semibold text-[#0A1128] bg-emerald-50/40' : 'text-[#475569]'
                      }`}
                    >
                      {row.situacao}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Official Channels */}
      <section className="py-12 bg-[#F8FAFC]">
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
              Canais Oficiais de Atendimento e Governança
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Contate diretamente nossa equipe comercial, engenharia ou encarregado de dados pelos canais verificados
              abaixo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] flex items-center justify-center text-[#0A1128]">
                <Mail className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-[#0A1128]">E-mail Corporativo Oficial</h3>
              <p className="text-xs sm:text-sm text-[#475569]">
                Para propostas B2B, solicitações de DPA/NDA e exercício de direitos da LGPD:
              </p>
              <a
                href={`mailto:${ENTITY_CONFIG.email}`}
                className="inline-block text-sm font-bold text-[#0A1128] hover:text-[#2A4365] underline underline-offset-4 break-all"
              >
                {ENTITY_CONFIG.email}
              </a>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] flex items-center justify-center text-[#0A1128]">
                <Phone className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-[#0A1128]">WhatsApp &amp; Telefone Comercial</h3>
              <p className="text-xs sm:text-sm text-[#475569]">
                Atendimento direto com consultoria técnica para empresas no Brasil:
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick(meta.path, 'institucional')}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0A1128] hover:text-[#2A4365] underline underline-offset-4"
              >
                <span>{displayPhone}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm space-y-3">
              <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] flex items-center justify-center text-[#0A1128]">
                <Building2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-bold text-[#0A1128]">Documentação Jurídica</h3>
              <p className="text-xs sm:text-sm text-[#475569]">
                Acesse nossas políticas públicas de proteção de dados e condições contratuais:
              </p>
              <div className="flex flex-wrap gap-3 text-xs font-bold">
                <a href="/privacidade" className="text-[#0A1128] underline underline-offset-4">
                  Política de Privacidade
                </a>
                <a href="/termos" className="text-[#0A1128] underline underline-offset-4">
                  Termos de Uso
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </InstitutionalLayout>
  );
};
