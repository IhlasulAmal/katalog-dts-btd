import React, { useState, useEffect } from 'react';
import PortalHeader from './components/PortalHeader';
import CatalogCarousel from './components/CatalogCarousel';
import LivingLabBanner from './components/LivingLabBanner';
import CategoryDetailView from './components/CategoryDetailView';
import ProductQuickModal from './components/ProductQuickModal';
import {
  GlobalSearchModal,
  PlatformEcosystemModal,
  AssistantModal,
  MobileMenuDrawer,
} from './components/PortalModals';
import { DTS_CATEGORIES } from './data/dtsCatalogData';

const RECENT_STORAGE_KEY = 'dts_recent_solutions_v1';

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [lang, setLang] = useState('id');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInitialQuery, setSearchInitialQuery] = useState('');
  const [ecosystemOpen, setEcosystemOpen] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [recentIds, setRecentIds] = useState(() => {
    try {
      const saved = localStorage.getItem(RECENT_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(recentIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentIds]);

  const recordVisit = (solutionId) => {
    if (!solutionId) return;
    setRecentIds((prev) => [solutionId, ...prev.filter((id) => id !== solutionId)].slice(0, 10));
  };

  const openCategory = (category) => {
    if (!category) return;
    setSelectedCategory(category);
    setActiveIndex(category.id - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCategoryById = (id) => {
    const found = DTS_CATEGORIES.find((c) => c.id === id);
    if (found) openCategory(found);
  };

  return (
    <div className="portal-page">
      <PortalHeader
        lang={lang}
        onChangeLang={setLang}
        onNavigateHome={() => setSelectedCategory(null)}
        onSelectCategoryById={openCategoryById}
        onOpenSearch={(q = '') => {
          setSearchInitialQuery(typeof q === 'string' ? q : '');
          setSearchOpen(true);
        }}
        onOpenEcosystem={() => setEcosystemOpen(true)}
        onOpenAssistant={() => setAssistantOpen(true)}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      {selectedCategory ? (
        <CategoryDetailView
          category={selectedCategory}
          lang={lang}
          onBack={() => setSelectedCategory(null)}
          onSelectCategory={openCategory}
          onVisitSolution={recordVisit}
        />
      ) : (
        <main>
          <CatalogCarousel
            activeIndex={activeIndex}
            onChangeIndex={setActiveIndex}
            onSelectCategory={openCategory}
            onSelectProduct={setSelectedProduct}
            onVisitSolution={recordVisit}
            recentIds={recentIds}
            lang={lang}
          />
          <LivingLabBanner
            lang={lang}
            recentIds={recentIds}
            onSelectProduct={setSelectedProduct}
            onVisitSolution={recordVisit}
          />
        </main>
      )}

      <ProductQuickModal
        solution={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onOpenCategory={openCategory}
        onVisitSolution={recordVisit}
      />

      <GlobalSearchModal
        lang={lang}
        open={searchOpen}
        initialQuery={searchInitialQuery}
        onClose={() => setSearchOpen(false)}
        onSelectCategory={openCategory}
      />
      <PlatformEcosystemModal
        lang={lang}
        open={ecosystemOpen}
        onClose={() => setEcosystemOpen(false)}
      />
      <AssistantModal
        lang={lang}
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
        onSelectCategory={openCategory}
      />
      <MobileMenuDrawer
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        lang={lang}
        onChangeLang={setLang}
        onSelectCategoryById={openCategoryById}
      />
    </div>
  );
}
