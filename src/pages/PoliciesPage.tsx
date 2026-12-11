import React from 'react';
import { ChevronRight } from 'lucide-react';
import { SERUMS } from '../data/serums';

const POLICY_SECTIONS = [
  {
    index: '01',
    title: 'Marketplace Fulfillment, Shipping & Returns',
    paragraphs: [
      'Hua Beauty Care does not process direct card, UPI, or Cash-on-Delivery payments on this website. Every serum links directly to its official Amazon India listing.',
      'Order confirmation, shipping speeds, delivery tracking, cancellation, and return or replacement eligibility are governed directly by Amazon India marketplace policies applicable to your selected ASIN.',
    ],
  },
  {
    index: '02',
    title: 'External Use & Patch-Test Safety Policy',
    paragraphs: [
      'All Hua Beauty Care facial serums are strictly formulated for external cosmetic use only. Avoid contact with eyes, broken skin, or mucous membranes. In case of accidental eye contact, rinse thoroughly with clean water.',
      'Although every serum is unscented and paraben-free for broad skin compatibility, we recommend performing a small patch test on the inner forearm 24 hours prior to full-face application.',
    ],
  },
  {
    index: '03',
    title: 'Product Authenticity & ASIN Traceability',
    paragraphs: [
      'Genuine Hua Beauty Care serums are supplied exclusively in 30 ml (1.01 fl. oz.) frosted glass dropper bottles (35 g unit weight) bearing the official Hua emblem, batch information, and Manufacturer Part Number.',
      'Use the verified ASIN and Manufacturer Part Number registry below when confirming your product on Amazon India.',
    ],
  },
  {
    index: '04',
    title: 'Packer, Manufacturer & Privacy Notice',
    paragraphs: [
      'Manufacturer: Pragueinternational — Delhi Mayapuri, India. Packer: Hua Beauty Care (www.huabeautycare.com). Country of Origin: India.',
      'This storefront does not collect personal account profiles, store payment credentials, or track third-party checkout activity once you navigate to Amazon India.',
    ],
  },
];

export const PoliciesPage: React.FC = () => {
  return (
    <>
      <section className="pt-14 pb-12 bg-white border-b border-black/6">
        <div className="max-w-[1040px] mx-auto px-6">
          <p className="text-xs font-medium text-[#6E6E73] mb-2">
            Consumer Guidance &amp; Compliance
          </p>
          <h1
            className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#1D1D1F] mb-3"
            style={{ textWrap: 'balance' }}
          >
            Store &amp; Safety Policies.
          </h1>
          <p className="text-base text-[#6E6E73] max-w-2xl leading-relaxed">
            Clear terms covering Amazon India order fulfillment, external-use safety precautions,
            packaging authenticity, and manufacturer accountability.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F5F5F7]">
        <div className="max-w-[1040px] mx-auto px-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {POLICY_SECTIONS.map((policy) => (
              <article key={policy.index} className="bg-white rounded-[20px] p-6 sm:p-8">
                <span className="font-mono text-xs tabular-nums text-[#6E6E73]">
                  {policy.index}
                </span>
                <h2 className="text-xl font-semibold tracking-[-0.015em] text-[#1D1D1F] mt-2 mb-3">
                  {policy.title}
                </h2>
                <div className="space-y-3 text-xs sm:text-sm leading-relaxed text-[#6E6E73]">
                  {policy.paragraphs.map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Verified ASIN Registry */}
          <div className="bg-white rounded-[20px] overflow-hidden mt-8">
            <div className="px-6 py-5 border-b border-black/6">
              <h2 className="text-xl font-semibold tracking-[-0.015em] text-[#1D1D1F]">
                Verified ASIN &amp; Part Number Registry
              </h2>
              <p className="text-xs text-[#6E6E73] mt-1">
                Official identifiers for confirming authentic Hua Beauty Care 30 ml bottles.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-black/8 bg-[#F5F5F7]/70 text-xs font-semibold text-[#6E6E73]">
                    <th className="py-3 px-6">Product Name</th>
                    <th className="py-3 px-4">Part Number (MPN)</th>
                    <th className="py-3 px-4">Amazon ASIN</th>
                    <th className="py-3 px-6 text-right">Official Link</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/6 text-xs">
                  {SERUMS.map((serum) => (
                    <tr key={serum.id} className="hover:bg-[#F5F5F7]/50">
                      <td className="py-3.5 px-6 font-medium text-[#1D1D1F]">
                        {serum.shortName}
                      </td>
                      <td className="py-3.5 px-4 font-mono tabular-nums text-[#6E6E73]">
                        {serum.mpn}
                      </td>
                      <td className="py-3.5 px-4 font-mono tabular-nums text-[#6E6E73]">
                        {serum.asin}
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        <a
                          href={serum.amazonUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-[#0066CC] hover:underline underline-offset-4 font-medium"
                        >
                          <span>Verify on Amazon</span>
                          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
