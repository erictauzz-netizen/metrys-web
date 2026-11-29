import { useEffect, useState, type FC } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { trackWhatsAppClick } from '../lib/attribution';

interface MobileStickyBarProps {
  onOpenContact: () => void;
  currentPath?: string;
  hidden?: boolean;
}

const WHATSAPP_HREF =
  'https://wa.me/5571991702563?text=' +
  encodeURIComponent('Olá, equipe METRYS! Gostaria de solicitar um orçamento ou diagnóstico técnico.');

export const MobileStickyBar: FC<MobileStickyBarProps> = ({
  onOpenContact,
  currentPath = '/',
  hidden = false,
}) => {
  const [formInView, setFormInView] = useState(false);

  useEffect(() => {
    if (typeof document === 'undefined' || typeof IntersectionObserver === 'undefined') return;
    const formEl = document.getElementById('formulario');
    if (!formEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setFormInView(Boolean(entry?.isIntersecting));
      },
      { threshold: 0.12 }
    );

    observer.observe(formEl);
    return () => {
      observer.disconnect();
      setFormInView(false);
    };
  }, [currentPath]);

  const isHidden = hidden || formInView;

  return (
    <div
      aria-hidden={isHidden}
      className={`fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 backdrop-blur-md border-t border-[#CBD5E1] shadow-[0_-8px_24px_-6px_rgba(10,17,40,0.14)] px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] transition-all duration-200 motion-reduce:transition-none ${
        isHidden ? 'translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="max-w-lg mx-auto grid grid-cols-2 gap-2.5">
        <a
          href={WHATSAPP_HREF}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={isHidden ? -1 : undefined}
          onClick={() => trackWhatsAppClick('mobile_sticky_bar', currentPath || '/')}
          className="min-h-[44px] inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-[#047857] hover:bg-[#065F46] active:scale-[0.98] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
        >
          <MessageCircle className="w-4 h-4 flex-shrink-0" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          tabIndex={isHidden ? -1 : undefined}
          onClick={onOpenContact}
          className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#0A1128] hover:bg-[#1E2E4A] active:scale-[0.98] text-white text-xs sm:text-sm font-bold shadow-sm transition-colors"
        >
          <span>Orçamento</span>
          <ArrowRight className="w-4 h-4 flex-shrink-0" />
        </button>
      </div>
    </div>
  );
};
