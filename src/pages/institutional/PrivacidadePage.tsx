import type { FC } from 'react';
import {
  FileText,
  Lock,
  Database,
  Cookie,
  UserCheck,
  Mail,
  Phone,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { InstitutionalLayout } from './InstitutionalLayout';
import { INSTITUTIONAL_ROUTES } from '../../config/institutionalRoutes';
import { ENTITY_CONFIG } from '../../config/entity';
import { trackWhatsAppClick } from '../../lib/attribution';
import type { RouteMeta } from '../../config/routes';

export interface PrivacidadePageProps {
  meta?: RouteMeta;
  onOpenContact?: () => void;
}

const DATA_CATEGORIES = [
  {
    categoria: 'Formulário Comercial (#formulario)',
    dados: 'Nome completo, telefone/WhatsApp corporativo, e-mail corporativo, empresa e mensagem de escopo.',
    finalidade: 'Atendimento consultivo, qualificação técnica de demanda e elaboração de proposta B2B.',
    baseLegal: 'Procedimentos preliminares relacionados a contrato (LGPD Art. 7º, V) ou consentimento (Art. 7º, I).',
    retencao: 'Retenção durante o relacionamento comercial ativo ou eliminação mediante solicitação do titular.',
  },
  {
    categoria: 'Atribuição Técnica First-Touch',
    dados: 'Parâmetros utm_source, utm_medium, utm_campaign, landing_page, initial_referrer e pillar_interest (armazenados em sessionStorage).',
    finalidade: 'Compreender o canal de origem do contato B2B e direcionar o atendimento ao especialista do pilar correto.',
    baseLegal: 'Legítimo interesse empresarial com minimização de dados (LGPD Art. 7º, IX).',
    retencao: 'Armazenamento local restrito à sessão do navegador e associação ao registro comercial do lead.',
  },
  {
    categoria: 'Cookies & Telemetria (Google Analytics 4 / GA4)',
    dados: 'Identificadores técnicos de sessão, páginas acessadas e eventos agregados (ex.: clique em WhatsApp).',
    finalidade: 'Medição agregada de desempenho, estabilidade e qualidade de navegação do portal https://metrys.com.br.',
    baseLegal: 'Consentimento e legítimo interesse com configuração de privacidade (LGPD Art. 7º, I e IX).',
    retencao: 'Ciclo padrão de retenção configurado na propriedade GA4, sem venda ou cessão comercial a terceiros.',
  },
  {
    categoria: 'Dados Operacionais em Contratos B2B',
    dados: 'Registros de CRM, mensagens e fluxos ERP processados nos sistemas contratados.',
    finalidade: 'Execução dos serviços contratados sob DPA, com a empresa contratante atuando como Controladora.',
    baseLegal: 'Execução de contrato e instruções documentadas da Controladora (LGPD Art. 39).',
    retencao: 'Janela de retenção e expurgo configurável em dias corridos conforme contrato e política da Controladora.',
  },
];

const TITULAR_RIGHTS = [
  'Confirmação da existência de tratamento dos seus dados pessoais;',
  'Acesso integral às informações cadastradas nos canais institucionais da METRYS Tecnologia;',
  'Correção de dados incompletos, inexatos ou desatualizados;',
  'Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados em desconformidade;',
  'Portabilidade dos dados a outro fornecedor de serviço ou produto, mediante requisição expressa;',
  'Eliminação dos dados pessoais tratados com base no consentimento e revogação desse consentimento a qualquer momento;',
  'Informação sobre entidades públicas e privadas com as quais houve eventual compartilhamento operacional.',
];

export const PrivacidadePage: FC<PrivacidadePageProps> = ({
  meta = INSTITUTIONAL_ROUTES['/privacidade'],
  onOpenContact,
}) => {
  const whatsappDigits = ENTITY_CONFIG.phone.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
    'Olá! Gostaria de tratar sobre privacidade e direitos LGPD com a METRYS Tecnologia.'
  )}`;
  const displayPhone = '+55 (71) 99170-2563';

  return (
    <InstitutionalLayout
      meta={meta}
      badgeIcon={<FileText className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />}
      answerFirstTitle="Conformidade com a Lei nº 13.709/2018 (LGPD)"
      secondaryCtaLabel="Ver Dossiê Segurança & LGPD"
      secondaryCtaHref="/seguranca-lgpd"
      ctaTitle="Precisa exercer direitos da LGPD ou formalizar um DPA corporativo?"
      ctaDescription="Nossa equipe responde solicitações de titulares e demandas de compliance empresarial diretamente pelos canais oficiais da METRYS Tecnologia."
      ctaButtonLabel="Falar com a Equipe de Governança"
      onOpenContact={onOpenContact}
    >
      {/* Controller vs Operator */}
      <section className="py-12 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E2E4A]">
              <Database className="w-4 h-4" aria-hidden="true" />
              <span>1. Identificação e Papéis na LGPD</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#0A1128] tracking-tight">
              Controladora no Site e Operadora nos Sistemas B2B
            </h2>
            <p className="text-sm text-[#334155] leading-relaxed">
              No portal <strong className="text-[#0A1128]">https://metrys.com.br</strong>, a{' '}
              <strong className="text-[#0A1128]">{ENTITY_CONFIG.legalName}</strong> atua como{' '}
              <strong className="text-[#0A1128]">Controladora</strong> dos dados enviados voluntariamente no formulário
              de contato comercial e da telemetria de navegação.
            </p>
            <p className="text-sm text-[#334155] leading-relaxed">
              Quando clientes corporativos utilizam o METRYS CRM, os Agentes de IA ou as Automações ERP, a empresa
              contratante assume o papel de <strong className="text-[#0A1128]">Controladora</strong> dos dados de seus
              próprios clientes, enquanto a METRYS Tecnologia atua estritamente como{' '}
              <strong className="text-[#0A1128]">Operadora</strong> sob Acordo de Processamento de Dados (DPA).
            </p>
          </div>

          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E2E4A]">
              <Cookie className="w-4 h-4" aria-hidden="true" />
              <span>2. Cookies, Telemetria e Segurança</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#0A1128] tracking-tight">
              Google Analytics 4 (GA4), Retenção e Segurança Técnica
            </h2>
            <p className="text-sm text-[#334155] leading-relaxed">
              Utilizamos cookies estritamente necessários ao funcionamento da sessão e o{' '}
              <strong className="text-[#0A1128]">Google Analytics 4 (GA4)</strong> para mensuração agregada de audiência
              e qualidade técnica das páginas. Você pode gerenciar ou bloquear cookies diretamente nas preferências do
              seu navegador.
            </p>
            <p className="text-sm text-[#334155] leading-relaxed">
              Em matéria de <strong className="text-[#0A1128]">segurança</strong> e{' '}
              <strong className="text-[#0A1128]">retenção</strong>, aplicamos arquitetura{' '}
              <strong className="text-[#0A1128]">Zero-Data-Leak</strong>, criptografia{' '}
              <strong className="text-[#0A1128]">AES-256</strong> em repouso, transporte via{' '}
              <strong className="text-[#0A1128]">TLS 1.3</strong>, controle de acessos RBAC e política de expurgo após
              o encerramento da finalidade ou mediante requisição do titular. Não comercializamos nem cedemos dados
              pessoais a corretores de listas ou terceiros para treinamento de modelos públicos.
            </p>
          </div>
        </div>
      </section>

      {/* Semantic Data Table */}
      <section className="py-12 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
              3. Dados Coletados, Bases Legais e Política de Retenção
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Detalhamento transparente de cada categoria de dado tratada pela METRYS Tecnologia nos termos da Lei nº
              13.709/2018.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#CBD5E1] shadow-sm">
            <table className="w-full text-left border-collapse bg-white">
              <caption className="sr-only">
                Tabela de categorias de dados pessoais, finalidades, bases legais LGPD e política de retenção da METRYS Tecnologia
              </caption>
              <thead className="bg-[#0A1128] text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider">
                    Categoria
                  </th>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#CBD7E5]">
                    Dados Tratados
                  </th>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#CBD7E5]">
                    Finalidade &amp; Base Legal
                  </th>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-300">
                    Retenção &amp; Expurgo
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {DATA_CATEGORIES.map((row) => (
                  <tr key={row.categoria} className="hover:bg-[#F8FAFC] transition-colors">
                    <th scope="row" className="px-5 py-4 text-xs sm:text-sm font-bold text-[#0A1128] align-top">
                      {row.categoria}
                    </th>
                    <td className="px-5 py-4 text-xs sm:text-sm text-[#334155] align-top">{row.dados}</td>
                    <td className="px-5 py-4 text-xs sm:text-sm text-[#334155] align-top">
                      <span className="block font-semibold text-[#0A1128] mb-1">{row.finalidade}</span>
                      <span>{row.baseLegal}</span>
                    </td>
                    <td className="px-5 py-4 text-xs sm:text-sm font-medium text-[#0A1128] align-top bg-emerald-50/40">
                      {row.retencao}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Art. 18 Rights & DPO Channel */}
      <section className="py-12 bg-white">
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E2E4A]">
              <UserCheck className="w-4 h-4" aria-hidden="true" />
              <span>4. Direitos do Titular (Art. 18 da LGPD)</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
              Como Exercer Seus Direitos Previstos na LGPD
            </h2>
            <p className="text-sm sm:text-base text-[#334155] leading-relaxed">
              Em cumprimento ao <strong className="text-[#0A1128]">Art. 18 da Lei nº 13.709/2018</strong>, o titular de
              dados pessoais pode solicitar a qualquer momento, de forma gratuita e facilitada:
            </p>

            <ul className="space-y-2.5">
              {TITULAR_RIGHTS.map((right) => (
                <li key={right} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{right}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-6 sm:p-8 space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1E2E4A]">
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>5. Canal de Atendimento &amp; Encarregado (DPO)</span>
            </div>
            <h3 className="text-xl font-black text-[#0A1128]">
              Solicitações de Privacidade e Proteção de Dados
            </h3>
            <p className="text-sm text-[#334155] leading-relaxed">
              Para exercer direitos do Art. 18, esclarecer dúvidas sobre esta Política de Privacidade ou solicitar
              eliminação de registros comerciais, entre em contato pelos canais oficiais:
            </p>

            <div className="space-y-3 pt-2">
              <div className="p-4 rounded-xl bg-white border border-[#E2E8F0] space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1E2E4A]">
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>E-mail Oficial de Privacidade &amp; Encarregado</span>
                </div>
                <a
                  href={`mailto:${ENTITY_CONFIG.email}`}
                  className="text-sm font-bold text-[#0A1128] underline underline-offset-4 break-all"
                >
                  {ENTITY_CONFIG.email}
                </a>
              </div>

              <div className="p-4 rounded-xl bg-white border border-[#E2E8F0] space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-[#1E2E4A]">
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp / Telefone Oficial</span>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(meta.path, 'privacidade')}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0A1128] underline underline-offset-4"
                >
                  <span>{displayPhone}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-4 text-xs font-bold">
              <a href="/seguranca-lgpd" className="text-[#0A1128] underline underline-offset-4">
                Dossiê Segurança &amp; LGPD
              </a>
              <a href="/termos" className="text-[#0A1128] underline underline-offset-4">
                Termos de Uso
              </a>
            </div>
          </div>
        </div>
      </section>
    </InstitutionalLayout>
  );
};
