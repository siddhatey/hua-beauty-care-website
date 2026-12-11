import React, { useState } from 'react';
import { ExternalLink, SlidersHorizontal } from 'lucide-react';
import { CONCERN_FILTERS, SERUMS, SerumConcern, SerumProduct } from '../data/serums';

interface CollectionGridProps {
  onSelectSerum: (serum: SerumProduct) => void;
}

export const CollectionGrid: React.FC<CollectionGridProps> = ({ onSelectSerum }) => {
  const [selectedConcern, setSelectedConcern] = useState<SerumConcern>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredSerums =
    selectedConcern === 'all'
      ? SERUMS
      : SERUMS.filter((s) => s.concerns.includes(selectedConcern));

  return (
    <section id="collection" className="py-16 md:py-24 border-b border-zinc-900/8">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header & Interactive Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-2">
              The Complete Lineup · 5 Targeted Formulations
            </p>
            <h2
              className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900"
              style={{ textWrap: 'balance' }}
            >
              The Five Clinical Serums.
            </h2>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 text-xs text-zinc-500 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Filter:</span>
            </span>
            <div
              className="flex items-center flex-wrap gap-1.5 p-1 bg-[#F3F1ED] rounded-lg border border-zinc-900/6"
              role="group"
              aria-label="Filter serums by skin concern"
            >
              {CONCERN_FILTERS.map((filter) => {
                const isActive = selectedConcern === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setSelectedConcern(filter.id)}
                    aria-pressed={isActive}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#D11D6D] ${
                      isActive
                        ? 'bg-white text-zinc-900 shadow-xs'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 3-Column Storefront Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredSerums.map((serum) => (
            <article
              key={serum.id}
              className="group bg-white border border-zinc-900/8 rounded-xl overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-12px_rgba(24,24,27,0.12)]"
            >
              {/* Product Studio Backdrop (65-75% visual anchor) */}
              <div>
                <button
                  type="button"
                  onClick={() => onSelectSerum(serum)}
                  className="w-full block bg-white p-6 pt-7 pb-5 border-b border-zinc-900/6 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#D11D6D]"
                  aria-label={`View specifications for ${serum.shortName}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs tabular-nums text-zinc-500">
                      {serum.code} · {serum.asin}
                    </span>
                    <span
                      className="w-5 h-1.5 rounded-xs"
                      style={{ backgroundColor: serum.bandColor }}
                      aria-hidden="true"
                    />
                  </div>

                  <div className="aspect-[4/4] w-full flex items-center justify-center overflow-hidden">
                    {!failedImages[serum.id] ? (
                      <img
                        src={serum.image}
                        alt={serum.fullName}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [serum.id]: true }))
                        }
                        className="h-full max-h-[265px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-[#F3F1ED] rounded-lg p-4 text-center">
                        <span className="font-editorial text-lg text-zinc-900">
                          {serum.shortName}
                        </span>
                        <span className="text-xs text-zinc-500 mt-1">{serum.volume}</span>
                      </div>
                    )}
                  </div>
                </button>

                {/* Clean Unboxed Metadata & Title */}
                <div className="p-6 pb-4">
                  <div className="flex items-center gap-2 text-xs text-zinc-500 mb-1.5">
                    <span>{serum.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>30 ml</span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <h3 className="text-base font-semibold text-zinc-900 leading-snug">
                      <button
                        type="button"
                        onClick={() => onSelectSerum(serum)}
                        className="text-left hover:text-[#D11D6D] transition-colors cursor-pointer"
                      >
                        {serum.shortName}
                      </button>
                    </h3>
                    <span className="font-mono text-[15px] font-semibold tabular-nums text-zinc-900 shrink-0">
                      ₹{serum.priceInr}
                    </span>
                  </div>

                  <p className="text-sm text-zinc-600 leading-relaxed line-clamp-2">
                    {serum.summary}
                  </p>
                </div>
              </div>

              {/* Card Action Footer */}
              <div className="px-6 pb-6 pt-2 flex items-center gap-2.5">
                <a
                  href={serum.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-zinc-900 hover:bg-[#D11D6D] transition-colors duration-200 rounded-md whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D11D6D]"
                >
                  <span>Buy on Amazon</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => onSelectSerum(serum)}
                  className="px-4 py-2.5 text-xs font-medium text-zinc-700 bg-[#F3F1ED] hover:bg-zinc-200/80 transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
                >
                  Details
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
