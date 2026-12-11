import React, { useState } from 'react';
import { ExternalLink, Moon, Sun } from 'lucide-react';
import { ROUTINE_RECOMMENDATIONS, SERUMS, SerumProduct } from '../data/serums';

interface FormulationStudioProps {
  activeTab: 'routine' | 'compare';
  onTabChange: (tab: 'routine' | 'compare') => void;
  onSelectSerum: (serum: SerumProduct) => void;
}

export const FormulationStudio: React.FC<FormulationStudioProps> = ({
  activeTab,
  onTabChange,
  onSelectSerum,
}) => {
  const [selectedRoutineId, setSelectedRoutineId] = useState<string>(ROUTINE_RECOMMENDATIONS[0].id);

  const currentRoutine =
    ROUTINE_RECOMMENDATIONS.find((r) => r.id === selectedRoutineId) ?? ROUTINE_RECOMMENDATIONS[0];

  const amSerum = SERUMS.find((s) => s.id === currentRoutine.amSerumId) ?? SERUMS[0];
  const pmSerum = SERUMS.find((s) => s.id === currentRoutine.pmSerumId) ?? SERUMS[1];

  return (
    <section id="routine" className="py-16 md:py-24 border-b border-zinc-900/8">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header & Mode Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-2">
              Modular Regimen Architecture
            </p>
            <h2
              className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-zinc-900"
              style={{ textWrap: 'balance' }}
            >
              Pair your morning &amp; evening actives.
            </h2>
          </div>

          <div
            className="inline-flex items-center p-1 bg-[#F3F1ED] rounded-lg border border-zinc-900/6 self-start"
            role="tablist"
            aria-label="Formulation studio view"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'routine'}
              onClick={() => onTabChange('routine')}
              className={`px-4 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D11D6D] ${
                activeTab === 'routine'
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              AM / PM Routine Guide
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'compare'}
              onClick={() => onTabChange('compare')}
              className={`px-4 py-2 text-xs font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D11D6D] ${
                activeTab === 'compare'
                  ? 'bg-white text-zinc-900 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              Compare All 5 Serums
            </button>
          </div>
        </div>

        {activeTab === 'routine' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Concern Selector */}
            <div className="lg:col-span-4 space-y-2.5">
              <p className="text-xs font-medium text-zinc-500 mb-3">
                Select Primary Skin Concern
              </p>
              {ROUTINE_RECOMMENDATIONS.map((rec) => {
                const isSelected = rec.id === currentRoutine.id;
                return (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => setSelectedRoutineId(rec.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D11D6D] ${
                      isSelected
                        ? 'bg-white border-zinc-900 shadow-xs'
                        : 'bg-[#F3F1ED]/60 border-zinc-900/8 hover:bg-white'
                    }`}
                  >
                    <p className="text-sm font-semibold text-zinc-900">{rec.concernTitle}</p>
                    <p className="text-xs text-zinc-600 leading-relaxed mt-1">
                      {rec.concernSummary}
                    </p>
                  </button>
                );
              })}

              <div className="pt-3 px-1 flex items-center justify-between text-xs text-zinc-500">
                <span>Daily 2-Bottle Regimen</span>
                <span className="font-mono font-medium tabular-nums text-zinc-900">
                  AM + PM · 2 × 30 ml
                </span>
              </div>
            </div>

            {/* Right AM + PM Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  period: 'Morning Routine (AM)',
                  icon: Sun,
                  serum: amSerum,
                  note: currentRoutine.amNote,
                },
                {
                  period: 'Evening Routine (PM)',
                  icon: Moon,
                  serum: pmSerum,
                  note: currentRoutine.pmNote,
                },
              ].map((slot) => {
                const Icon = slot.icon;
                return (
                  <div
                    key={slot.period}
                    className="bg-white border border-zinc-900/8 rounded-xl p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-4 border-b border-zinc-900/8">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900">
                          <Icon className="w-3.5 h-3.5 text-zinc-600" aria-hidden="true" />
                          <span>{slot.period}</span>
                        </span>
                        <span className="font-mono text-xs tabular-nums text-zinc-500">
                          {slot.serum.code}
                        </span>
                      </div>

                      <div className="my-5 flex items-center justify-center bg-white h-48">
                        <img
                          src={slot.serum.image}
                          alt={slot.serum.fullName}
                          referrerPolicy="no-referrer"
                          className="max-h-44 w-auto object-contain"
                        />
                      </div>

                      <div className="flex items-center gap-2 text-xs text-zinc-500 mb-1">
                        <span
                          className="w-3 h-1 rounded-xs shrink-0"
                          style={{ backgroundColor: slot.serum.bandColor }}
                          aria-hidden="true"
                        />
                        <span>{slot.serum.activeConcentration}</span>
                        <span aria-hidden="true">·</span>
                        <span>30 ml</span>
                      </div>

                      <h3 className="text-base font-semibold text-zinc-900 mb-2">
                        {slot.serum.shortName}
                      </h3>

                      <p className="text-xs leading-relaxed text-zinc-600 mb-5">{slot.note}</p>
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-zinc-900/6">
                      <a
                        href={slot.serum.amazonUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-zinc-900 hover:bg-[#D11D6D] transition-colors duration-200 rounded-md whitespace-nowrap"
                      >
                        <span>Buy on Amazon</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={() => onSelectSerum(slot.serum)}
                        className="px-3.5 py-2.5 text-xs font-medium text-zinc-700 bg-[#F3F1ED] hover:bg-zinc-200/80 transition-colors rounded-md whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Specs
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Clean Clinical Comparison Matrix */
          <div className="bg-white border border-zinc-900/8 rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="border-b border-zinc-900/10 bg-[#F3F1ED]/70 text-xs font-semibold text-zinc-600">
                    <th className="py-3.5 px-5">Serum Formulation</th>
                    <th className="py-3.5 px-4">Key Active</th>
                    <th className="py-3.5 px-4">Primary Focus</th>
                    <th className="py-3.5 px-4">Finish</th>
                    <th className="py-3.5 px-4">ASIN</th>
                    <th className="py-3.5 px-4 text-right">Price</th>
                    <th className="py-3.5 px-5 text-right">Direct Store</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900/8 text-xs">
                  {SERUMS.map((serum) => (
                    <tr
                      key={serum.id}
                      className="hover:bg-[#FAF9F7] transition-colors duration-150"
                    >
                      <td className="py-4 px-5">
                        <button
                          type="button"
                          onClick={() => onSelectSerum(serum)}
                          className="flex items-center gap-3 text-left group cursor-pointer"
                        >
                          <img
                            src={serum.image}
                            alt={serum.shortName}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 object-contain shrink-0 bg-white rounded border border-zinc-900/6 p-0.5"
                          />
                          <div>
                            <span className="block font-semibold text-zinc-900 group-hover:text-[#D11D6D] transition-colors">
                              {serum.shortName}
                            </span>
                            <span className="text-[11px] text-zinc-500">{serum.volume}</span>
                          </div>
                        </button>
                      </td>
                      <td className="py-4 px-4 font-medium text-zinc-800">
                        {serum.activeConcentration}
                      </td>
                      <td className="py-4 px-4 text-zinc-600">{serum.categoryLabel}</td>
                      <td className="py-4 px-4 text-zinc-600">{serum.textureFinish}</td>
                      <td className="py-4 px-4 font-mono tabular-nums text-zinc-500">
                        {serum.asin}
                      </td>
                      <td className="py-4 px-4 font-mono font-semibold tabular-nums text-zinc-900 text-right">
                        ₹{serum.priceInr}
                      </td>
                      <td className="py-4 px-5 text-right">
                        <a
                          href={serum.amazonUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-zinc-900 hover:bg-[#D11D6D] transition-colors rounded whitespace-nowrap"
                        >
                          <span>Buy</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
