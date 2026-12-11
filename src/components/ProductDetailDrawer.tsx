import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { SERUMS, SerumProduct } from '../data/serums';

interface ProductDetailDrawerProps {
  serum: SerumProduct | null;
  onClose: () => void;
  onSelectSerum: (serum: SerumProduct) => void;
}

export const ProductDetailDrawer: React.FC<ProductDetailDrawerProps> = ({
  serum,
  onClose,
  onSelectSerum,
}) => {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [serum?.id]);

  useEffect(() => {
    if (!serum) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [serum, onClose]);

  if (!serum) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-product-title"
    >
      {/* Frosted Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Apple-Style Spec Sheet Drawer */}
      <div className="relative z-10 w-full max-w-lg bg-white h-full flex flex-col border-l border-black/10 shadow-2xl overflow-hidden">
        {/* Top Bar */}
        <div className="px-6 py-3.5 bg-white/90 backdrop-blur-xl border-b border-black/8 flex items-center justify-between gap-4 shrink-0">
          <span className="font-mono text-xs tabular-nums text-[#6E6E73]">
            {serum.code} · ASIN {serum.asin}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="p-1.5 -mr-1.5 text-[#6E6E73] hover:text-[#1D1D1F] bg-[#F5F5F7] rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0071E3]"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Switcher Pills */}
        <div className="px-6 py-2.5 bg-[#F5F5F7] border-b border-black/6 flex items-center gap-1.5 overflow-x-auto shrink-0">
          {SERUMS.map((item) => {
            const isSelected = item.id === serum.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSerum(item)}
                className={`px-3 py-1 text-xs font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1D1D1F] text-white'
                    : 'text-[#6E6E73] hover:text-[#1D1D1F] bg-white/70'
                }`}
              >
                {item.shortName.replace(' Serum', '').replace(' — Spot Clear', '')}
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          <div className="bg-[#F5F5F7] rounded-[18px] p-6 flex items-center justify-center min-h-[240px]">
            {!imageError ? (
              <img
                src={serum.image}
                alt={serum.fullName}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="max-h-[220px] w-auto object-contain"
              />
            ) : (
              <div className="text-center py-10">
                <p className="text-xl font-semibold text-[#1D1D1F]">{serum.shortName}</p>
                <p className="text-xs text-[#6E6E73] mt-1">{serum.volume}</p>
              </div>
            )}
          </div>

          <div>
            <p className="text-xs font-medium text-[#6E6E73] mb-1">
              {serum.categoryLabel} · {serum.activeConcentration} · {serum.volume}
            </p>

            <div className="flex items-start justify-between gap-4">
              <h2
                id="drawer-product-title"
                className="text-2xl font-semibold tracking-[-0.02em] text-[#1D1D1F] leading-tight"
              >
                {serum.shortName}
              </h2>
              <span className="font-mono text-xl font-semibold tabular-nums text-[#1D1D1F] shrink-0">
                ₹{serum.priceInr}
              </span>
            </div>

            <p className="text-xs text-[#6E6E73] mt-2">{serum.fullName}</p>
          </div>

          <p className="text-sm leading-relaxed text-[#1D1D1F]/85">{serum.description}</p>

          <div className="border-t border-black/8 pt-5 space-y-3">
            <h3 className="text-xs font-semibold text-[#1D1D1F]">Highlights</h3>
            {serum.highlights.map((item) => (
              <div key={item.title} className="bg-[#F5F5F7] rounded-xl p-4">
                <p className="text-xs font-semibold text-[#1D1D1F]">{item.title}</p>
                <p className="text-xs leading-relaxed text-[#6E6E73] mt-1">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-black/8 pt-5">
            <h3 className="text-xs font-semibold text-[#1D1D1F] mb-3">Specifications</h3>
            <dl className="divide-y divide-black/6 border-y border-black/6 text-xs">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#6E6E73]">Skin Type</dt>
                <dd className="text-[#1D1D1F] font-medium text-right">{serum.skinTypes}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#6E6E73]">Texture</dt>
                <dd className="text-[#1D1D1F] font-medium text-right">{serum.textureFinish}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#6E6E73]">Free From</dt>
                <dd className="text-[#1D1D1F] font-medium text-right">
                  {serum.freeFrom.join(' · ')}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#6E6E73]">Volume / Weight</dt>
                <dd className="font-mono tabular-nums text-[#1D1D1F] text-right">
                  {serum.volume} / {serum.weight}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#6E6E73]">ASIN / MPN</dt>
                <dd className="font-mono tabular-nums text-[#1D1D1F] text-right">
                  {serum.asin} · {serum.mpn}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#6E6E73]">Origin</dt>
                <dd className="text-[#1D1D1F] font-medium text-right">India (Delhi Mayapuri)</dd>
              </div>
            </dl>
          </div>

          <div className="border-t border-black/8 pt-5 pb-2">
            <h3 className="text-xs font-semibold text-[#1D1D1F] mb-1.5">How to Apply</h3>
            <p className="text-xs leading-relaxed text-[#6E6E73]">{serum.usageSteps}</p>
            <p className="text-[11px] text-[#6E6E73] mt-2">
              {serum.indications} · For External Use Only.
            </p>
          </div>
        </div>

        {/* Sticky Purchase Footer */}
        <div className="px-6 py-4 bg-white/95 backdrop-blur-xl border-t border-black/8 flex items-center justify-between gap-4 shrink-0">
          <div>
            <span className="block text-[11px] text-[#6E6E73]">Amazon India Listing</span>
            <span className="font-mono text-lg font-semibold tabular-nums text-[#1D1D1F]">
              ₹{serum.priceInr} INR
            </span>
          </div>

          <a
            href={serum.amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-5 py-2.5 text-xs font-medium text-white bg-[#0071E3] hover:bg-[#0077ED] transition-colors rounded-full whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
          >
            Buy on Amazon
          </a>
        </div>
      </div>
    </div>
  );
};
