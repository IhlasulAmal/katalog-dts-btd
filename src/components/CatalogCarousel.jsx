import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  LayoutGrid,
  GalleryHorizontalEnd,
  ArrowUpRight,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { DTS_CATEGORIES, DTS_SOLUTIONS, PRODUCT_ICONS } from '../data/dtsCatalogData';

const OFFSET_CURVE = {
  0: { rotate: 0, scale: 1.045, y: -4, opacity: 1, z: 30 },
  1: { rotate: 4.3, scale: 0.925, y: 12, opacity: 0.86, z: 27 },
  2: { rotate: 8.6, scale: 0.85, y: 36, opacity: 0.72, z: 24 },
  3: { rotate: 12.9, scale: 0.775, y: 68, opacity: 0.58, z: 21 },
  4: { rotate: 17.2, scale: 0.7, y: 104, opacity: 0.44, z: 18 },
  5: { rotate: 21.5, scale: 0.68, y: 142, opacity: 0.36, z: 15 },
};

// 3 warna palet UGM seimbang (Biru UGM, Teal Akademik, Emas UGM)
const UGM_CAROUSEL_PALETTE = ['#004A74', '#0D6B75', '#9E7708'];

export default function CatalogCarousel({
  activeIndex,
  onChangeIndex,
  onSelectCategory,
  onSelectProduct,
  onVisitSolution,
  recentIds,
  lang,
}) {
  const [viewMode, setViewMode] = useState('carousel');
  const [filterCatId, setFilterCatId] = useState('all'); // 'all' | 'featured' | 'recent' | number
  const [filterOpen, setFilterOpen] = useState(false);
  const [gridSearch, setGridSearch] = useState('');
  const [brokenImages, setBrokenImages] = useState({});
  const touchStartX = useRef(null);

  const featuredSolutions = useMemo(
    () => DTS_SOLUTIONS.filter((s) => s.featured),
    []
  );

  const recentSolutions = useMemo(() => {
    const mapped = recentIds
      .map((id) => DTS_SOLUTIONS.find((s) => s.id === id))
      .filter(Boolean);
    return mapped.length > 0 ? mapped : DTS_SOLUTIONS.filter((s) => s.latest);
  }, [recentIds]);

  // Unified 1-menu 3D Carousel displaying featured products directly by product name
  const carouselItems = useMemo(() => {
    const total = featuredSolutions.length;
    return featuredSolutions.map((sol, idx) => {
      const cat = DTS_CATEGORIES.find((c) => c.id === sol.categoryId);
      const customIcon = PRODUCT_ICONS[sol.id] || cat?.svgMarkup;
      const paletteIndex =
        idx === total - 1 && idx % UGM_CAROUSEL_PALETTE.length === 0
          ? 1
          : idx % UGM_CAROUSEL_PALETTE.length;
      return {
        key: sol.id,
        numberLabel: idx + 1,
        badgeText: sol.stack[0] || cat?.titleId,
        title: sol.name,
        desc: sol.shortDesc,
        color: UGM_CAROUSEL_PALETTE[paletteIndex],
        image: sol.image || cat?.image,
        fallbackImage: cat?.fallbackImage,
        svgViewBox: '0 0 64 64',
        svgMarkup: customIcon,
        raw: sol,
      };
    });
  }, [featuredSolutions]);

  const safeActiveIndex = Math.min(activeIndex, Math.max(0, carouselItems.length - 1));
  const activeItem = carouselItems[safeActiveIndex] || carouselItems[0];

  useEffect(() => {
    if (viewMode !== 'carousel') return;
    const n = carouselItems.length;
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') {
        onChangeIndex((prev) => (prev + 1) % n);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((prev) => (prev - 1 + n) % n);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode, carouselItems.length, onChangeIndex]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 36) return;
    const n = carouselItems.length;
    if (delta < 0) {
      onChangeIndex((prev) => (prev + 1) % n);
    } else {
      onChangeIndex((prev) => (prev - 1 + n) % n);
    }
  };

  const filteredSolutions = useMemo(() => {
    let base = DTS_SOLUTIONS;
    if (filterCatId === 'featured') {
      base = featuredSolutions;
    } else if (filterCatId === 'recent') {
      base = recentSolutions;
    } else if (typeof filterCatId === 'number') {
      base = DTS_SOLUTIONS.filter((s) => s.categoryId === filterCatId);
    }

    const q = gridSearch.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.shortDesc.toLowerCase().includes(q) ||
        s.longDesc.toLowerCase().includes(q) ||
        s.stack.some((st) => st.toLowerCase().includes(q))
    );
  }, [filterCatId, gridSearch, featuredSolutions, recentSolutions]);

  const activeFilterCategory =
    typeof filterCatId === 'number'
      ? DTS_CATEGORIES.find((c) => c.id === filterCatId)
      : null;

  return (
    <section
      className="goals-cinematic-explorer"
      style={{
        '--active-goal-color': activeItem?.color || '#0A97D9',
        justifyContent: viewMode === 'grid' ? 'flex-start' : 'space-between',
      }}
      aria-label="Katalog Solusi Digital DTS Lab BTD UGM"
    >
      <div className="goals-cinematic-atmosphere" aria-hidden="true" />
      <div className="goals-cinematic-dotgrid" aria-hidden="true" />

      <div className="goals-cinematic-top">
        <div className="goals-cinematic-heading">
          <span className="portal-eyebrow">BIRO TRANSFORMASI DIGITAL UGM - DTS LAB</span>
          <h1>
            {lang === 'id'
              ? 'Katalog Solusi Digital BTD UGM'
              : 'Digital Transformation Space'}
          </h1>
          <p>
            {lang === 'id'
              ? 'Katalog aplikasi, layanan AI, analitik data, dan infrastruktur digital Biro Transformasi Digital UGM.'
              : 'Catalog of applications, AI services, data analytics, and digital infrastructure by BTD UGM.'}
          </p>
        </div>

        <nav className="portal-breadcrumb-pill" aria-label="Breadcrumb">
          <span>BTD UGM</span>
          <span style={{ opacity: 0.45 }}>/</span>
          <strong style={{ color: '#fff', fontWeight: 500 }}>
            {lang === 'id' ? 'DTS Katalog' : 'DTS Catalog'}
          </strong>
        </nav>
      </div>

      {viewMode === 'carousel' ? (
        <div
          className="goals-cinematic-stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="goals-cinematic-orbit" aria-hidden="true" />
          <div className="goals-cinematic-track">
            {carouselItems.map((item, idx) => {
              const n = carouselItems.length;
              let offset = idx - safeActiveIndex;
              if (offset > n / 2) offset -= n;
              if (offset < -n / 2) offset += n;
              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 5;
              const isActive = offset === 0;
              const curve = OFFSET_CURVE[Math.min(absOffset, 5)];
              const sign = offset < 0 ? -1 : 1;
              const imgSrc = brokenImages[item.key] ? item.fallbackImage : item.image;

              return (
                <button
                  key={item.key}
                  type="button"
                  className="goal-cinematic-card"
                  data-active={isActive}
                  data-visible={isVisible}
                  aria-label={`${item.title} (${item.badgeText})`}
                  onMouseDown={(e) => e.preventDefault()}
                  style={{
                    '--goal-color': item.color,
                    '--goal-offset': offset,
                    '--goal-rotate': `${sign * curve.rotate}deg`,
                    '--goal-scale': curve.scale,
                    '--goal-y': `${curve.y}px`,
                    '--goal-opacity': isVisible ? curve.opacity : 0,
                    '--goal-z': curve.z,
                  }}
                  onClick={() => {
                    if (isActive) {
                      onVisitSolution(item.raw.id);
                      onSelectProduct(item.raw);
                    } else {
                      onChangeIndex(idx);
                    }
                  }}
                  >
                    <div className="goal-cinematic-surface" aria-hidden="true" />
                    <img
                      className="goal-cinematic-photo"
                      src={imgSrc}
                      alt=""
                      loading={absOffset <= 2 ? 'eager' : 'lazy'}
                      onError={() =>
                        setBrokenImages((prev) => ({ ...prev, [item.key]: true }))
                      }
                    />
                    <div className="goal-cinematic-wash" aria-hidden="true" />

                    <div style={{ position: 'relative', zIndex: 5, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className="goal-cinematic-number">{item.numberLabel}</span>
                      {isActive && (
                        <span
                          style={{
                            fontSize: '10px',
                            fontWeight: 600,
                            padding: '3px 9px',
                            borderRadius: '999px',
                            background: 'rgba(2, 10, 22, 0.56)',
                            border: '1px solid rgba(255, 255, 255, 0.3)',
                            backdropFilter: 'blur(6px)',
                          }}
                        >
                          {item.badgeText}
                        </span>
                      )}
                    </div>

                    <span
                      className="goal-cinematic-pictogram"
                      aria-hidden="true"
                      dangerouslySetInnerHTML={{
                        __html: `<svg viewBox="${item.svgViewBox}" xmlns="http://www.w3.org/2000/svg">${item.svgMarkup}</svg>`,
                      }}
                    />

                    <div className="goal-cinematic-copy goal-cinematic-copy--bright">
                      <strong>{item.title}</strong>
                      {isActive && <span className="goal-cinematic-desc">{item.desc}</span>}
                      <span className="goal-cinematic-action">
                        {lang === 'id' ? 'Lihat Detail & Buka' : 'View Detail & Open'}
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
      ) : (
        /* SEMUA SOLUSI - Dark UGM Header/Filter Band + Minimalist White Catalog Section (Opsi 3 + Baseline Cards) */
        <>
          <div
            style={{
              position: 'relative',
              zIndex: 10,
              maxWidth: '1440px',
              width: '100%',
              margin: '0 auto',
              padding: '20px 32px 26px',
            }}
          >
            {/* Compact Search + Quick Mode + Collapsible Filter Toggle */}
            <div
              style={{
                display: 'flex',
                gap: '10px',
                alignItems: 'center',
                flexWrap: 'wrap',
                marginBottom: filterOpen ? '12px' : '0',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '9px 14px',
                  borderRadius: '999px',
                  background: 'rgba(255,255,255,0.1)',
                  border: '1px solid rgba(255,255,255,0.22)',
                  minWidth: 'min(300px, 100%)',
                  flex: '1 1 260px',
                  maxWidth: '380px',
                }}
              >
                <Search size={15} style={{ opacity: 0.75, flexShrink: 0 }} />
                <input
                  value={gridSearch}
                  onChange={(e) => setGridSearch(e.target.value)}
                  placeholder={lang === 'id' ? 'Cari aplikasi, fungsi, atau stack...' : 'Search apps, features, or tech stack...'}
                  style={{
                    flex: 1,
                    background: 'transparent',
                    border: 'none',
                    outline: 'none',
                    color: '#fff',
                    fontSize: '13px',
                  }}
                />
              </div>

              {[
                { id: 'all', label: lang === 'id' ? 'Semua' : 'All' },
                { id: 'featured', label: lang === 'id' ? 'Unggulan' : 'Featured' },
                { id: 'recent', label: lang === 'id' ? 'Terakhir Diakses' : 'Recently Visited' },
              ].map((pill) => (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => setFilterCatId(pill.id)}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '999px',
                    border: '1px solid rgba(255,255,255,0.22)',
                    background: filterCatId === pill.id ? '#fff' : 'rgba(255,255,255,0.08)',
                    color: filterCatId === pill.id ? '#0f172a' : '#fff',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  {pill.label}
                </button>
              ))}

              {/* Collapsible Category Filter Button */}
              <button
                type="button"
                onClick={() => setFilterOpen((prev) => !prev)}
                aria-expanded={filterOpen}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  padding: '8px 14px',
                  borderRadius: '999px',
                  border: activeFilterCategory
                    ? `1px solid ${activeFilterCategory.color}`
                    : '1px solid rgba(255,255,255,0.24)',
                  background: activeFilterCategory
                    ? activeFilterCategory.color
                    : 'rgba(255,255,255,0.1)',
                  color: '#fff',
                  fontSize: '12px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  marginLeft: 'auto',
                }}
              >
                <SlidersHorizontal size={13} />
                <span>
                  {activeFilterCategory
                    ? (lang === 'id' ? activeFilterCategory.titleId : activeFilterCategory.titleEn)
                    : (lang === 'id' ? 'Filter Kategori' : 'Filter Category')}
                </span>
                <ChevronDown
                  size={13}
                  style={{
                    transform: filterOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.2s ease',
                  }}
                />
              </button>
            </div>

            {/* Collapsible Category Pills */}
            {filterOpen && (
              <div
                style={{
                  display: 'flex',
                  gap: '8px',
                  flexWrap: 'wrap',
                  padding: '4px 0',
                  marginBottom: '6px',
                  animation: 'fadeInText 0.2s ease',
                }}
              >
                {DTS_CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setFilterCatId(c.id);
                      setFilterOpen(false);
                    }}
                    style={{
                      padding: '6px 12px',
                      borderRadius: '999px',
                      border: '1px solid rgba(255,255,255,0.18)',
                      background: filterCatId === c.id ? c.color : 'rgba(255,255,255,0.06)',
                      color: '#fff',
                      fontSize: '11px',
                      fontWeight: 500,
                      cursor: 'pointer',
                    }}
                  >
                    {lang === 'id' ? c.titleId : c.titleEn}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* White Minimalist Catalog Section (Opsi 3) with Baseline Cards */}
          <div className="dts-white-catalog-band">
            <div className="dts-white-catalog-inner">
              <div className="dts-white-catalog-bar">
                <div style={{ fontSize: '13px', color: '#475569', fontWeight: 500 }}>
                  {lang === 'id'
                    ? 'Menampilkan katalog solusi digital DTS Lab'
                    : 'Showing DTS Lab digital solutions catalog'}
                </div>

                <div className="goals-view-toggle goals-view-toggle--light" role="group" aria-label={lang === 'id' ? 'Mode tampilan' : 'View mode'}>
                  <button
                    type="button"
                    className="goals-view-btn"
                    aria-pressed={viewMode === 'carousel'}
                    onClick={() => setViewMode('carousel')}
                  >
                    <GalleryHorizontalEnd size={14} />
                    <span>Carousel</span>
                  </button>
                  <button
                    type="button"
                    className="goals-view-btn"
                    aria-pressed={viewMode === 'grid'}
                    onClick={() => setViewMode('grid')}
                  >
                    <LayoutGrid size={14} />
                    <span>{lang === 'id' ? 'Semua Solusi' : 'All Solutions'}</span>
                  </button>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                  gap: '18px',
                }}
              >
                {filteredSolutions.map((sol) => {
                  const cat = DTS_CATEGORIES.find((c) => c.id === sol.categoryId);
                  const iconMarkup = PRODUCT_ICONS[sol.id] || cat?.svgMarkup;
                  return (
                    <article key={sol.id} className="dts-product-card dts-product-card--on-white">
                      {sol.image ? (
                        <div className="dts-product-card__media">
                          <img src={sol.image} alt={sol.name} loading="lazy" />
                        </div>
                      ) : (
                        <div
                          className="dts-product-card__media dts-product-card__media--template"
                          style={{
                            background: `linear-gradient(135deg, ${cat?.color || '#0A97D9'} 0%, color-mix(in srgb, ${cat?.color || '#0A97D9'} 55%, #071421) 100%)`,
                          }}
                        >
                          <span
                            className="dts-product-card__template-icon"
                            aria-hidden="true"
                            dangerouslySetInnerHTML={{
                              __html: `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;fill:#fff">${iconMarkup}</svg>`,
                            }}
                          />
                          <span className="dts-product-card__template-code">
                            {sol.shortCode}
                          </span>
                        </div>
                      )}

                      <div className="dts-product-card__body">
                        <div>
                          <div className="dts-product-card__tags">
                            <span
                              className="dts-product-card__tag"
                              style={{
                                background: `${cat?.color}18`,
                                color: cat?.color,
                              }}
                            >
                              {cat?.titleId}
                            </span>
                            {sol.stack.slice(0, 2).map((tag) => (
                              <span key={tag} className="dts-product-card__tag">
                                {tag}
                              </span>
                            ))}
                          </div>
                          <h3 className="dts-product-card__title">{sol.name}</h3>
                          <p className="dts-product-card__desc">{sol.shortDesc}</p>
                        </div>

                        <div className="dts-product-card__actions">
                          {sol.appUrl && (
                            <a
                              href={sol.appUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() => onVisitSolution(sol.id)}
                              className="dts-btn-primary"
                              style={{ background: cat?.color || '#0A97D9' }}
                            >
                              {lang === 'id' ? 'Buka Aplikasi' : 'Open App'} <ArrowUpRight size={13} />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              onVisitSolution(sol.id);
                              onSelectProduct(sol);
                            }}
                            className="dts-btn-secondary"
                          >
                            {lang === 'id' ? 'Detail Solusi' : 'Details'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}

      {viewMode === 'carousel' && (
        <div className="goals-cinematic-controls">
          <div className="goals-nav-group">
            <button
              type="button"
              className="goals-arrow-btn"
              onClick={() =>
                onChangeIndex((prev) => (prev - 1 + carouselItems.length) % carouselItems.length)
              }
              aria-label={lang === 'id' ? 'Sebelumnya' : 'Previous'}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="goals-arrow-btn"
              onClick={() =>
                onChangeIndex((prev) => (prev + 1) % carouselItems.length)
              }
              aria-label={lang === 'id' ? 'Berikutnya' : 'Next'}
            >
              <ChevronRight size={20} />
            </button>
            <div className="goals-counter" aria-live="polite">
              <strong>{safeActiveIndex + 1}</strong>
              <small>/ {carouselItems.length}</small>
            </div>
          </div>

          <div className="goals-view-toggle" role="group" aria-label={lang === 'id' ? 'Mode tampilan' : 'View mode'}>
            <button
              type="button"
              className="goals-view-btn"
              aria-pressed={viewMode === 'carousel'}
              onClick={() => setViewMode('carousel')}
            >
              <GalleryHorizontalEnd size={14} />
              <span>Carousel</span>
            </button>
            <button
              type="button"
              className="goals-view-btn"
              aria-pressed={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
            >
              <LayoutGrid size={14} />
              <span>{lang === 'id' ? 'Semua Solusi' : 'All Solutions'}</span>
            </button>
          </div>
        </div>
      )}

    </section>
  );
}
