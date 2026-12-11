import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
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
    <header className="sticky top-0 z-40 bg-[#FAF9F7]/92 backdrop-blur-md border-b border-zinc-900/8">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/home"
          onClick={(e) => handleLinkClick(e, '/home')}
          className="flex items-center gap-2.5 text-zinc-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D11D6D]"
        >
          <HuaLogoMark className="w-5 h-5 shrink-0" />
          <span className="font-editorial text-xl font-semibold tracking-tight">
            HUA Beauty Care
          </span>
        </a>

        {/* Zone 2: 5 Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`transition-colors duration-150 whitespace-nowrap shrink-0 underline-offset-4 ${
                  isActive
                    ? 'text-zinc-900 underline decoration-[#D11D6D] decoration-2'
                    : 'hover:text-zinc-900 hover:underline'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/products"
            onClick={(e) => handleLinkClick(e, '/products')}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold tracking-wide text-white bg-zinc-900 hover:bg-[#D11D6D] transition-colors duration-200 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D11D6D]"
          >
            <span>Shop Serums</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2 text-zinc-700 hover:text-zinc-900 rounded-md transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-zinc-900/8 bg-[#FAF9F7] px-6 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => handleLinkClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-2.5 text-sm font-medium rounded-md transition-colors ${
                  isActive ? 'text-[#D11D6D]' : 'text-zinc-700 hover:text-zinc-900'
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
