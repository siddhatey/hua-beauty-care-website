import React from 'react';
import { ExternalLink } from 'lucide-react';
import { SERUMS } from '../data/serums';

const POLICY_SECTIONS = [
  {
    index: '01.',
    title: 'Marketplace Fulfillment, Shipping & Returns',
    paragraphs: [
      'Hua Beauty Care does not process direct card, UPI, or Cash-on-Delivery payments on this website. Every serum links directly to its official Amazon India listing.',
      'Order confirmation, shipping speeds, delivery tracking, cancellation, and return or replacement eligibility are governed directly by Amazon India marketplace policies applicable to your selected ASIN.',
    ],
  },
  {
    index: '02.',
    title: 'External Use & Patch-Test Safety Policy',
    paragraphs: [
      'All Hua Beauty Care facial serums are strictly formulated for external cosmetic use only. Avoid contact with eyes, broken skin, or mucous membranes. In case of accidental eye contact, rinse thoroughly with clean water.',
      'Although every serum is unscented and paraben-free for broad skin compatibility, we recommend performing a small patch test on the inner forearm 24 hours prior to full-face application. Discontinue use if redness or irritation persists.',
    ],
  },
  {
    index: '03.',
    title: 'Product Authenticity & ASIN Traceability',
    paragraphs: [
      'Genuine Hua Beauty Care serums are supplied exclusively in 30 ml (1.01 fl. oz.) frosted glass dropper bottles (35 g unit weight) bearing the official Hua emblem, batch information, and Manufacturer Part Number.',
      'Use the verified ASIN and Manufacturer Part Number registry below when confirming your product on Amazon India.',
    ],
  },
  {
    index: '04.',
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
      <section className="pt-12 pb-12 border-b border-zinc-900/8 bg-white">
        <div className="max-w-[1200px] mx-auto px-6">
          <p className="text-xs font-medium text-zinc-500 mb-2">
            Consumer Guidance &amp; Compliance
          </p>
          <h1
            className="font-editorial text-4xl sm:text-5xl font-medium tracking-tight text-zinc-900 mb-4"
            style={{ textWrap: 'balance' }}
          >
            Store &amp; Safety Policies
          </h1>
          <p className="text-sm sm:text-base text-zinc-600 max-w-2xl leading-relaxed">
            Clear terms covering Amazon India order fulfillment, external-use safety precautions,
            packaging authenticity, and manufacturer accountability.
          </p>
        </div>
      </section>

      <section className="py-16 border-b border-zinc-900/8">
        <div className="max-w-[1200px] mx-auto px-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {POLICY_SECTIONS.map((policy) => (
              <article
                key={policy.index}
                className="bg-white border border-zinc-900/8 rounded-xl p-6 sm:p-8"
              >
                <span className="font-mono text-xs tabular-nums text-zinc-500">
                  {policy.index}
                </span>
                <h2 className="font-editorial text-2xl font-medium text-zinc-900 mt-2 mb-3">
                  {policy.title}
                </h2>
                <div className="space-y-3 text-sm leading-relaxed text-zinc-600">
                  {policy.paragraphs.map((text, idx) => (
                    <p key={idx}>{text}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          {/* Verified ASIN Registry */}
          <div className="bg-white border border-zinc-900/8 rounded-xl overflow-hidden mt-8">
            <div className="px-6 py-5 border-b border-zinc-900/8">
              <h2 className="font-editorial text-2xl font-medium text-zinc-900">
                Verified ASIN &amp; Part Number Registry
              </h2>
              <p className="text-xs text-zinc-500 mt-1">
                Official identifiers for confirming authentic Hua Beauty Care 30 ml bottles.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-zinc-900/10 bg-[#F3F1ED]/70 text-xs font-semibold text-zinc-600">
                    <th className="py-3 px-6">Product Name</th>
                    <th className="py-3 px-4">Part Number (MPN)</th>
                    <th className="py-3 px-4">Amazon ASIN</th>
                    <th className="py-3 px-6 text-right">Official Link</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-900/8 text-xs">
                  {SERUMS.map((serum) => (
                    <tr key={serum.id} className="hover:bg-[#FAF9F7]">
                      <td className="py-3.5 px-6 font-medium text-zinc-900">
                        {serum.shortName}
                      </td>
                      <td className="py-3.5 px-4 font-mono tabular-nums text-zinc-600">
                        {serum.mpn}
                      </td>
                      <td className="py-3.5 px-4 font-mono tabular-nums text-zinc-600">
                        {serum.asin}
                      </td>
                      <td className="py-3.5 px-6 text-right">
                        <a
                          href={serum.amazonUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-zinc-900 hover:text-[#D11D6D] font-medium transition-colors"
                        >
                          <span>Verify on Amazon</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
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
