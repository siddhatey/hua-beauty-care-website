import React from 'react';
import { CollectionGrid } from '../components/CollectionGrid';
import { FormulationStudio } from '../components/FormulationStudio';
import { SerumProduct } from '../data/serums';

interface ProductsPageProps {
  onSelectSerum: (serum: SerumProduct) => void;
  studioTab: 'routine' | 'compare';
  onStudioTabChange: (tab: 'routine' | 'compare') => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onSelectSerum,
  studioTab,
  onStudioTabChange,
}) => {
  return (
    <>
      <section className="pt-14 pb-12 bg-white border-b border-black/6">
        <div className="max-w-[1040px] mx-auto px-6">
          <p className="text-xs font-medium text-[#6E6E73] mb-2">
            Amazon India Catalog · 30 ml Precision Dropper Bottles
          </p>
          <h1
            className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#1D1D1F] mb-3"
            style={{ textWrap: 'balance' }}
          >
            All Hua Beauty Care Serums.
          </h1>
          <p className="text-base text-[#6E6E73] max-w-2xl leading-relaxed">
            Filter by primary skin concern, inspect clinical specifications, or open any bottle
            directly on Amazon India.
          </p>
        </div>
      </section>

      <CollectionGrid onSelectSerum={onSelectSerum} />

      <FormulationStudio
        activeTab={studioTab}
        onTabChange={onStudioTabChange}
        onSelectSerum={onSelectSerum}
      />
    </>
  );
};
