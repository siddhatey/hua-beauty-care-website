import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BrandStandards } from '../components/BrandStandards';
import { AppRoute } from '../utils/router';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <>
      <section className="pt-12 pb-14 border-b border-zinc-900/8 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-xs font-medium text-zinc-500 mb-2">Our Philosophy</p>
          <h1
            className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-zinc-900 mb-5 max-w-3xl"
            style={{ textWrap: 'balance' }}
          >
            Focused, transparent skincare built for daily consistency.
          </h1>
          <p className="text-base text-zinc-600 leading-relaxed max-w-2xl">
            Hua Beauty Care creates straightforward, lightweight facial serums formulated without
            parabens or added fragrance. Each bottle pairs one clear dermatological priority with a
            clean glass dropper applicator so your daily routine stays effortless and predictable.
          </p>
        </div>
      </section>

      <BrandStandards />

      <section className="py-16 md:py-20 border-b border-zinc-900/8">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-zinc-500 mb-2">
              Manufacturing &amp; Origin
            </p>
            <h2
              className="font-editorial text-3xl font-medium text-zinc-900 mb-4"
              style={{ textWrap: 'balance' }}
            >
              Formulated and packed in India.
            </h2>
            <p className="text-sm text-zinc-600 leading-relaxed mb-6">
              Every 30 ml unit is produced under controlled quality standards in Delhi Mayapuri and
              distributed directly through verified Amazon India listings for authentic, traceable
              fulfillment.
            </p>
            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/products');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-zinc-900 hover:bg-[#D11D6D] transition-colors rounded-md whitespace-nowrap"
            >
              <span>View Product Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="lg:col-span-7 bg-white border border-zinc-900/8 rounded-xl p-6 sm:p-8">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-4">
              Brand &amp; Packaging Specifications
            </h3>
            <dl className="divide-y divide-zinc-900/8 text-sm">
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-zinc-500">Brand &amp; Packer</dt>
                <dd className="font-medium text-zinc-900">Hua Beauty Care</dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-zinc-500">Manufacturer</dt>
                <dd className="font-medium text-zinc-900">
                  Pragueinternational — Delhi Mayapuri
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-zinc-500">Country of Origin</dt>
                <dd className="font-medium text-zinc-900">India</dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-zinc-500">Standard Bottle Volume</dt>
                <dd className="font-mono tabular-nums text-zinc-900">
                  30 ml (1.01 fl. oz.) · 35 g unit weight
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-zinc-500">Formulation Baseline</dt>
                <dd className="font-medium text-zinc-900">
                  Liquid Serum · Unscented · Paraben Free
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-zinc-500">Official Domain</dt>
                <dd className="font-mono text-zinc-900">www.huabeautycare.com</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
};
