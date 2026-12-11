import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { FormulationStudio } from '../components/FormulationStudio';
import { SERUMS, SerumProduct } from '../data/serums';

interface KnowledgePageProps {
  onSelectSerum: (serum: SerumProduct) => void;
}

const APPLICATION_STEPS = [
  {
    step: '01',
    title: 'Cleanse Gently',
    detail:
      'Wash face with a mild cleanser and pat skin lightly with a clean towel before application.',
  },
  {
    step: '02',
    title: 'Dispense 2–3 Drops',
    detail:
      'Use the calibrated glass pipette to place measured drops onto cheeks, forehead, or targeted marks.',
  },
  {
    step: '03',
    title: 'Allow Rapid Absorption',
    detail:
      'Press gently into skin until the water-light, non-greasy liquid absorbs without sticky residue.',
  },
  {
    step: '04',
    title: 'Seal & Protect',
    detail:
      'Follow with daily moisturiser morning and night, and finish morning routines with sunscreen.',
  },
];

export const KnowledgePage: React.FC<KnowledgePageProps> = ({ onSelectSerum }) => {
  const [selectedId, setSelectedId] = useState(SERUMS[0].id);
  const [studioTab, setStudioTab] = useState<'routine' | 'compare'>('routine');

  const activeSerum = SERUMS.find((s) => s.id === selectedId) ?? SERUMS[0];

  return (
    <>
      <section className="pt-14 pb-12 bg-white border-b border-black/6">
        <div className="max-w-[1040px] mx-auto px-6">
          <p className="text-xs font-medium text-[#6E6E73] mb-2">
            Ingredient Science &amp; Usage Library
          </p>
          <h1
            className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#1D1D1F] mb-3"
            style={{ textWrap: 'balance' }}
          >
            Skincare Knowledge.
          </h1>
          <p className="text-base text-[#6E6E73] max-w-2xl leading-relaxed">
            Understand how each active concentration works, when to layer morning versus evening
            serums, and how to match a formula to your skin concern.
          </p>
        </div>
      </section>

      {/* Active Ingredient Explorer */}
      <section className="py-16 bg-[#F5F5F7]">
        <div className="max-w-[1040px] mx-auto px-6">
          <div className="mb-8">
            <p className="text-xs font-medium text-[#6E6E73] mb-1">Active Deep Dive</p>
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F]">
              How each formulation works.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              {SERUMS.map((serum) => {
                const isSelected = serum.id === activeSerum.id;
                return (
                  <button
                    key={serum.id}
                    type="button"
                    onClick={() => setSelectedId(serum.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left px-4 py-3.5 rounded-[14px] transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#1D1D1F] text-white'
                        : 'bg-white text-[#1D1D1F] hover:bg-white/80'
                    }`}
                  >
                    <div className="min-w-0">
                      <span
                        className={`block text-[11px] font-mono ${
                          isSelected ? 'text-white/70' : 'text-[#6E6E73]'
                        }`}
                      >
                        {serum.code} · {serum.activeConcentration}
                      </span>
                      <span className="block text-sm font-semibold truncate mt-0.5">
                        {serum.shortName}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 bg-white rounded-[20px] p-6 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pb-6 border-b border-black/6">
                <div className="md:col-span-4 flex items-center justify-center bg-white h-48">
                  <img
                    src={activeSerum.image}
                    alt={activeSerum.fullName}
                    referrerPolicy="no-referrer"
                    className="max-h-44 w-auto object-contain"
                  />
                </div>
                <div className="md:col-span-8">
                  <p className="text-xs font-medium text-[#6E6E73] mb-1">
                    {activeSerum.categoryLabel} · {activeSerum.activeConcentration}
                  </p>
                  <h3 className="text-2xl font-semibold tracking-[-0.02em] text-[#1D1D1F] mb-2">
                    {activeSerum.shortName}
                  </h3>
                  <p className="text-sm text-[#6E6E73] leading-relaxed mb-5">
                    {activeSerum.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={activeSerum.amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 text-xs font-medium text-white bg-[#0071E3] hover:bg-[#0077ED] transition-colors rounded-full"
                    >
                      View on Amazon
                    </a>
                    <button
                      type="button"
                      onClick={() => onSelectSerum(activeSerum)}
                      className="inline-flex items-center gap-0.5 text-xs font-medium text-[#0066CC] hover:underline underline-offset-4 cursor-pointer"
                    >
                      <span>Inspect full specs</span>
                      <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                <div>
                  <h4 className="font-semibold text-[#1D1D1F] mb-1">Target Indications</h4>
                  <p className="text-[#6E6E73] leading-relaxed">{activeSerum.indications}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-[#1D1D1F] mb-1">Recommended Application</h4>
                  <p className="text-[#6E6E73] leading-relaxed">{activeSerum.usageSteps}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-[#1D1D1F] mb-1">Compatible Skin Types</h4>
                  <p className="text-[#6E6E73] leading-relaxed">{activeSerum.skinTypes}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-[#1D1D1F] mb-1">Formulation Profile</h4>
                  <p className="text-[#6E6E73] leading-relaxed">
                    {activeSerum.textureFinish} · {activeSerum.freeFrom.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FormulationStudio
        activeTab={studioTab}
        onTabChange={setStudioTab}
        onSelectSerum={onSelectSerum}
      />

      <section className="py-16 bg-[#F5F5F7]">
        <div className="max-w-[1040px] mx-auto px-6">
          <div className="mb-8">
            <p className="text-xs font-medium text-[#6E6E73] mb-1">Daily Protocol</p>
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[#1D1D1F]">
              Four-step dropper application.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {APPLICATION_STEPS.map((item) => (
              <div key={item.step} className="bg-white rounded-[18px] p-6">
                <span className="font-mono text-xs tabular-nums text-[#6E6E73]">{item.step}</span>
                <h3 className="text-base font-semibold text-[#1D1D1F] mt-2 mb-2 tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="text-xs leading-relaxed text-[#6E6E73]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
