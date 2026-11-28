import type { FC } from 'react';

const partners = [
  'TOTVS', 'RD Station', 'Pipedrive', 'Make', 'Zapier',
  'WhatsApp Business', 'Google Workspace', 'AWS', 'Microsoft 365',
  'n8n', 'HubSpot', 'Bling', 'Omie', 'SAP',
];

export const PartnerLogos: FC = () => {
  return (
    <section className="py-7 bg-white border-b border-[#E2E8F0] overflow-hidden">
      <div className="max-w-[1520px] 2xl:max-w-[1680px] mx-auto px-4 sm:px-8 lg:px-12 mb-4">
        <p className="text-[11px] font-bold text-[#475569] uppercase tracking-widest text-center">
          Tecnologias e plataformas integradas pela METRYS
        </p>
      </div>

      {/* Infinite scroll marquee */}
      <div className="relative flex overflow-hidden">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-r from-white to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 bg-gradient-to-l from-white to-transparent pointer-events-none" />

        <div
          className="flex items-center w-max animate-marquee whitespace-nowrap"
          style={{ animation: 'marquee 28s linear infinite' }}
        >
          {/* Primary accessible list */}
          <div className="flex gap-10 items-center flex-shrink-0 pr-10">
            {partners.map((name) => (
              <span
                key={name}
                className="text-xs sm:text-sm font-bold text-[#1E2E4A] tracking-tight opacity-80 hover:opacity-100 transition-opacity flex-shrink-0 px-2"
              >
                {name}
              </span>
            ))}
          </div>

          {/* Duplicate decorative list hidden from screen readers and crawlers */}
          <div aria-hidden="true" className="flex gap-10 items-center flex-shrink-0 pr-10">
            {partners.map((name) => (
              <span
                key={`dup-${name}`}
                className="text-xs sm:text-sm font-bold text-[#1E2E4A] tracking-tight opacity-80 hover:opacity-100 transition-opacity flex-shrink-0 px-2"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
};
