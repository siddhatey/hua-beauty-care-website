import React, { useEffect, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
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
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-zinc-950/40 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-xl bg-[#FAF9F7] h-full flex flex-col border-l border-zinc-900/10 shadow-2xl overflow-hidden">
        {/* Top Drawer Bar */}
        <div className="px-6 py-4 bg-white border-b border-zinc-900/8 flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2 text-xs text-zinc-500 min-w-0">
            <span
              className="w-3 h-1 rounded-xs shrink-0"
              style={{ backgroundColor: serum.bandColor }}
              aria-hidden="true"
            />
            <span className="font-mono tabular-nums truncate">
              {serum.code} · ASIN {serum.asin}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="p-2 -mr-2 text-zinc-500 hover:text-zinc-900 rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-zinc-900"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Serum Quick Switcher */}
        <div className="px-6 py-2.5 bg-[#F3F1ED] border-b border-zinc-900/8 flex items-center gap-1.5 overflow-x-auto shrink-0">
          {SERUMS.map((item) => {
            const isSelected = item.id === serum.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSerum(item)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-white text-zinc-900 shadow-xs'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                {item.shortName.replace(' Serum', '').replace(' — Spot Clear', '')}
              </button>
            );
          })}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          {/* Studio Bottle Frame */}
          <div className="bg-white border border-zinc-900/8 rounded-xl p-6 flex items-center justify-center min-h-[260px]">
            {!imageError ? (
              <img
                src={serum.image}
                alt={serum.fullName}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="max-h-[240px] w-auto object-contain"
              />
            ) : (
              <div className="text-center py-10">
                <p className="font-editorial text-2xl text-zinc-900">{serum.shortName}</p>
                <p className="text-xs text-zinc-500 mt-1">{serum.volume}</p>
              </div>
            )}
          </div>

          {/* Title & Price */}
          <div>
            <div className="flex items-center gap-2 text-xs text-zinc-500 mb-1.5">
              <span>{serum.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{serum.activeConcentration}</span>
              <span aria-hidden="true">·</span>
              <span>{serum.volume}</span>
            </div>

            <div className="flex items-start justify-between gap-4">
              <h2
                id="drawer-product-title"
                className="font-editorial text-3xl font-medium text-zinc-900 leading-tight"
              >
                {serum.shortName}
              </h2>
              <div className="text-right shrink-0">
                <span className="font-mono text-2xl font-medium tabular-nums text-zinc-900">
                  ₹{serum.priceInr}
                </span>
                <span className="block text-[11px] text-zinc-500">INR</span>
              </div>
            </div>

            <p className="text-xs text-zinc-500 mt-2">{serum.fullName}</p>
          </div>

          {/* Description */}
          <p className="text-sm leading-relaxed text-zinc-700">{serum.description}</p>

          {/* Key Formulation Highlights */}
          <div className="border-t border-zinc-900/8 pt-5 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              Formulation Highlights
            </h3>
            <div className="space-y-3">
              {serum.highlights.map((item) => (
                <div key={item.title} className="bg-white border border-zinc-900/6 rounded-lg p-4">
                  <p className="text-sm font-semibold text-zinc-900">{item.title}</p>
                  <p className="text-xs leading-relaxed text-zinc-600 mt-1">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Clinical Specifications Table */}
          <div className="border-t border-zinc-900/8 pt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">
              Product Specifications
            </h3>
            <dl className="divide-y divide-zinc-900/8 border-y border-zinc-900/8 text-xs">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-zinc-500">Skin Type</dt>
                <dd className="text-zinc-900 font-medium text-right">{serum.skinTypes}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-zinc-500">Texture &amp; Finish</dt>
                <dd className="text-zinc-900 font-medium text-right">{serum.textureFinish}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-zinc-500">Free From</dt>
                <dd className="text-zinc-900 font-medium text-right">
                  {serum.freeFrom.join(' · ')}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-zinc-500">Volume / Weight</dt>
                <dd className="font-mono tabular-nums text-zinc-900 text-right">
                  {serum.volume} / {serum.weight}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-zinc-500">ASIN / MPN</dt>
                <dd className="font-mono tabular-nums text-zinc-900 text-right">
                  {serum.asin} · {serum.mpn}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-zinc-500">Country of Origin</dt>
                <dd className="text-zinc-900 font-medium text-right">India (Delhi Mayapuri)</dd>
              </div>
            </dl>
          </div>

          {/* How to Use */}
          <div className="border-t border-zinc-900/8 pt-5 pb-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2">
              How to Apply
            </h3>
            <p className="text-xs leading-relaxed text-zinc-700">{serum.usageSteps}</p>
            <p className="text-[11px] text-zinc-500 mt-2">
              Indications: {serum.indications} · For External Use Only.
            </p>
          </div>
        </div>

        {/* Sticky Purchase Bar */}
        <div className="px-6 py-4 bg-white border-t border-zinc-900/10 flex items-center justify-between gap-4 shrink-0">
          <div>
            <span className="block text-xs text-zinc-500">Direct Amazon India Listing</span>
            <span className="font-mono text-lg font-semibold tabular-nums text-zinc-900">
              ₹{serum.priceInr} INR
            </span>
          </div>

          <a
            href={serum.amazonUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-zinc-900 hover:bg-[#D11D6D] transition-colors duration-200 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D11D6D]"
          >
            <span>Buy on Amazon</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};
