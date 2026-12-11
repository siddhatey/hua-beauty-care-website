import { useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ProductDetailDrawer } from './components/ProductDetailDrawer';
import { SerumProduct } from './data/serums';
import { AboutPage } from './pages/AboutPage';
import { HomePage } from './pages/HomePage';
import { KnowledgePage } from './pages/KnowledgePage';
import { PoliciesPage } from './pages/PoliciesPage';
import { ProductsPage } from './pages/ProductsPage';
import { useAppRoute } from './utils/router';

export default function App() {
  const { route, navigate } = useAppRoute();
  const [activeDrawerSerum, setActiveDrawerSerum] = useState<SerumProduct | null>(null);
  const [studioTab, setStudioTab] = useState<'routine' | 'compare'>('compare');

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#18181B]">
      <Navbar currentRoute={route} onNavigate={navigate} />

      <main className="flex-1">
        {route === '/home' && (
          <HomePage onSelectSerum={setActiveDrawerSerum} onNavigate={navigate} />
        )}
        {route === '/products' && (
          <ProductsPage
            onSelectSerum={setActiveDrawerSerum}
            studioTab={studioTab}
            onStudioTabChange={setStudioTab}
          />
        )}
        {route === '/about' && <AboutPage onNavigate={navigate} />}
        {route === '/knowledge' && <KnowledgePage onSelectSerum={setActiveDrawerSerum} />}
        {route === '/policies' && <PoliciesPage />}
      </main>

      <Footer onNavigate={navigate} />

      <ProductDetailDrawer
        serum={activeDrawerSerum}
        onClose={() => setActiveDrawerSerum(null)}
        onSelectSerum={setActiveDrawerSerum}
      />
    </div>
  );
}
