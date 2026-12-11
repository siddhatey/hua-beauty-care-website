import React from 'react';

const STANDARDS = [
  {
    index: '01.',
    title: 'Precision Glass Dropper',
    body: 'Every 30 ml (1.01 fl. oz.) bottle ships with a calibrated glass pipette for clean, controlled dosing—zero waste and hygienic daily application.',
  },
  {
    index: '02.',
    title: 'Paraben-Free & Unscented',
    body: 'Formulated without added fragrance or parabens so active ingredients absorb cleanly across normal, oily, dry, combination, and sensitive skin.',
  },
  {
    index: '03.',
    title: 'Everyday Clinical Access',
    body: 'Thoughtfully engineered single-priority actives made accessible for consistent morning and evening routines without unnecessary markups.',
  },
  {
    index: '04.',
    title: 'Crafted in India',
    body: 'Manufactured at Pragueinternational (Delhi Mayapuri) and packed by Hua Beauty Care with verified ASIN traceability on Amazon India.',
  },
];

export const BrandStandards: React.FC = () => {
  return (
    <section id="standards" className="py-16 md:py-24 border-b border-zinc-900/8">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-zinc-500 mb-2">Formulation Standards</p>
            <h2
              className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900 mb-4"
              style={{ textWrap: 'balance' }}
            >
              Clinical clarity without the markup.
            </h2>
            <p className="text-sm leading-relaxed text-zinc-600">
              Each Hua Beauty Care serum focuses on one clear dermatological priority—whether
              brightening stubborn pigmentation or refining enlarged pores—without fillers or
              synthetic scent.
            </p>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {STANDARDS.map((item) => (
              <div
                key={item.index}
                className="bg-white border border-zinc-900/8 rounded-xl p-6"
              >
                <span className="font-mono text-xs tabular-nums text-zinc-500">
                  {item.index}
                </span>
                <h3 className="text-base font-semibold text-zinc-900 mt-2 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-zinc-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
