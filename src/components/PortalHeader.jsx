import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  LayoutGrid,
  Bot,
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { DTS_NAV_MENUS } from '../data/dtsNavData';
import { UGM_ASSETS } from '../data/assets';

export default function PortalHeader({
  lang,
  onChangeLang,
  onNavigateHome,
  onSelectCategoryById,
  onOpenSearch,
  onOpenEcosystem,
  onOpenAssistant,
  onOpenMobileMenu,
}) {
  const [openMenuId, setOpenMenuId] = useState(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setOpenMenuId(null);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpenMenuId(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const activeMenu = DTS_NAV_MENUS.find((m) => m.id === openMenuId);

  return (
    <div ref={headerRef}>
      <header className="portal-header" role="banner">
        <button
          type="button"
          className="portal-brand"
          onClick={() => {
            setOpenMenuId(null);
            onNavigateHome();
          }}
          aria-label="DTS Lab BTD UGM Beranda"
        >
          {/* Official UGM Emblem */}
          <span
            className="portal-brand-badge"
            style={{
              background: '#ffffff',
              boxShadow: 'inset 0 1px 1px rgba(255,255,255,0.8), 0 2px 6px rgba(7, 60, 100, 0.16)',
            }}
            aria-hidden="true"
          >
            <img
              src={UGM_ASSETS.logo}
              alt=""
              style={{ width: '28px', height: '28px', objectFit: 'contain' }}
            />
          </span>
          <span className="portal-brand-text">BTD UGM · DTS Lab</span>
        </button>

        <nav className="portal-main-nav" aria-label="Navigasi Utama">
          {DTS_NAV_MENUS.map((menu) => {
            const isOpen = openMenuId === menu.id;
            return (
              <button
                key={menu.id}
                type="button"
                className="portal-main-nav-btn"
                data-open={isOpen}
                aria-expanded={isOpen}
                onClick={() => setOpenMenuId(isOpen ? null : menu.id)}
              >
                <span>{lang === 'id' ? menu.labelId : menu.labelEn}</span>
                <ChevronDown
                  size={13}
                  style={{
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 0.18s ease',
                  }}
                />
              </button>
            );
          })}
        </nav>

        <div className="portal-utilities">
          <div className="portal-util-pill">
            <button
              type="button"
              className="portal-icon-btn"
              onClick={() => {
                setOpenMenuId(null);
                onOpenSearch('');
              }}
              aria-label="Pencarian global"
              title="Pencarian 42 Solusi"
            >
              <Search size={17} />
            </button>
            <button
              type="button"
              className="portal-icon-btn"
              onClick={() => {
                setOpenMenuId(null);
                onOpenEcosystem();
              }}
              aria-label="Buka Ekosistem DTS Lab"
              title="Ekosistem DTS Lab"
            >
              <LayoutGrid size={17} />
            </button>
            <button
              type="button"
              className="portal-icon-btn"
              onClick={() => {
                setOpenMenuId(null);
                onOpenAssistant();
              }}
              aria-label="Buka Asisten DTS Lab"
              title="Asisten DTS Lab"
            >
              <Bot size={17} />
            </button>
            <button
              type="button"
              className="portal-icon-btn portal-hamburger-btn"
              onClick={() => {
                setOpenMenuId(null);
                onOpenMobileMenu();
              }}
              aria-label="Buka navigasi"
              title="Menu DTS Lab"
            >
              <Menu size={18} />
            </button>
          </div>

          <div className="portal-lang-switch" role="group" aria-label="Pilihan bahasa">
            <button
              type="button"
              className="portal-lang-btn"
              aria-pressed={lang === 'id'}
              onClick={() => onChangeLang('id')}
            >
              ID
            </button>
            <button
              type="button"
              className="portal-lang-btn"
              aria-pressed={lang === 'en'}
              onClick={() => onChangeLang('en')}
            >
              EN
            </button>
          </div>
        </div>
      </header>

      {activeMenu && (
        <div className="portal-dropdown-panel" role="dialog" aria-label={lang === 'id' ? activeMenu.titleId : activeMenu.titleEn}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(200px, 0.9fr) minmax(300px, 1.5fr) minmax(200px, 0.85fr)',
              gap: '24px',
              alignItems: 'start',
            }}
          >
            <div style={{ paddingRight: '12px' }}>
              <div style={{ fontSize: '11px', letterSpacing: '0.12em', color: '#64748b', textTransform: 'uppercase', marginBottom: '6px', fontWeight: 600 }}>
                {lang === 'id' ? activeMenu.labelId : activeMenu.labelEn}
              </div>
              <div style={{ fontSize: '20px', fontWeight: 600, lineHeight: 1.25, color: '#0f172a' }}>
                {lang === 'id' ? activeMenu.titleId : activeMenu.titleEn}
              </div>
              <p style={{ fontSize: '13px', color: '#475569', lineHeight: 1.55, marginTop: '10px' }}>
                {lang === 'id' ? activeMenu.subtitleId : activeMenu.subtitleEn}
              </p>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                gap: '18px',
                borderLeft: '1px solid #e2e8f0',
                borderRight: '1px solid #e2e8f0',
                padding: '0 20px',
              }}
            >
              {activeMenu.sections.map((section) => {
                const secHeading = lang === 'id' ? section.headingId : section.headingEn;
                return (
                <div key={secHeading}>
                  <h3
                    style={{
                      margin: '0 0 10px',
                      fontSize: '11px',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.1em',
                      color: '#64748b',
                    }}
                  >
                    {secHeading}
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {section.items.map((item) => {
                      const itemLabel = lang === 'id' ? item.labelId : item.labelEn;
                      return item.external ? (
                        <a
                          key={itemLabel}
                          href={item.external}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            padding: '8px 10px',
                            borderRadius: '10px',
                            color: '#334155',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '8px',
                            fontSize: '13px',
                            fontWeight: 500,
                            transition: 'background 0.16s ease, color 0.16s ease',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = '#f1f5f9';
                            e.currentTarget.style.color = '#0f172a';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = '#334155';
                          }}
                        >
                          <span>{itemLabel}</span>
                          <ArrowUpRight size={13} style={{ flexShrink: 0, opacity: 0.6 }} />
                        </a>
                      ) : (
                        <button
                          key={itemLabel}
                          type="button"
                          onClick={() => {
                            setOpenMenuId(null);
                            if (item.categoryId) {
                              onSelectCategoryById(item.categoryId);
                            } else {
                              onOpenSearch(item.search || '');
                            }
                          }}
                          style={{
                            padding: '8px 10px',
                            borderRadius: '10px',
                            background: 'transparent',
                            border: 'none',
                            textAlign: 'left',
                            color: '#334155',
                            fontSize: '13px',
                            fontWeight: 500,
                            cursor: 'pointer',
                            transition: 'background 0.16s ease, color 0.16s ease',
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.background = '#f1f5f9';
                            e.currentTarget.style.color = '#0f172a';
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.background = 'transparent';
                            e.currentTarget.style.color = '#334155';
                          }}
                        >
                          {itemLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
                );
              })}
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.1em', color: '#64748b', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                  <Sparkles size={12} color="#1e64a6" /> {lang === 'id' ? 'SOROTAN' : 'HIGHLIGHTS'}
                </span>
                <button
                  type="button"
                  className="platform-drawer-close"
                  style={{ width: '32px', height: '32px' }}
                  onClick={() => setOpenMenuId(null)}
                  aria-label={lang === 'id' ? 'Tutup menu' : 'Close menu'}
                >
                  <X size={16} />
                </button>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {activeMenu.highlights.map((hl) => {
                  const hlLabel = lang === 'id' ? hl.labelId : hl.labelEn;
                  const hlDesc = lang === 'id' ? hl.descId : hl.descEn;
                  return (
                  <button
                    key={hlLabel}
                    type="button"
                    onClick={() => {
                      setOpenMenuId(null);
                      onOpenSearch(hlLabel);
                    }}
                    style={{
                      padding: '14px',
                      borderRadius: '14px',
                      background: '#f8fafc',
                      border: '1px solid #e2e8f0',
                      color: '#0f172a',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'background 0.16s ease, border-color 0.16s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#f1f5f9';
                      e.currentTarget.style.borderColor = '#cbd5e1';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#f8fafc';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                    }}
                  >
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#0f172a' }}>{hlLabel}</div>
                    <div style={{ fontSize: '11px', color: '#64748b', marginTop: '4px' }}>
                      {hlDesc}
                    </div>
                  </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
