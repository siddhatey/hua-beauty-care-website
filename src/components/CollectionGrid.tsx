import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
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
    <section id="collection" className="py-16 md:py-24 bg-[#F5F5F7]">
      <div className="max-w-[1040px] mx-auto px-6">
        {/* Minimal Apple Header & Segmented Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-[#6E6E73] mb-1.5">The Collection</p>
            <h2
              className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#1D1D1F]"
              style={{ textWrap: 'balance' }}
            >
              Five targeted serums.
            </h2>
          </div>

          <div
            className="inline-flex items-center flex-wrap gap-1 p-1 bg-black/5 rounded-xl self-start"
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
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0071E3] ${
                    isActive
                      ? 'bg-white text-[#1D1D1F] shadow-xs'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 3-Column Apple Product Tiles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSerums.map((serum) => (
            <article
              key={serum.id}
              className="group bg-white rounded-[20px] p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
            >
              <div>
                {/* Studio Bottle Container */}
                <button
                  type="button"
                  onClick={() => onSelectSerum(serum)}
                  className="w-full block bg-white pb-6 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[#0071E3] rounded-xl"
                  aria-label={`View specifications for ${serum.shortName}`}
                >
                  <div className="aspect-square w-full flex items-center justify-center overflow-hidden">
                    {!failedImages[serum.id] ? (
                      <img
                        src={serum.image}
                        alt={serum.fullName}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [serum.id]: true }))
                        }
                        className="h-full max-h-[240px] w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-[#F5F5F7] rounded-xl p-4 text-center">
                        <span className="text-base font-semibold text-[#1D1D1F]">
                          {serum.shortName}
                        </span>
                        <span className="text-xs text-[#6E6E73] mt-1">{serum.volume}</span>
                      </div>
                    )}
                  </div>
                </button>

                {/* Minimal Metadata & Title */}
                <div className="pt-2 border-t border-black/6">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#6E6E73] mt-4 mb-1">
                    <span>{serum.activeConcentration}</span>
                    <span className="font-mono tabular-nums">30 ml</span>
                  </div>

                  <div className="flex items-baseline justify-between gap-3 mb-2">
                    <h3 className="text-[17px] font-semibold tracking-[-0.01em] text-[#1D1D1F] leading-snug">
                      <button
                        type="button"
                        onClick={() => onSelectSerum(serum)}
                        className="text-left hover:text-[#0066CC] transition-colors cursor-pointer"
                      >
                        {serum.shortName}
                      </button>
                    </h3>
                    <span className="font-mono text-[15px] font-medium tabular-nums text-[#1D1D1F] shrink-0">
                      ₹{serum.priceInr}
                    </span>
                  </div>

                  <p className="text-xs text-[#6E6E73] leading-relaxed line-clamp-2 mb-5">
                    {serum.subtitle}. {serum.freeFrom.slice(0, 2).join(' · ')}.
                  </p>
                </div>
              </div>

              {/* Apple-Style Action Footer */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <a
                  href={serum.amazonUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2 text-xs font-medium text-white bg-[#0071E3] hover:bg-[#0077ED] transition-colors duration-150 rounded-full whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
                >
                  Buy on Amazon
                </a>

                <button
                  type="button"
                  onClick={() => onSelectSerum(serum)}
                  className="inline-flex items-center gap-0.5 text-xs font-normal text-[#0066CC] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Learn more</span>
                  <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
