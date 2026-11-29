import { useState, type FC } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XCircle, CheckCircle2, Clock, Users, Zap, ShieldAlert, Sparkles, ArrowRight, ArrowRightLeft, ChevronDown } from 'lucide-react';

interface BeforeAfterComparisonProps {
  onCtaClick?: () => void;
}

export const BeforeAfterComparison: FC<BeforeAfterComparisonProps> = ({ onCtaClick }) => {
  const [viewMode, setViewMode] = useState<'split' | 'after' | 'before'>('split');
  const [showMobileCards, setShowMobileCards] = useState(false);

  const comparisonItems = [
    {
      title: 'Tempo de Resposta a Novos Clientes',
      icon: Clock,
      before: {
        tag: 'Demora e perda de oportunidade',
        text: 'O lead entra no WhatsApp às 18h e só recebe retorno no dia seguinte, perdendo o momento da decisão.',
        metric: 'Espera até o próximo dia útil',
      },
      after: {
        tag: 'Atendimento instantâneo e cordial',
        text: 'Agente Metrys AI qualifica o lead em segundos, responde dúvidas técnicas do catálogo e já agenda com o consultor certo.',
        metric: '< 2s de resposta imediata 24/7',
      },
    },
    {
      title: 'Acompanhamento do Funil Comercial',
      icon: Users,
      before: {
        tag: 'Planilhas desatualizadas e esquecimento',
        text: 'Vendedores esquecem o follow-up de propostas em aberto. A diretoria opera às cegas, sem previsão confiável de faturamento.',
        metric: 'Leads sem registro nem retorno programado',
      },
      after: {
        tag: 'Previsibilidade e follow-up automático',
        text: 'Metrys CRM dispara lembretes inteligentes, organiza o histórico de contato e mantém o funil continuamente atualizado.',
        metric: 'Follow-up automatizado em propostas ativas',
      },
    },
    {
      title: 'Rotinas Operacionais e ERP',
      icon: Zap,
      before: {
        tag: 'Digitação manual repetitiva',
        text: 'Colaboradores perdem tempo copiando dados entre WhatsApp, planilhas e o ERP para faturar pedidos e conciliar notas.',
        metric: 'Horas semanais em digitação repetitiva',
      },
      after: {
        tag: 'Integração contínua sem esforço manual',
        text: 'Metrys Automações orquestra vendas, faturamento, emissão fiscal e conciliação bancária sem digitação manual.',
        metric: 'Rotinas integradas sem digitação manual',
      },
    },
    {
      title: 'A Rotina e o Bem-Estar da sua Equipe',
      icon: ShieldAlert,
      before: {
        tag: 'Sobrecarga e estresse diário',
        text: 'Profissionais seniores e vendedores passam o dia apagando incêndios operacionais em vez de negociar e fechar vendas.',
        metric: 'Sensação constante de sobrecarga',
      },
      after: {
        tag: 'Foco no cliente e nas negociações',
        text: 'A IA assume o trabalho repetitivo para que seus colaboradores se dediquem a construir relacionamento e bater metas.',
        metric: 'Equipe valorizada e com alto rendimento',
      },
    },
  ];

  return (
    <section className="py-14 md:py-24 relative bg-white border-b border-[#E2E8F0]">
      <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F1F5F9] border border-[#CBD5E1] text-xs font-display font-bold text-[#1E2E4A] uppercase tracking-wider shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#2A4365]" />
            Impacto no Dia a Dia da Empresa
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0A1128] tracking-tight">
            Como a sua Empresa Opera Hoje vs.{' '}
            <span className="text-[#2A4365]">Com a Metrys</span>
          </h2>

          <p className="text-base text-[#52667D]">
            Não se trata apenas de algoritmos. Trata-se de dar fôlego para sua equipe comercial e operacional trabalhar com tranquilidade, velocidade e precisão.
          </p>

          {/* View Mode Toggle Controls (Desktop / when mobile cards expanded) */}
          <div className={`${showMobileCards ? 'inline-flex' : 'hidden md:inline-flex'} flex-wrap items-center justify-center p-1.5 rounded-2xl bg-[#F1F5F9] border border-[#CBD5E1] shadow-inner mt-6`}>
            <button
              onClick={() => setViewMode('split')}
              className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                viewMode === 'split'
                  ? 'bg-[#0A1128] text-white shadow-sm'
                  : 'text-[#475569] hover:text-[#0A1128]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <ArrowRightLeft className="w-3.5 h-3.5" />
                Lado a Lado
              </span>
            </button>
            <button
              onClick={() => setViewMode('after')}
              className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                viewMode === 'after'
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : 'text-[#475569] hover:text-[#0A1128]'
              }`}
            >
              Com a METRYS
            </button>
            <button
              onClick={() => setViewMode('before')}
              className={`min-h-[44px] px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                viewMode === 'before'
                  ? 'bg-rose-700 text-white shadow-sm'
                  : 'text-[#475569] hover:text-[#0A1128]'
              }`}
            >
              Sem a METRYS
            </button>
          </div>
        </div>

        {/* Mobile Toggle for Detailed Scenario Cards */}
        <div className="md:hidden mb-4">
          <button
            type="button"
            onClick={() => setShowMobileCards((prev) => !prev)}
            aria-expanded={showMobileCards}
            className="w-full min-h-[44px] inline-flex items-center justify-between px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] text-xs font-bold text-[#0A1128]"
          >
            <span>{showMobileCards ? 'Recolher comparativo detalhado' : 'Ver comparativo detalhado por cenário (4 áreas)'}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${showMobileCards ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Dynamic Comparison Cards Grid */}
        <div className={`${showMobileCards ? 'grid' : 'hidden md:grid'} grid-cols-1 lg:grid-cols-2 gap-6 mt-6 md:mt-8`}>
          <AnimatePresence mode="wait">
            {comparisonItems.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={`${item.title}-${viewMode}`}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25, delay: index * 0.05 }}
                  className="p-6 sm:p-7 rounded-2xl border border-[#CBD5E1] bg-white shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between text-left"
                >
                  {/* Card Title & Icon */}
                  <div className="flex items-center gap-3 pb-4 border-b border-[#F1F5F9] mb-5">
                    <div className="w-10 h-10 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] flex items-center justify-center text-[#0A1128]">
                      <Icon className="w-5 h-5 stroke-[2]" />
                    </div>
                    <h3 className="text-base sm:text-lg font-black text-[#0A1128] tracking-tight">
                      {item.title}
                    </h3>
                  </div>

                  {/* Body Comparison Area */}
                  {viewMode === 'split' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Left: O Cenário Manual */}
                      <div className="bg-rose-50/50 p-4 sm:p-4.5 rounded-xl border border-rose-200/80 flex flex-col justify-between space-y-3">
                        <div className="space-y-2">
                          <div className="flex items-center gap-1.5 text-rose-700 text-xs font-bold">
                            <XCircle className="w-4 h-4 flex-shrink-0" />
                            <span>Sem a METRYS</span>
                          </div>
                          <p className="text-xs text-[#64748B] leading-relaxed">
                            {item.before.text}
                          </p>
                        </div>
                        <div className="pt-2 border-t border-rose-200/60 text-[11px] font-bold text-rose-800">
                          Perda: {item.before.metric}
                        </div>
                      </div>

                      {/* Right: A Transformação Metrys */}
                      <div className="bg-emerald-50/50 p-4 sm:p-4.5 rounded-xl border border-emerald-200/80 flex flex-col justify-between space-y-3">
                        <div className="space-y-2">
                          <div className="flex items-center gap-1.5 text-emerald-800 text-xs font-bold">
                            <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-600" />
                            <span>Com a METRYS</span>
                          </div>
                          <p className="text-xs text-[#334155] leading-relaxed">
                            {item.after.text}
                          </p>
                        </div>
                        <div className="pt-2 border-t border-emerald-200/60 text-[11px] font-bold text-emerald-800">
                          Ganho: {item.after.metric}
                        </div>
                      </div>
                    </div>
                  ) : viewMode === 'after' ? (
                    <div className="bg-emerald-50/40 p-5 rounded-xl border border-emerald-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="inline-block text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-md">
                          {item.after.tag}
                        </span>
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      </div>
                      <p className="text-sm text-[#334155] leading-relaxed">
                        {item.after.text}
                      </p>
                      <div className="pt-3 border-t border-emerald-200 text-xs font-bold text-emerald-900 flex items-center justify-between">
                        <span>Resultado Alcançado:</span>
                        <span>{item.after.metric}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-rose-50/40 p-5 rounded-xl border border-rose-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="inline-block text-xs font-bold text-rose-800 bg-rose-100 px-3 py-1 rounded-md">
                          {item.before.tag}
                        </span>
                        <XCircle className="w-5 h-5 text-rose-500" />
                      </div>
                      <p className="text-sm text-[#64748B] leading-relaxed">
                        {item.before.text}
                      </p>
                      <div className="pt-3 border-t border-rose-200 text-xs font-bold text-rose-900 flex items-center justify-between">
                        <span>Gargalo Observado:</span>
                        <span>{item.before.metric}</span>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Semantic HTML Comparison Table (Stacked cards on mobile, table on md+) */}
        <div className="mt-8 md:mt-10 md:overflow-x-auto md:rounded-2xl md:border md:border-[#CBD5E1] md:shadow-sm">
          <table className="block md:table w-full text-left border-collapse md:bg-white">
            <caption className="sr-only">
              Comparativo operacional entre operação manual sem a METRYS e operação integrada com a METRYS
            </caption>
            <thead className="hidden md:table-header-group bg-[#0A1128] text-white">
              <tr>
                <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider">
                  Dimensão Operacional
                </th>
                <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#CBD7E5]">
                  Sem a METRYS
                </th>
                <th scope="col" className="px-5 py-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-300">
                  Com a METRYS
                </th>
              </tr>
            </thead>
            <tbody className="block md:table-row-group space-y-4 md:space-y-0 md:divide-y md:divide-[#E2E8F0]">
              {comparisonItems.map((item) => (
                <tr key={item.title} className="block md:table-row rounded-2xl md:rounded-none border border-[#CBD5E1] md:border-0 bg-white overflow-hidden shadow-sm md:shadow-none hover:bg-[#F8FAFC] transition-colors">
                  <th scope="row" className="block md:table-cell px-4 py-3 md:px-5 md:py-4 text-sm font-black md:font-bold text-white md:text-[#0A1128] bg-[#0A1128] md:bg-transparent align-top">
                    {item.title}
                  </th>
                  <td className="block md:table-cell px-4 py-3 md:px-5 md:py-4 text-sm text-[#475569] border-t border-[#E2E8F0] md:border-t-0 align-top">
                    <span className="block md:hidden text-[11px] font-bold uppercase tracking-wider text-[#475569] mb-1">
                      Sem a METRYS
                    </span>
                    <span className="block font-semibold text-rose-800 mb-1">{item.before.metric}</span>
                    <span>{item.before.text}</span>
                  </td>
                  <td className="block md:table-cell px-4 py-3 md:px-5 md:py-4 text-sm text-[#0A1128] border-t border-[#E2E8F0] md:border-t-0 align-top bg-emerald-50/40">
                    <span className="block md:hidden text-[11px] font-bold uppercase tracking-wider text-emerald-800 mb-1">
                      Com a METRYS
                    </span>
                    <span className="block font-bold text-emerald-900 mb-1">{item.after.metric}</span>
                    <span className="text-[#334155]">{item.after.text}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Human Touch Callout */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] shadow-card flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
          <div className="space-y-1.5 max-w-2xl">
            <h3 className="text-lg font-black text-[#0A1128]">
              Pronto para migrar sua empresa para uma operação inteligente?
            </h3>
            <p className="text-xs sm:text-sm text-[#52667D]">
              Nossa equipe faz todo o trabalho pesado de parametrização técnica, integração com seus ERPs e treinamento direto dos seus colaboradores.
            </p>
          </div>
          <button
            onClick={onCtaClick}
            className="flex-shrink-0 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider text-white bg-[#0A1128] hover:bg-[#1E2E4A] transition-all shadow-md active:scale-95"
          >
            <span>Ver na Prática</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
