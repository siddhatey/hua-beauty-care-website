import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BrandStandards } from '../components/BrandStandards';
import { CollectionGrid } from '../components/CollectionGrid';
import { HeroSection } from '../components/HeroSection';
import { SerumProduct } from '../data/serums';
import { AppRoute } from '../utils/router';

interface HomePageProps {
  onSelectSerum: (serum: SerumProduct) => void;
  onNavigate: (route: AppRoute) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onSelectSerum, onNavigate }) => {
  return (
    <>
      <HeroSection onSelectSerum={onSelectSerum} onNavigate={onNavigate} />
      <CollectionGrid onSelectSerum={onSelectSerum} />
      <BrandStandards />

      {/* Quiet Editorial Bridge to Knowledge & Policies */}
      <section className="py-14 border-b border-zinc-900/8">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-1.5">
              Need guidance choosing your active?
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-medium text-zinc-900">
              Explore ingredient mechanisms and AM/PM pairings.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/knowledge"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/knowledge');
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-zinc-900 hover:bg-[#D11D6D] transition-colors rounded-md whitespace-nowrap"
            >
              <span>Open Skincare Knowledge</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about');
              }}
              className="px-4 py-2.5 text-xs font-medium text-zinc-700 bg-[#F3F1ED] hover:bg-zinc-200/80 transition-colors rounded-md whitespace-nowrap"
            >
              About HUA Beauty Care
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
