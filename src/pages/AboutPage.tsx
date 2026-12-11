import React from 'react';
import { BrandStandards } from '../components/BrandStandards';
import { AppRoute } from '../utils/router';

interface AboutPageProps {
  onNavigate: (route: AppRoute) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <>
      <section className="pt-14 pb-14 bg-white border-b border-black/6">
        <div className="max-w-[1040px] mx-auto px-6">
          <p className="text-xs font-medium text-[#6E6E73] mb-2">Our Philosophy</p>
          <h1
            className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#1D1D1F] mb-4 max-w-3xl"
            style={{ textWrap: 'balance' }}
          >
            Focused, transparent skincare built for daily consistency.
          </h1>
          <p className="text-base text-[#6E6E73] leading-relaxed max-w-2xl">
            Hua Beauty Care creates straightforward, lightweight facial serums formulated without
            parabens or added fragrance. Each bottle pairs one clear dermatological priority with a
            clean glass dropper applicator.
          </p>
        </div>
      </section>

      <BrandStandards />

      <section className="py-16 md:py-24 bg-[#F5F5F7]">
        <div className="max-w-[1040px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#6E6E73] mb-2">
              Manufacturing &amp; Origin
            </p>
            <h2
              className="text-3xl font-semibold tracking-[-0.02em] text-[#1D1D1F] mb-4"
              style={{ textWrap: 'balance' }}
            >
              Formulated and packed in India.
            </h2>
            <p className="text-sm text-[#6E6E73] leading-relaxed mb-6">
              Every 30 ml unit is produced under controlled quality standards in Delhi Mayapuri and
              distributed directly through verified Amazon India listings.
            </p>
            <a
              href="/products"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/products');
              }}
              className="inline-flex items-center px-5 py-2.5 text-xs font-medium text-white bg-[#0071E3] hover:bg-[#0077ED] transition-colors rounded-full whitespace-nowrap"
            >
              View Product Catalog
            </a>
          </div>

          <div className="lg:col-span-7 bg-white rounded-[20px] p-6 sm:p-8">
            <h3 className="text-xs font-semibold text-[#1D1D1F] mb-4">
              Brand &amp; Packaging Specifications
            </h3>
            <dl className="divide-y divide-black/6 text-xs">
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#6E6E73]">Brand &amp; Packer</dt>
                <dd className="font-medium text-[#1D1D1F]">Hua Beauty Care</dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#6E6E73]">Manufacturer</dt>
                <dd className="font-medium text-[#1D1D1F]">
                  Pragueinternational — Delhi Mayapuri
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#6E6E73]">Country of Origin</dt>
                <dd className="font-medium text-[#1D1D1F]">India</dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#6E6E73]">Standard Bottle Volume</dt>
                <dd className="font-mono tabular-nums text-[#1D1D1F]">
                  30 ml (1.01 fl. oz.) · 35 g unit weight
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#6E6E73]">Formulation Baseline</dt>
                <dd className="font-medium text-[#1D1D1F]">
                  Liquid Serum · Unscented · Paraben Free
                </dd>
              </div>
              <div className="py-3.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                <dt className="text-[#6E6E73]">Official Domain</dt>
                <dd className="font-mono text-[#1D1D1F]">www.huabeautycare.com</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
};
