import { useCallback, useEffect, useState } from 'react';

export type AppRoute = '/home' | '/products' | '/about' | '/knowledge' | '/policies';

const ROUTE_TITLES: Record<AppRoute, string> = {
  '/home': 'Hua Beauty Care — Clinical Skincare Serums',
  '/products': 'Products — Hua Beauty Care',
  '/about': 'About — Hua Beauty Care',
  '/knowledge': 'Skincare Knowledge — Hua Beauty Care',
  '/policies': 'Policies — Hua Beauty Care',
};

export function normalizeRoute(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned === '/' || cleaned === '/home') return '/home';
  if (cleaned === '/products') return '/products';
  if (cleaned === '/about') return '/about';
  if (cleaned === '/knowledge') return '/knowledge';
  if (cleaned === '/policies') return '/policies';
  return '/home';
}

export function useAppRoute() {
  const [route, setRoute] = useState<AppRoute>(() =>
    normalizeRoute(typeof window !== 'undefined' ? window.location.pathname : '/home')
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  const navigate = useCallback((target: AppRoute) => {
    const normalized = normalizeRoute(target);
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setRoute(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return { route, navigate };
}
