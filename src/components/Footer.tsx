import React from 'react';
import { SERUMS } from '../data/serums';
import { AppRoute } from '../utils/router';
import { HuaLogoMark } from './HuaLogo';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

const PAGE_LINKS: { route: AppRoute; label: string }[] = [
  { route: '/home', label: 'Home' },
  { route: '/products', label: 'Products' },
  { route: '/about', label: 'About' },
  { route: '/knowledge', label: 'Knowledge' },
  { route: '/policies', label: 'Policies' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[#F5F5F7] border-t border-black/8 py-12">
      <div className="max-w-[1040px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-black/8">
          <div className="md:col-span-5">
            <a
              href="/home"
              onClick={(e) => handleNav(e, '/home')}
              className="inline-flex items-center gap-2 mb-3 text-[#1D1D1F]"
            >
              <HuaLogoMark className="w-4 h-4" />
              <span className="text-sm font-semibold tracking-[-0.01em]">HUA Beauty Care</span>
            </a>
            <p className="text-xs leading-relaxed text-[#6E6E73] max-w-sm">
              Minimalist clinical facial serums for everyday Indian skincare. All five 30 ml
              formulations are fulfilled directly through Amazon India.
            </p>
            <p className="text-[11px] text-[#6E6E73] mt-3">
              Packer: Hua Beauty Care · Manufacturer: Pragueinternational, Delhi Mayapuri, India
            </p>
          </div>

          <div className="md:col-span-5">
            <p className="text-xs font-semibold text-[#1D1D1F] mb-3">Amazon India Listings</p>
            <ul className="space-y-1.5 text-xs">
              {SERUMS.map((serum) => (
                <li key={serum.id}>
                  <a
                    href={serum.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#6E6E73] hover:text-[#1D1D1F] hover:underline underline-offset-2 transition-colors"
                  >
                    {serum.shortName} · {serum.asin}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-semibold text-[#1D1D1F] mb-3">Directory</p>
            <ul className="space-y-1.5 text-xs text-[#6E6E73]">
              {PAGE_LINKS.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route}
                    onClick={(e) => handleNav(e, item.route)}
                    className="hover:text-[#1D1D1F] hover:underline underline-offset-2 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-[#6E6E73]">
          <p>Copyright © {new Date().getFullYear()} Hua Beauty Care · www.huabeautycare.com</p>
          <p>For External Use Only · 30 ml (1.01 fl. oz.)</p>
        </div>
      </div>
    </footer>
  );
};
