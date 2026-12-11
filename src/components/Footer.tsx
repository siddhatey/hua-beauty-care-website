import React from 'react';
import { ExternalLink } from 'lucide-react';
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
    <footer className="bg-[#F3F1ED]/70 py-14">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-zinc-900/8">
          <div className="md:col-span-5">
            <a
              href="/home"
              onClick={(e) => handleNav(e, '/home')}
              className="inline-flex items-center gap-2.5 mb-3"
            >
              <HuaLogoMark className="w-5 h-5" />
              <span className="font-editorial text-xl font-semibold text-zinc-900">
                HUA Beauty Care
              </span>
            </a>
            <p className="text-xs leading-relaxed text-zinc-600 max-w-sm">
              Minimalist clinical facial serums for everyday Indian skincare. All five 30 ml
              formulations are fulfilled directly through Amazon India.
            </p>
            <p className="text-xs text-zinc-500 mt-4">
              Packer: Hua Beauty Care · Manufacturer: Pragueinternational, Delhi Mayapuri, India
            </p>
          </div>

          <div className="md:col-span-5">
            <p className="text-xs font-semibold text-zinc-900 mb-3">
              Direct Amazon India Store Links
            </p>
            <ul className="space-y-2 text-xs">
              {SERUMS.map((serum) => (
                <li key={serum.id}>
                  <a
                    href={serum.amazonUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-[#D11D6D] transition-colors"
                  >
                    <span>{serum.shortName}</span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      ({serum.asin})
                    </span>
                    <ExternalLink className="w-3 h-3 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-semibold text-zinc-900 mb-3">Pages</p>
            <ul className="space-y-2 text-xs text-zinc-600">
              {PAGE_LINKS.map((item) => (
                <li key={item.route}>
                  <a
                    href={item.route}
                    onClick={(e) => handleNav(e, item.route)}
                    className="hover:text-zinc-900 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Hua Beauty Care · www.huabeautycare.com</p>
          <p>For External Use Only · 30 ml / 1.01 fl. oz. Precision Dropper Bottles</p>
        </div>
      </div>
    </footer>
  );
};
