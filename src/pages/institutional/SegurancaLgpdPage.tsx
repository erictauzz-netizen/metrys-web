import type { FC } from 'react';
import {
  ShieldCheck,
  Lock,
  Server,
  FileCheck2,
  PhoneCall,
  Database,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { InstitutionalLayout } from './InstitutionalLayout';
import { INSTITUTIONAL_ROUTES } from '../../config/institutionalRoutes';
import type { RouteMeta } from '../../config/routes';

export interface SegurancaLgpdPageProps {
  meta?: RouteMeta;
  onOpenContact?: () => void;
}

const SECURITY_PILLARS = [
  {
    icon: Lock,
    title: 'Isolamento Zero-Data-Leak por Tenant',
    desc: 'Cada empresa opera em contexto lógico isolado (multi-tenant com RBAC e índices RAG dedicados). Documentos comerciais, bases de conhecimento e histórico de conversas nunca se misturam entre contratantes.',
    tag: 'Zero compartilhamento entre tenants',
  },
  {
    icon: Server,
    title: 'Zero Treinamento de Modelos Públicos',
    desc: 'Os dados trafegados nos Agentes de IA, no CRM B2B e nas automações ERP da METRYS Tecnologia não são utilizados para treinar modelos fundacionais públicos ou de terceiros.',
    tag: 'Propriedade preservada da empresa',
  },
  {
    icon: Database,
    title: 'Criptografia AES-256 e TLS 1.3 / SRTP',
    desc: 'Dados persistidos em repouso utilizam cifragem AES-256. Toda comunicação via API, painel web e mensageria opera sob TLS 1.3, e os fluxos de mídia/voz utilizam canais criptografados (SRTP/WebRTC).',
    tag: 'Proteção ponta a ponta em repouso e trânsito',
  },
  {
    icon: FileCheck2,
    title: 'Redação de PII/PHI e Trilha Auditável',
    desc: 'Mascaramento automático de dados pessoais sensíveis em logs operacionais, registro granular de eventos em audit_logs e política de retenção/TTL configurável para expurgo programado.',
    tag: 'Rastreabilidade operacional contínua',
  },
];

const CONTROL_MATRIX = [
  {
    controle: 'Arquitetura Multi-Tenant & RAG',
    implementacao: 'Particionamento lógico estrito por tenant, chaves de acesso segregadas e contexto isolado por empresa.',
    referencia: 'Zero-Data-Leak / LGPD Art. 46',
  },
  {
    controle: 'Criptografia em Repouso e Trânsito',
    implementacao: 'AES-256 em armazenamento e banco de dados; TLS 1.3 para APIs/webhooks e SRTP/WebRTC em sessões de voz.',
    referencia: 'Boas práticas criptográficas',
  },
  {
    controle: 'Controle de Acesso (RBAC)',
    implementacao: 'Perfis mínimos por função (operador, gestor, auditoria), tokens assinados e revogação imediata de sessão.',
    referencia: 'Princípio do menor privilégio',
  },
  {
    controle: 'Dados Sensíveis & Saúde',
    implementacao: 'Minimização de campos clínicos, proibição de Legítimo Interesse para dados sensíveis e uso exclusivo sob tutela da saúde ou consentimento específico.',
    referencia: 'LGPD Lei nº 13.709/2018, Art. 5º, II e Art. 11',
  },
  {
    controle: 'Voz, Áudio e Telefonia',
    implementacao: 'Voiceprint (biometria vocal) desabilitado por padrão; aviso prévio transparente de IA e gravação; TTL configurável para expurgo de áudios.',
    referencia: 'LGPD Art. 6º, VI, Art. 9º e Art. 11',
  },
  {
    controle: 'Governança Contratual',
    implementacao: 'Assinatura de NDA desde o diagnóstico técnico e celebração de DPA definindo Contratante como Controladora e METRYS como Operadora.',
    referencia: 'LGPD Art. 39 e Art. 42',
  },
];

export const SegurancaLgpdPage: FC<SegurancaLgpdPageProps> = ({
  meta = INSTITUTIONAL_ROUTES['/seguranca-lgpd'],
  onOpenContact,
}) => {
  return (
    <InstitutionalLayout
      meta={meta}
      badgeIcon={<ShieldCheck className="w-4 h-4 text-[#1E2E4A]" aria-hidden="true" />}
      answerFirstTitle="Dossiê Técnico Zero-Data-Leak & LGPD"
      secondaryCtaLabel="Ler Política de Privacidade"
      secondaryCtaHref="/privacidade"
      ctaTitle="Precisa validar nossa arquitetura com seu time de Segurança ou Jurídico?"
      ctaDescription="Disponibilizamos revisão técnica de arquitetura, minuta de NDA e anexo de DPA para homologação com a área de TI, Compliance e DPO da sua empresa."
      ctaButtonLabel="Solicitar Revisão de Segurança e DPA"
      onOpenContact={onOpenContact}
    >
      {/* Pillars Grid */}
      <section className="py-12 bg-white border-y border-[#E2E8F0]">
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
              Pilares Técnicos da Arquitetura Zero-Data-Leak
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Controles nativos incorporados desde o desenho de infraestrutura do CRM B2B, Agentes de IA, Automações ERP e Software Sob Medida.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SECURITY_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#CBD5E1] flex items-center justify-center text-[#0A1128]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-bold text-[#0A1128]">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{item.desc}</p>
                  </div>
                  <div className="pt-2 flex items-center gap-1.5 text-[11px] font-bold text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" aria-hidden="true" />
                    <span>{item.tag}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* LGPD Art. 5 II & Art. 11 for Health & Voice */}
      <section className="py-12 bg-[#F8FAFC] border-b border-[#E2E8F0]">
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#F1F5F9] border border-[#CBD5E1] flex items-center justify-center text-[#0A1128]">
                <PhoneCall className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-[#0A1128] tracking-tight">
                  LGPD (Lei nº 13.709/2018): Dados Sensíveis, Saúde e Voz
                </h2>
                <p className="text-xs text-[#475569]">
                  Governança específica para Art. 5º, inciso II e Art. 11 em atendimento automatizado
                </p>
              </div>
            </div>

            <div className="space-y-4 text-sm text-[#334155] leading-relaxed">
              <p>
                A <strong className="text-[#0A1128]">Lei nº 13.709/2018 (LGPD)</strong> classifica no{' '}
                <strong className="text-[#0A1128]">Art. 5º, inciso II</strong> como dados pessoais sensíveis aqueles
                referentes à saúde ou à vida sexual, dado genético ou biométrico vinculado a uma pessoa natural. O{' '}
                <strong className="text-[#0A1128]">Art. 11</strong> restringe o tratamento dessas informações a hipóteses
                taxativas — vedando o uso de Legítimo Interesse.
              </p>

              <ul className="space-y-3">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0A1128]">Biometria Vocal (Voiceprint) Desabilitada por Padrão:</strong> os
                    Agentes de IA de voz operam sobre transcrição semântica e intenção conversacional, sem extrair ou
                    armazenar vetores biométricos de reconhecimento vocal.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0A1128]">Operações de Saúde sob Art. 11, II, &ldquo;f&rdquo;:</strong> em
                    clínicas, laboratórios e hospitais, o fluxo limita-se à triagem administrativa, confirmação de
                    agendas e tutela da saúde, com redação de dados sensíveis nos logs técnicos.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0A1128]">Transparência Ativa (Art. 6º, VI e Art. 9º):</strong> todo contato
                    por voz ou mensageria exibe aviso inicial claro informando o atendimento assistido por inteligência
                    artificial e eventual registro da interação.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="text-[#0A1128]">Retenção e Expurgo Programado (TTL):</strong> os arquivos de
                    áudio PTT e gravações SIP seguem janela de retenção configurável em dias corridos pelo Controlador,
                    com expurgo automatizado após o término da finalidade.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-sm space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-black text-[#0A1128] tracking-tight">
                Governança Contratual: NDA, DPA e Papéis LGPD
              </h2>
              <p className="text-sm text-[#334155] leading-relaxed">
                Cada implantação corporativa é formalizada com instrumentos jurídicos claros para segurança da
                contratante:
              </p>

              <dl className="divide-y divide-[#F1F5F9]">
                <div className="py-3 space-y-1">
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#1E2E4A]">
                    NDA (Acordo de Confidencialidade)
                  </dt>
                  <dd className="text-sm text-[#475569]">
                    Celebrado desde o levantamento arquitetural e diagnóstico, protegendo regras comerciais, tabelas de
                    preço, credenciais de homologação e diagramas de ERP.
                  </dd>
                </div>
                <div className="py-3 space-y-1">
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#1E2E4A]">
                    DPA (Acordo de Processamento de Dados)
                  </dt>
                  <dd className="text-sm text-[#475569]">
                    Define a empresa contratante como <strong className="text-[#0A1128]">Controladora</strong> e a
                    METRYS Tecnologia como <strong className="text-[#0A1128]">Operadora</strong>, especificando
                    suboperadores, medidas técnicas e protocolo de comunicação imediata de incidentes no prazo legal
                    aplicável junto à ANPD.
                  </dd>
                </div>
                <div className="py-3 space-y-1">
                  <dt className="text-xs font-bold uppercase tracking-wider text-[#1E2E4A]">
                    Transparência sobre Certificações
                  </dt>
                  <dd className="text-sm text-[#475569]">
                    A METRYS publica exclusivamente controles técnicos efetivamente implementados e verificáveis em
                    arquitetura e contrato, sem declarações genéricas sem lastro documental.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] flex flex-wrap gap-3 text-xs font-bold">
              <a
                href="/solucoes/agentes-ia-whatsapp-voz"
                className="inline-flex items-center gap-1.5 text-[#0A1128] hover:text-[#2A4365] underline underline-offset-4"
              >
                <span>Arquitetura de Agentes IA &amp; Voz</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <a
                href="/termos"
                className="inline-flex items-center gap-1.5 text-[#0A1128] hover:text-[#2A4365] underline underline-offset-4"
              >
                <span>Termos de Uso</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Semantic Control Matrix Table */}
      <section className="py-12 bg-white">
        <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-[#0A1128] tracking-tight">
              Matriz de Controles Técnicos e Jurídicos
            </h2>
            <p className="text-sm sm:text-base text-[#475569]">
              Resumo objetivo das camadas de proteção aplicadas em todo o ecossistema METRYS Tecnologia.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-[#CBD5E1] shadow-sm">
            <table className="w-full text-left border-collapse bg-white">
              <caption className="sr-only">
                Matriz de controles técnicos de segurança da informação, Zero-Data-Leak e conformidade LGPD da METRYS Tecnologia
              </caption>
              <thead className="bg-[#0A1128] text-white">
                <tr>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider">
                    Domínio de Controle
                  </th>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#CBD7E5]">
                    Implementação na Engenharia METRYS
                  </th>
                  <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-300">
                    Enquadramento Legal / Padrão
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {CONTROL_MATRIX.map((row) => (
                  <tr key={row.controle} className="hover:bg-[#F8FAFC] transition-colors">
                    <th scope="row" className="px-5 py-4 text-xs sm:text-sm font-bold text-[#0A1128] align-top">
                      {row.controle}
                    </th>
                    <td className="px-5 py-4 text-xs sm:text-sm text-[#334155] align-top">
                      {row.implementacao}
                    </td>
                    <td className="px-5 py-4 text-xs sm:text-sm font-semibold text-[#0A1128] align-top bg-emerald-50/40">
                      {row.referencia}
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
