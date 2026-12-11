import React from 'react';
import { ChevronRight } from 'lucide-react';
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

      <section className="py-14 bg-white border-t border-black/6">
        <div className="max-w-[1040px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-xs font-medium text-[#6E6E73] mb-1">Formulation Guidance</p>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#1D1D1F]">
              Explore ingredient mechanisms and AM/PM pairings.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <a
              href="/knowledge"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/knowledge');
              }}
              className="inline-flex items-center px-5 py-2.5 text-xs font-medium text-white bg-[#0071E3] hover:bg-[#0077ED] transition-colors rounded-full whitespace-nowrap"
            >
              Skincare Knowledge
            </a>
            <a
              href="/about"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/about');
              }}
              className="inline-flex items-center gap-0.5 text-xs font-medium text-[#0066CC] hover:underline underline-offset-4 whitespace-nowrap"
            >
              <span>About Hua Beauty Care</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
