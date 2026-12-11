import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppRoute } from '../utils/router';
import { HuaLogoMark } from './HuaLogo';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const NAV_ITEMS: { route: AppRoute; label: string }[] = [
  { route: '/home', label: 'Home' },
  { route: '/products', label: 'Products' },
  { route: '/about', label: 'About' },
  { route: '/knowledge', label: 'Knowledge' },
  { route: '/policies', label: 'Policies' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, route: AppRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl backdrop-saturate-150 border-b border-black/8">
      <div className="max-w-[1040px] mx-auto px-6 h-12 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/home"
          onClick={(e) => handleLinkClick(e, '/home')}
          className="flex items-center gap-2 text-[#1D1D1F] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0071E3]"
        >
          <HuaLogoMark className="w-4 h-4 shrink-0" />
          <span className="text-[14px] font-semibold tracking-[-0.015em]">
            HUA Beauty Care
          </span>
        </a>

        {/* Zone 2: 5 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-[12px] font-normal text-[#1D1D1F]/75"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#1D1D1F] font-medium'
                    : 'hover:text-[#1D1D1F]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/products"
            onClick={(e) => handleLinkClick(e, '/products')}
            className="inline-flex items-center px-3.5 py-1 text-[12px] font-medium text-white bg-[#0071E3] hover:bg-[#0077ED] transition-colors duration-150 rounded-full whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3]"
          >
            Shop
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-1.5 text-[#1D1D1F] rounded-md transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-black/8 bg-white/95 backdrop-blur-xl px-6 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-2 text-sm transition-colors ${
                  isActive
                    ? 'text-[#0071E3] font-medium'
                    : 'text-[#1D1D1F]/80 hover:text-[#1D1D1F]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};
