import React, { useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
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

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section className="pt-10 pb-14 md:pt-14 md:pb-20 border-b border-zinc-900/8">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-zinc-500 mb-5">
                Clinical Skincare · 30 ml Precision Dropper · Made in India
              </p>

              <h1
                className="font-editorial text-[clamp(2.5rem,4.5vw,4.15rem)] leading-[1.04] font-medium tracking-[-0.02em] text-zinc-900 mb-6"
                style={{ textWrap: 'balance' }}
              >
                Targeted facial serums for daily skin clarity.
              </h1>

              <p className="text-base leading-relaxed text-zinc-600 max-w-xl mb-8">
                Five unscented, paraben-free liquid formulations crafted by Hua Beauty Care for
                pigmentation, dark spots, excess sebum, and uneven tone. Each 30 ml precision
                dropper bottle is fulfilled directly via Amazon India.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="/products"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/products');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-zinc-900 hover:bg-[#D11D6D] transition-colors duration-200 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D11D6D]"
                >
                  <span>Explore All 5 Serums</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="/knowledge"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/knowledge');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-zinc-700 hover:text-zinc-900 transition-colors duration-150 whitespace-nowrap shrink-0 underline underline-offset-4 decoration-zinc-300 hover:decoration-zinc-900"
                >
                  <span>Ingredient Knowledge</span>
                </a>
              </div>
            </div>

            {/* Interactive Bottle Selector Strip */}
            <div className="mt-10 pt-8 border-t border-zinc-900/8">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-zinc-500">
                  Preview Formulation ({activeSerum.code} / 05)
                </span>
                <span className="font-mono text-xs tabular-nums text-zinc-500">
                  ASIN {activeSerum.asin}
                </span>
              </div>

              <div
                className="grid grid-cols-2 sm:grid-cols-5 gap-2"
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
                      className={`text-left px-3 py-2.5 rounded-md border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D11D6D] ${
                        isActive
                          ? 'bg-white border-zinc-900 text-zinc-900 shadow-xs'
                          : 'bg-[#F3F1ED]/70 border-zinc-900/8 text-zinc-600 hover:bg-white hover:text-zinc-900'
                      }`}
                    >
                      <div className="flex items-center gap-1.5 mb-1">
                        <span
                          className="inline-block w-3 h-1 rounded-xs shrink-0"
                          style={{ backgroundColor: serum.bandColor }}
                          aria-hidden="true"
                        />
                        <span className="font-mono text-[11px] tabular-nums text-zinc-500">
                          {serum.code}
                        </span>
                      </div>
                      <span className="block text-xs font-medium truncate">
                        {serum.shortName.replace(' Serum', '').replace(' — Spot Clear', '')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Studio Bottle Showcase */}
          <div className="lg:col-span-6 flex">
            <div className="w-full bg-white border border-zinc-900/10 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-zinc-900/8">
                <div>
                  <div className="flex items-center gap-2 text-xs text-zinc-500 mb-1">
                    <span>{activeSerum.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{activeSerum.volume}</span>
                  </div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-zinc-900 leading-tight">
                    {activeSerum.shortName}
                  </h2>
                </div>

                <div className="text-right shrink-0">
                  <span className="block font-mono text-sm font-medium tabular-nums text-zinc-900">
                    {activeSerum.activeConcentration}
                  </span>
                  <span className="text-[11px] text-zinc-500">Amazon India</span>
                </div>
              </div>

              {/* Studio Image Container */}
              <div className="relative my-4 flex-1 min-h-[290px] sm:min-h-[340px] flex items-center justify-center bg-white rounded-lg overflow-hidden">
                {!failedImages[activeSerum.id] ? (
                  <img
                    src={activeSerum.image}
                    alt={activeSerum.fullName}
                    referrerPolicy="no-referrer"
                    onError={() => handleImageError(activeSerum.id)}
                    className="max-h-[320px] sm:max-h-[360px] w-auto object-contain transition-opacity duration-200"
                  />
                ) : (
                  <div className="w-full h-64 flex flex-col items-center justify-center bg-[#F3F1ED] rounded-lg border border-zinc-900/8 p-6 text-center">
                    <span
                      className="w-8 h-1.5 rounded-xs mb-3"
                      style={{ backgroundColor: activeSerum.bandColor }}
                    />
                    <p className="font-editorial text-xl text-zinc-900">{activeSerum.shortName}</p>
                    <p className="text-xs text-zinc-500 mt-1">{activeSerum.volume}</p>
                  </div>
                )}
              </div>

              {/* Bottom Action Bar */}
              <div className="pt-4 border-t border-zinc-900/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs leading-relaxed text-zinc-600 max-w-sm">
                  {activeSerum.subtitle}. {activeSerum.freeFrom.slice(0, 2).join(' · ')}.
                </p>

                <div className="flex items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectSerum(activeSerum)}
                    className="px-4 py-2.5 text-xs font-medium text-zinc-800 bg-[#F3F1ED] hover:bg-zinc-200/80 transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
                  >
                    Formula Specs
                  </button>

                  <a
                    href={activeSerum.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-zinc-900 hover:bg-[#D11D6D] transition-colors duration-200 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D11D6D]"
                  >
                    <span>Buy on Amazon</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip Below Split */}
        <div className="mt-10 pt-8 border-t border-zinc-900/8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-mono text-lg font-medium tabular-nums text-zinc-900">
              5 Formulations
            </p>
            <p className="text-xs text-zinc-500 mt-0.5">Targeted daily active concentrations</p>
          </div>
          <div>
            <p className="font-mono text-lg font-medium tabular-nums text-zinc-900">
              30 ml / 1.01 fl. oz.
            </p>
            <p className="text-xs text-zinc-500 mt-0.5">Precision glass pipette bottle</p>
          </div>
          <div>
            <p className="font-mono text-lg font-medium tabular-nums text-zinc-900">
              Paraben &amp; Scent Free
            </p>
            <p className="text-xs text-zinc-500 mt-0.5">Lightweight for all Indian skin types</p>
          </div>
          <div>
            <p className="font-mono text-lg font-medium tabular-nums text-zinc-900">
              Amazon India Direct
            </p>
            <p className="text-xs text-zinc-500 mt-0.5">Verified ASIN links with one-click checkout</p>
          </div>
        </div>
      </div>
    </section>
  );
};
