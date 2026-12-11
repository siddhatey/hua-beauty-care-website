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
      <section className="pt-12 pb-10 border-b border-zinc-900/8 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-xs font-medium text-zinc-500 mb-2">
            Amazon India Catalog · 30 ml Precision Dropper Bottles
          </p>
          <h1
            className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-zinc-900 mb-4"
            style={{ textWrap: 'balance' }}
          >
            All Hua Beauty Care Serums
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 max-w-2xl leading-relaxed">
            Filter by primary skin concern, inspect full clinical specifications, or open any
            bottle directly on Amazon India.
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
