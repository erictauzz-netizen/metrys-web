import type { FC } from 'react';
import {
  Scale,
  Code2,
  PhoneCall,
  ShieldCheck,
  FileCheck2,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { InstitutionalLayout } from './InstitutionalLayout';
import { INSTITUTIONAL_ROUTES } from '../../config/institutionalRoutes';
import { ENTITY_CONFIG } from '../../config/entity';
import type { RouteMeta } from '../../config/routes';

export interface TermosPageProps {
  meta?: RouteMeta;
  onOpenContact?: () => void;
}

const CONTRACT_MODELS = [
  {
    aspecto: 'Propriedade Intelectual',
    saas: 'Licença corporativa não exclusiva de uso dos módulos METRYS CRM, METRYS AI e METRYS Automações durante a vigência contratual.',
    sobMedida: 'Propriedade intelectual e código-fonte 100% da contratante após a entrega e quitação conforme contrato específico.',
  },
  {
    aspecto: 'Código-Fonte e Repositório',
    saas: 'Plataforma mantida e atualizada em nuvem pela equipe de engenharia da METRYS Tecnologia.',
    sobMedida: 'Entrega em repositório documentado da empresa contratante, sem dependência de licença proprietária (zero lock-in).',
  },
  {
    aspecto: 'SLA de Implantação',
    saas: 'Implantação assistida entre 5 e 15 dias úteis para módulos padrão e fluxos integrados.',
    sobMedida: 'Desenvolvimento em sprints ágeis com MVP estruturado a partir de 30 a 45 dias úteis conforme escopo.',
  },
  {
    aspecto: 'Proteção de Dados & Sigilo',
    saas: 'NDA e DPA com isolamento multi-tenant Zero-Data-Leak, criptografia AES-256 e TLS 1.3.',
    sobMedida: 'NDA desde o discovery, controle RBAC nativo, validação server-side e infraestrutura dedicada ou VPC do cliente.',
  },
];

export const TermosPage: FC<TermosPageProps> = ({
  meta = INSTITUTIONAL_ROUTES['/termos'],
  onOpenContact,
}) => {
  return (
    <InstitutionalLayout
      meta={meta}
      badgeIcon={<Scale className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />}
      answerFirstTitle="Condições Gerais de Uso e Contratação B2B"
      secondaryCtaLabel="Ler Política de Privacidade"
      secondaryCtaHref="/privacidade"
      ctaTitle="Precisa alinhar minuta contratual, NDA ou escopo técnico?"
      ctaDescription="Nossa equipe apoia o time jurídico e técnico da sua empresa no detalhamento de SLA, propriedade intelectual e requisitos de conformidade."
      ctaButtonLabel="Solicitar Proposta e Minuta"
      onOpenContact={onOpenContact}
    >
      {/* Core Terms Clauses */}
      <section className="py-12 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          <article className="p-6 sm:p-8 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E2E4A]">
              <FileCheck2 className="w-4 h-4" aria-hidden="true" />
              <span>1. Objeto e Aceitação</span>
            </div>
            <h2 className="text-xl font-black text-[#0A1128]">
              Escopo destes Termos de Uso
            </h2>
            <p className="text-sm text-[#334155] leading-relaxed">
              Estes <strong className="text-[#0A1128]">Termos de Uso</strong> regulam a utilização do portal
              institucional da <strong className="text-[#0A1128]">{ENTITY_CONFIG.legalName}</strong> (
              <strong className="text-[#0A1128]">https://metrys.com.br</strong>) e estabelecem as diretrizes gerais
              aplicáveis à avaliação e contratação das soluções corporativas de CRM B2B, Agentes de IA para WhatsApp e
              Voz, Automações ERP e Software Sob Medida.
            </p>
            <p className="text-sm text-[#334155] leading-relaxed">
              Condições comerciais específicas, cronogramas de sprints, níveis de serviço (SLA) e valores são
              formalizados em proposta técnica e contrato bilateral celebrado entre a contratante e a METRYS Tecnologia.
            </p>
          </article>

          <article className="p-6 sm:p-8 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E2E4A]">
              <Code2 className="w-4 h-4" aria-hidden="true" />
              <span>2. Propriedade Intelectual e Licença</span>
            </div>
            <h2 className="text-xl font-black text-[#0A1128]">
              Software Sob Medida vs. Licenciamento SaaS
            </h2>
            <p className="text-sm text-[#334155] leading-relaxed">
              No modelo de <strong className="text-[#0A1128]">licença</strong> SaaS (METRYS CRM, METRYS AI e conectores
              padronizados), a contratante recebe direito de uso corporativo não exclusivo durante a vigência do
              contrato, permanecendo a plataforma e seus motores sob titularidade da METRYS.
            </p>
            <p className="text-sm text-[#334155] leading-relaxed">
              Nos projetos de <strong className="text-[#0A1128]">Software Sob Medida</strong>, toda a{' '}
              <strong className="text-[#0A1128]">propriedade</strong> intelectual dos módulos desenvolvidos sob encomenda
              e o código-fonte são cedidos de forma <strong className="text-[#0A1128]">100% da contratante</strong>{' '}
              mediante quitação contratual, preservando bibliotecas abertas de mercado sob suas respectivas licenças.
            </p>
          </article>

          <article className="p-6 sm:p-8 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E2E4A]">
              <PhoneCall className="w-4 h-4" aria-hidden="true" />
              <span>3. Uso Aceitável e Telefonia / Voz</span>
            </div>
            <h2 className="text-xl font-black text-[#0A1128]">
              Conformidade em WhatsApp, Troncos SIP e Campanhas
            </h2>
            <p className="text-sm text-[#334155] leading-relaxed">
              Em soluções de atendimento por voz, a METRYS Tecnologia fornece exclusivamente a camada de software e
              inteligência artificial conversacional integrada a operadoras e troncos SIP parceiros homologados pela
              Anatel no Brasil — não atuando como prestadora de serviço de telecomunicações (STFC/SMP).
            </p>
            <p className="text-sm text-[#334155] leading-relaxed">
              A empresa contratante é integralmente responsável pela licitude da sua base de contatos, obtenção de opt-in
              quando aplicável, respeito às políticas da WhatsApp Business API e higienização prévia contra listas de
              bloqueio como o <strong className="text-[#0A1128]">Não Me Perturbe</strong> e Procons estaduais em
              campanhas ativas.
            </p>
          </article>

          <article className="p-6 sm:p-8 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E2E4A]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>4. Responsabilidade, Sigilo e Foro</span>
            </div>
            <h2 className="text-xl font-black text-[#0A1128]">
              Limitação de Responsabilidade e Jurisdição Brasileira
            </h2>
            <p className="text-sm text-[#334155] leading-relaxed">
              A METRYS Tecnologia responde pelos serviços de engenharia contratados nos limites estabelecidos em
              contrato, adotando arquitetura Zero-Data-Leak, NDA e DPA. A <strong className="text-[#0A1128]">responsabilidade</strong>{' '}
              não abrange indisponibilidades decorrentes de provedores terceiros externos (operadoras de telefonia,
              gateways de mensageria ou ERPs geridos pela contratante) ou uso em desacordo com a legislação vigente.
            </p>
            <p className="text-sm text-[#334155] leading-relaxed">
              Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil, ficando eleito o{' '}
              <strong className="text-[#0A1128]">foro</strong> competente no Brasil definido no respectivo contrato
              corporativo, ou o foro legal aplicável nos termos da legislação brasileira.
            </p>
          </article>
        </div>
      </section>

      {/* Semantic Comparison Table */}
      <section className="py-12 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
              Resumo de Direitos e Responsabilidades por Modalidade
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Comparativo objetivo entre contratação de módulos SaaS e projetos de Software Sob Medida.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#CBD5E1] shadow-sm">
            <table className="w-full text-left border-collapse bg-white">
              <caption className="sr-only">
                Resumo de direitos, propriedade intelectual e SLA entre módulos SaaS e Software Sob Medida na METRYS Tecnologia
              </caption>
              <thead className="bg-[#0A1128] text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider">
                    Critério Contratual
                  </th>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#CBD7E5]">
                    Módulos SaaS (CRM, IA &amp; Automações)
                  </th>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-300">
                    Software Sob Medida METRYS
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {CONTRACT_MODELS.map((row) => (
                  <tr key={row.aspecto} className="hover:bg-[#F8FAFC] transition-colors">
                    <th scope="row" className="px-5 py-4 text-xs sm:text-sm font-bold text-[#0A1128] align-top">
                      {row.aspecto}
                    </th>
                    <td className="px-5 py-4 text-xs sm:text-sm text-[#334155] align-top">{row.saas}</td>
                    <td className="px-5 py-4 text-xs sm:text-sm font-semibold text-[#0A1128] align-top bg-emerald-50/40">
                      {row.sobMedida}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Contact & Cross Links */}
      <section className="py-10 bg-white">
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E2E4A]">
              <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              <span>Canal Oficial para Questões Contratuais</span>
            </div>
            <p className="text-sm text-[#334155]">
              Dúvidas sobre estes Termos de Uso ou solicitações de minuta de contrato devem ser encaminhadas para{' '}
              <a
                href={`mailto:${ENTITY_CONFIG.email}`}
                className="font-bold text-[#0A1128] underline underline-offset-4"
              >
                {ENTITY_CONFIG.email}
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
            <a
              href="/sobre"
              className="inline-flex items-center gap-1.5 text-[#0A1128] hover:text-[#2A4365] underline underline-offset-4"
            >
              <span>Sobre a METRYS Tecnologia</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="/seguranca-lgpd"
              className="inline-flex items-center gap-1.5 text-[#0A1128] hover:text-[#2A4365] underline underline-offset-4"
            >
              <span>Segurança &amp; LGPD</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </InstitutionalLayout>
  );
};
