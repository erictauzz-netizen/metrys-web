import type { FC } from 'react';
import { MetrysLogo } from './MetrysLogo';
import { ArrowUp, ShieldCheck } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  currentPath?: string;
}

export const Footer: FC<FooterProps> = ({ currentPath }) => {
  const normalizedPath = currentPath ? (currentPath.replace(/\/+$/, '') || '/') : '';
  const isHome = normalizedPath === '/';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#0A1128] text-white pt-10 pb-6 text-left border-t border-[#1E2E4A]">
      <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12">
        
        {/* Main Grid: Compact, proportional layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-[#1E2E4A]/80 items-start">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-white rounded-lg inline-block">
                <MetrysLogo size="sm" />
              </div>
            </div>
            <p className="text-xs text-[#9FB2C8] max-w-sm leading-relaxed">
              Inteligência artificial, gestão comercial, automações e software sob medida para empresas de alta performance.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-display text-[#CBD7E5]">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
              <span>Infraestrutura Segura & LGPD sob Sigilo Corporativo</span>
            </div>
          </div>

          {/* Solutions Links (3 cols) */}
          <div className="lg:col-span-3 space-y-2.5">
            <p className="text-[11px] font-display font-bold text-white uppercase tracking-wider">
              Ecossistema
            </p>
            <ul className="space-y-1.5 text-xs text-[#CBD7E5]">
              <li>
                <a href="/solucoes/crm-b2b" className="hover:text-white transition-colors">
                  <strong className="text-white">METRYS CRM</strong> — Vendas B2B
                </a>
              </li>
              <li>
                <a href="/solucoes/agentes-ia-whatsapp-voz" className="hover:text-white transition-colors">
                  <strong className="text-white">METRYS AI</strong> — Agentes IA & Voz
                </a>
              </li>
              <li>
                <a href="/solucoes/automacoes-integracoes-erp" className="hover:text-white transition-colors">
                  <strong className="text-white">METRYS AUTOMAÇÕES</strong> — Integração ERP
                </a>
              </li>
              <li>
                <a href="/solucoes/software-sob-medida" className="hover:text-white transition-colors">
                  <strong className="text-white">METRYS SOB MEDIDA</strong> — Sistemas Web
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation Links (2 cols) */}
          <div className="lg:col-span-2 space-y-2.5">
            <p className="text-[11px] font-display font-bold text-white uppercase tracking-wider">
              Navegação
            </p>
            <ul className="space-y-1.5 text-xs text-[#CBD7E5]">
              <li>
                <a href={isHome ? '#solucoes' : '/#solucoes'} className="hover:text-white transition-colors">
                  Soluções
                </a>
              </li>
              <li>
                <a href={isHome ? '#metodologia' : '/#metodologia'} className="hover:text-white transition-colors">
                  Metodologia
                </a>
              </li>
              <li>
                <a href="/casos" className="hover:text-white transition-colors">
                  Arquiteturas & Casos
                </a>
              </li>
              <li>
                <a href="/seguranca-lgpd" className="hover:text-white transition-colors">
                  Segurança & LGPD
                </a>
              </li>
              <li>
                <a href="/blog" className="hover:text-white transition-colors">
                  Blog Técnico
                </a>
              </li>
              <li>
                <a href="/sobre" className="hover:text-white transition-colors">
                  Sobre a METRYS
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Legal (3 cols) */}
          <div className="lg:col-span-3 space-y-2.5">
            <p className="text-[11px] font-display font-bold text-white uppercase tracking-wider">
              Atendimento & Jurídico
            </p>
            <ul className="space-y-1.5 text-xs text-[#CBD7E5]">
              <li>
                <a
                  href={isHome ? '#formulario' : '/#formulario'}
                  className="inline-flex items-center gap-1.5 text-white font-semibold hover:text-[#CBD7E5] transition-colors"
                >
                  <span>Formulário Comercial</span>
                  <span>→</span>
                </a>
              </li>
              <li>
                <a href="mailto:eric.barbosa@metrys.com.br" className="hover:text-white transition-colors">
                  eric.barbosa@metrys.com.br
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/5571991702563"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  +55 (71) 99170-2563
                </a>
              </li>
              <li>
                <a href="/privacidade" className="hover:text-white transition-colors">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="/termos" className="hover:text-white transition-colors">
                  Termos de Uso
                </a>
              </li>
              <li className="pt-1">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#1E2E4A] text-emerald-400 border border-emerald-500/30 text-[10px] font-display font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Sistemas Operacionais
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar: Compact */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#9FB2C8]">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>© {CURRENT_YEAR} METRYS TECNOLOGIA. Todos os direitos reservados.</span>
            <span className="hidden sm:inline text-[#1E2E4A]">•</span>
            <span className="font-semibold text-white tracking-wider">TECNOLOGIA QUE MOVE NEGÓCIOS</span>
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-[11px] font-bold text-[#CBD7E5] hover:text-white bg-[#111D38] border border-[#1E2E4A] px-3 py-1.5 rounded-lg transition-colors"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3 h-3" />
          </button>
        </div>

      </div>
    </footer>
  );
};
