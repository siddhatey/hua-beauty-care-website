import React from 'react';

const STANDARDS = [
  {
    index: '01',
    title: 'Precision Glass Dropper',
    body: 'Each 30 ml bottle uses a calibrated glass pipette for clean, controlled dosing with zero waste.',
  },
  {
    index: '02',
    title: 'Paraben-Free & Unscented',
    body: 'Formulated without added fragrance or parabens for daily compatibility across all skin types.',
  },
  {
    index: '03',
    title: 'Single-Priority Actives',
    body: 'Focused formulations built around targeted actives for pigmentation, dark spots, and pore balance.',
  },
  {
    index: '04',
    title: 'Manufactured in India',
    body: 'Produced at Pragueinternational (Delhi Mayapuri) and packed by Hua Beauty Care with ASIN traceability.',
  },
];

export const BrandStandards: React.FC = () => {
  return (
    <section id="standards" className="py-16 md:py-24 bg-white">
      <div className="max-w-[1040px] mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-medium text-[#6E6E73] mb-2">Formulation Standards</p>
          <h2
            className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#1D1D1F] mb-3"
            style={{ textWrap: 'balance' }}
          >
            Designed for clarity. Built for everyday use.
          </h2>
          <p className="text-base leading-relaxed text-[#6E6E73]">
            Every bottle pairs one clear dermatological focus with lightweight, fast-absorbing
            liquid texture.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STANDARDS.map((item) => (
            <div key={item.index} className="bg-[#F5F5F7] rounded-[18px] p-6">
              <span className="font-mono text-xs tabular-nums text-[#6E6E73]">{item.index}</span>
              <h3 className="text-base font-semibold text-[#1D1D1F] mt-2 mb-2 tracking-[-0.01em]">
                {item.title}
              </h3>
              <p className="text-xs leading-relaxed text-[#6E6E73]">{item.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
