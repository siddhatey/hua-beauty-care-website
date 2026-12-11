import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { FormulationStudio } from '../components/FormulationStudio';
import { SERUMS, SerumProduct } from '../data/serums';

interface KnowledgePageProps {
  onSelectSerum: (serum: SerumProduct) => void;
}

const APPLICATION_STEPS = [
  {
    step: '01.',
    title: 'Cleanse Gently',
    detail:
      'Wash face with a mild, non-stripping cleanser and pat skin lightly with a clean towel until slightly damp or dry.',
  },
  {
    step: '02.',
    title: 'Dispense 2–3 Drops',
    detail:
      'Use the calibrated glass pipette to apply a few measured drops directly onto cheeks, forehead, or targeted post-blemish spots.',
  },
  {
    step: '03.',
    title: 'Allow Rapid Absorption',
    detail:
      'Press gently into skin until the water-light, non-greasy liquid absorbs cleanly without sticky residue.',
  },
  {
    step: '04.',
    title: 'Seal & Protect',
    detail:
      'Follow with your daily moisturiser both morning and night, and finish morning routines with broad-spectrum sunscreen.',
  },
];

export const KnowledgePage: React.FC<KnowledgePageProps> = ({ onSelectSerum }) => {
  const [selectedId, setSelectedId] = useState(SERUMS[0].id);
  const [studioTab, setStudioTab] = useState<'routine' | 'compare'>('routine');

  const activeSerum = SERUMS.find((s) => s.id === selectedId) ?? SERUMS[0];

  return (
    <>
      <section className="pt-12 pb-12 border-b border-zinc-900/8 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-xs font-medium text-zinc-500 mb-2">
            Ingredient Science &amp; Usage Library
          </p>
          <h1
            className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-zinc-900 mb-4"
            style={{ textWrap: 'balance' }}
          >
            Skincare Knowledge
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 max-w-2xl leading-relaxed">
            Understand how each active concentration works, when to layer morning versus evening
            serums, and how to match a formula to your specific skin concern.
          </p>
        </div>
      </section>

      {/* Active Ingredient Explorer */}
      <section className="py-16 border-b border-zinc-900/8">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-8">
            <p className="text-xs font-medium text-zinc-500 mb-1.5">Active Deep Dive</p>
            <h2 className="font-editorial text-3xl font-medium text-zinc-900">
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
                    className={`w-full text-left px-4 py-3.5 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-white border-zinc-900 text-zinc-900 shadow-xs'
                        : 'bg-[#F3F1ED]/60 border-zinc-900/8 text-zinc-700 hover:bg-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="block text-xs font-mono text-zinc-500">
                        {serum.code} · {serum.activeConcentration}
                      </span>
                      <span className="block text-sm font-semibold truncate mt-0.5">
                        {serum.shortName}
                      </span>
                    </div>
                    <span
                      className="w-3 h-1 rounded-xs shrink-0"
                      style={{ backgroundColor: serum.bandColor }}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 bg-white border border-zinc-900/8 rounded-xl p-6 sm:p-8">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pb-6 border-b border-zinc-900/8">
                <div className="md:col-span-4 flex items-center justify-center bg-white h-48">
                  <img
                    src={activeSerum.image}
                    alt={activeSerum.fullName}
                    referrerPolicy="no-referrer"
                    className="max-h-44 w-auto object-contain"
                  />
                </div>
                <div className="md:col-span-8">
                  <p className="text-xs font-medium text-zinc-500 mb-1">
                    {activeSerum.categoryLabel} · {activeSerum.activeConcentration}
                  </p>
                  <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-zinc-900 mb-2">
                    {activeSerum.shortName}
                  </h3>
                  <p className="text-sm text-zinc-600 leading-relaxed mb-4">
                    {activeSerum.description}
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => onSelectSerum(activeSerum)}
                      className="px-4 py-2 text-xs font-medium text-zinc-800 bg-[#F3F1ED] hover:bg-zinc-200/80 rounded-md cursor-pointer"
                    >
                      Inspect Full Specs
                    </button>
                    <a
                      href={activeSerum.amazonUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-zinc-900 hover:bg-[#D11D6D] transition-colors rounded-md"
                    >
                      <span>View on Amazon</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                <div>
                  <h4 className="font-semibold text-zinc-900 mb-1.5">Target Indications</h4>
                  <p className="text-zinc-600 leading-relaxed">{activeSerum.indications}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-900 mb-1.5">Recommended Application</h4>
                  <p className="text-zinc-600 leading-relaxed">{activeSerum.usageSteps}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-900 mb-1.5">Compatible Skin Types</h4>
                  <p className="text-zinc-600 leading-relaxed">{activeSerum.skinTypes}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-zinc-900 mb-1.5">Formulation Profile</h4>
                  <p className="text-zinc-600 leading-relaxed">
                    {activeSerum.textureFinish} · {activeSerum.freeFrom.join(' · ')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive AM/PM Routine Builder */}
      <FormulationStudio
        activeTab={studioTab}
        onTabChange={setStudioTab}
        onSelectSerum={onSelectSerum}
      />

      {/* 4-Step Application Protocol */}
      <section className="py-16 border-b border-zinc-900/8">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-8">
            <p className="text-xs font-medium text-zinc-500 mb-1.5">Daily Protocol</p>
            <h2 className="font-editorial text-3xl font-medium text-zinc-900">
              Four-step dropper application.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {APPLICATION_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white border border-zinc-900/8 rounded-xl p-6"
              >
                <span className="font-mono text-xs tabular-nums text-zinc-500">{item.step}</span>
                <h3 className="text-base font-semibold text-zinc-900 mt-2 mb-2">{item.title}</h3>
                <p className="text-xs leading-relaxed text-zinc-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
