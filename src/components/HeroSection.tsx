import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { SERUMS, SerumProduct } from '../data/serums';
import { AppRoute } from '../utils/router';

interface HeroSectionProps {
  onSelectSerum: (serum: SerumProduct) => void;
  onNavigate: (route: AppRoute) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectSerum, onNavigate }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const activeSerum = SERUMS[activeIndex];

  return (
    <section className="pt-16 pb-20 md:pt-24 md:pb-28 bg-white">
      <div className="max-w-[1040px] mx-auto px-6">
        {/* Centered Minimal Apple Hero Typography */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-medium text-[#6E6E73] mb-3">
            Hua Beauty Care · 30 ml Precision Serums
          </p>

          <h1
            className="text-[clamp(2.5rem,5vw,4.25rem)] leading-[1.05] font-semibold tracking-[-0.03em] text-[#1D1D1F] mb-4"
            style={{ textWrap: 'balance' }}
          >
            Targeted skincare. Purely formulated.
          </h1>

          <p className="text-lg sm:text-xl leading-snug text-[#6E6E73] font-normal mb-8">
            Five unscented, paraben-free liquid serums crafted for dark spots, pigmentation, and
            pore clarity.
          </p>

          <div className="flex items-center justify-center gap-6">
            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/products');
              }}
              className="inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-[#0071E3] hover:bg-[#0077ED] transition-colors duration-150 rounded-full whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
            >
              Explore Serums
            </a>

            <a
              href="/knowledge"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/knowledge');
              }}
              className="inline-flex items-center gap-0.5 text-sm font-normal text-[#0066CC] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              <span>Learn more</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Minimal Apple Product Stage */}
        <div className="bg-[#F5F5F7] rounded-[24px] p-6 sm:p-10 md:p-12">
          {/* Interactive Formulation Switcher */}
          <div
            className="flex flex-wrap items-center justify-center gap-1.5 mb-8"
            role="tablist"
            aria-label="Preview Hua Beauty Care serums"
          >
            {SERUMS.map((serum, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={serum.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-full transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#0071E3] ${
                    isActive
                      ? 'bg-[#1D1D1F] text-white shadow-xs'
                      : 'bg-white/75 text-[#6E6E73] hover:bg-white hover:text-[#1D1D1F]'
                  }`}
                >
                  {serum.shortName.replace(' Serum', '').replace(' — Spot Clear', '')}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6 bg-white rounded-[18px] p-6 flex items-center justify-center min-h-[300px] sm:min-h-[340px]">
              {!failedImages[activeSerum.id] ? (
                <img
                  src={activeSerum.image}
                  alt={activeSerum.fullName}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [activeSerum.id]: true }))
                  }
                  className="max-h-[290px] w-auto object-contain transition-transform duration-300"
                />
              ) : (
                <div className="text-center py-12">
                  <p className="text-lg font-semibold text-[#1D1D1F]">{activeSerum.shortName}</p>
                  <p className="text-xs text-[#6E6E73] mt-1">{activeSerum.volume}</p>
                </div>
              )}
            </div>

            <div className="md:col-span-6 md:pl-4 space-y-4">
              <p className="text-xs font-medium text-[#6E6E73]">
                {activeSerum.categoryLabel} · {activeSerum.volume}
              </p>

              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#1D1D1F] leading-tight">
                {activeSerum.shortName}
              </h2>

              <p className="text-sm sm:text-base leading-relaxed text-[#6E6E73]">
                {activeSerum.summary}
              </p>

              <p className="font-mono text-xs tabular-nums text-[#6E6E73]">
                {activeSerum.activeConcentration} · ASIN {activeSerum.asin}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <a
                  href={activeSerum.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-5 py-2 text-xs font-medium text-white bg-[#0071E3] hover:bg-[#0077ED] transition-colors rounded-full whitespace-nowrap"
                >
                  Buy on Amazon
                </a>

                <button
                  type="button"
                  onClick={() => onSelectSerum(activeSerum)}
                  className="inline-flex items-center gap-0.5 text-xs font-medium text-[#0066CC] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  <span>View specifications</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
