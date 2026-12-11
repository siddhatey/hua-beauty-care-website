import React, { useState } from 'react';
import { ChevronRight, Moon, Sun } from 'lucide-react';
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
    <section id="routine" className="py-16 md:py-24 bg-white">
      <div className="max-w-[1040px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-[#6E6E73] mb-1.5">Regimen &amp; Specs</p>
            <h2
              className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-[#1D1D1F]"
              style={{ textWrap: 'balance' }}
            >
              Compare and pair your actives.
            </h2>
          </div>

          <div
            className="inline-flex items-center p-1 bg-[#F5F5F7] rounded-xl self-start"
            role="tablist"
            aria-label="Formulation studio view"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'routine'}
              onClick={() => onTabChange('routine')}
              className={`px-4 py-1.5 text-xs font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0071E3] ${
                activeTab === 'routine'
                  ? 'bg-white text-[#1D1D1F] shadow-xs'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              AM / PM Routine
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'compare'}
              onClick={() => onTabChange('compare')}
              className={`px-4 py-1.5 text-xs font-medium rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0071E3] ${
                activeTab === 'compare'
                  ? 'bg-white text-[#1D1D1F] shadow-xs'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              Compare All 5
            </button>
          </div>
        </div>

        {activeTab === 'routine' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2.5">
              <p className="text-xs font-medium text-[#6E6E73] mb-3">Select Skin Concern</p>
              {ROUTINE_RECOMMENDATIONS.map((rec) => {
                const isSelected = rec.id === currentRoutine.id;
                return (
                  <button
                    key={rec.id}
                    type="button"
                    onClick={() => setSelectedRoutineId(rec.id)}
                    aria-pressed={isSelected}
                    className={`w-full text-left p-4 rounded-[16px] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0071E3] ${
                      isSelected
                        ? 'bg-[#1D1D1F] text-white'
                        : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-black/6'
                    }`}
                  >
                    <p className="text-sm font-semibold tracking-[-0.01em]">{rec.concernTitle}</p>
                    <p
                      className={`text-xs leading-relaxed mt-1 ${
                        isSelected ? 'text-white/75' : 'text-[#6E6E73]'
                      }`}
                    >
                      {rec.concernSummary}
                    </p>
                  </button>
                );
              })}

              <div className="pt-3 px-1 flex items-center justify-between text-xs text-[#6E6E73]">
                <span>2-Bottle Regimen</span>
                <span className="font-mono font-medium tabular-nums text-[#1D1D1F]">
                  AM + PM · 2 × 30 ml
                </span>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  period: 'Morning (AM)',
                  icon: Sun,
                  serum: amSerum,
                  note: currentRoutine.amNote,
                },
                {
                  period: 'Evening (PM)',
                  icon: Moon,
                  serum: pmSerum,
                  note: currentRoutine.pmNote,
                },
              ].map((slot) => {
                const Icon = slot.icon;
                return (
                  <div
                    key={slot.period}
                    className="bg-[#F5F5F7] rounded-[20px] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 pb-4 border-b border-black/6">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D1D1F]">
                          <Icon className="w-3.5 h-3.5 text-[#6E6E73]" aria-hidden="true" />
                          <span>{slot.period}</span>
                        </span>
                        <span className="font-mono text-xs tabular-nums text-[#6E6E73]">
                          {slot.serum.code}
                        </span>
                      </div>

                      <div className="my-5 bg-white rounded-xl p-4 flex items-center justify-center h-44">
                        <img
                          src={slot.serum.image}
                          alt={slot.serum.fullName}
                          referrerPolicy="no-referrer"
                          className="max-h-36 w-auto object-contain"
                        />
                      </div>

                      <p className="text-xs text-[#6E6E73] mb-1">
                        {slot.serum.activeConcentration} · 30 ml
                      </p>

                      <h3 className="text-base font-semibold tracking-[-0.01em] text-[#1D1D1F] mb-2">
                        {slot.serum.shortName}
                      </h3>

                      <p className="text-xs leading-relaxed text-[#6E6E73] mb-5">{slot.note}</p>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-3 border-t border-black/6">
                      <a
                        href={slot.serum.amazonUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 text-xs font-medium text-white bg-[#0071E3] hover:bg-[#0077ED] transition-colors rounded-full whitespace-nowrap"
                      >
                        Buy on Amazon
                      </a>
                      <button
                        type="button"
                        onClick={() => onSelectSerum(slot.serum)}
                        className="inline-flex items-center gap-0.5 text-xs text-[#0066CC] hover:underline underline-offset-4 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Specs</span>
                        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="bg-[#F5F5F7] rounded-[20px] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[780px]">
                <thead>
                  <tr className="border-b border-black/8 text-xs font-semibold text-[#6E6E73]">
                    <th className="py-4 px-6">Formulation</th>
                    <th className="py-4 px-4">Active</th>
                    <th className="py-4 px-4">Focus</th>
                    <th className="py-4 px-4">Finish</th>
                    <th className="py-4 px-4">ASIN</th>
                    <th className="py-4 px-4 text-right">Price</th>
                    <th className="py-4 px-6 text-right">Amazon</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/6 text-xs bg-white">
                  {SERUMS.map((serum) => (
                    <tr
                      key={serum.id}
                      className="hover:bg-[#F5F5F7]/60 transition-colors duration-150"
                    >
                      <td className="py-4 px-6">
                        <button
                          type="button"
                          onClick={() => onSelectSerum(serum)}
                          className="flex items-center gap-3 text-left group cursor-pointer"
                        >
                          <img
                            src={serum.image}
                            alt={serum.shortName}
                            referrerPolicy="no-referrer"
                            className="w-10 h-10 object-contain shrink-0 bg-white rounded-lg border border-black/6 p-0.5"
                          />
                          <div>
                            <span className="block font-semibold text-[#1D1D1F] group-hover:text-[#0066CC] transition-colors">
                              {serum.shortName}
                            </span>
                            <span className="text-[11px] text-[#6E6E73]">{serum.volume}</span>
                          </div>
                        </button>
                      </td>
                      <td className="py-4 px-4 font-medium text-[#1D1D1F]">
                        {serum.activeConcentration}
                      </td>
                      <td className="py-4 px-4 text-[#6E6E73]">{serum.categoryLabel}</td>
                      <td className="py-4 px-4 text-[#6E6E73]">{serum.textureFinish}</td>
                      <td className="py-4 px-4 font-mono tabular-nums text-[#6E6E73]">
                        {serum.asin}
                      </td>
                      <td className="py-4 px-4 font-mono font-medium tabular-nums text-[#1D1D1F] text-right">
                        ₹{serum.priceInr}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <a
                          href={serum.amazonUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-3.5 py-1.5 text-xs font-medium text-white bg-[#0071E3] hover:bg-[#0077ED] transition-colors rounded-full whitespace-nowrap"
                        >
                          Buy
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
