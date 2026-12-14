import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  Layers,
  Code2,
  ExternalLink,
  Globe,
  Instagram,
} from 'lucide-react';
import { DTS_CATEGORIES, DTS_SOLUTIONS, PRODUCT_ICONS } from '../data/dtsCatalogData';
import { UGM_ASSETS } from '../data/assets';

export default function CategoryDetailView({ category, lang, onBack, onSelectCategory, onVisitSolution }) {
  const [activeTab, setActiveTab] = useState('aplikasi');

  const solutions = DTS_SOLUTIONS.filter((s) => s.categoryId === category.id);
  const title = lang === 'id' ? category.titleId : category.titleEn;
  const desc = lang === 'id' ? category.descId : category.descEn;
  const prevCat = DTS_CATEGORIES.find((c) => c.id === category.id - 1);
  const nextCat = DTS_CATEGORIES.find((c) => c.id === category.id + 1);

  const exportCSV = (ext = 'csv') => {
    const rows = [['Nama Aplikasi', 'Kategori', 'Deskripsi', 'Stack', 'URL Aplikasi', 'URL Katalog']];
    solutions.forEach((s) => {
      rows.push([
        s.name,
        title,
        s.longDesc,
        s.stack.join(' | '),
        s.appUrl || '-',
        s.detailUrl || '-',
      ]);
    });
    const csv = rows
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `dts-katalog-${category.slug}.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="goal-detail-page">
      <section
        className="goal-detail-hero"
        style={{
          background: `linear-gradient(135deg, ${category.color} 0%, color-mix(in srgb, ${category.color} 55%, #071421) 100%)`,
        }}
      >
        <div className="goal-detail-hero-inner">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
              marginBottom: '24px',
            }}
          >
            <button
              type="button"
              onClick={onBack}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 14px',
                borderRadius: '999px',
                background: 'rgba(255,255,255,0.16)',
                border: '1px solid rgba(255,255,255,0.28)',
                color: '#fff',
                fontSize: '12px',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              <ArrowLeft size={14} />
              <span>Kembali ke Katalog DTS</span>
            </button>

            <div className="portal-breadcrumb-pill">
              <span>DTS Lab</span>
              <span style={{ opacity: 0.5 }}>/</span>
              <span>Kategori {category.id}</span>
              <span style={{ opacity: 0.5 }}>/</span>
              <strong style={{ color: '#fff' }}>{solutions.length} Solusi</strong>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr auto',
              gap: '24px',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontSize: '12px', letterSpacing: '0.12em', opacity: 0.85, fontWeight: 600 }}>
                KATEGORI {category.id} · BTD UGM
              </div>
              <h1 style={{ margin: '8px 0 10px', fontSize: 'clamp(26px, 4vw, 40px)', fontWeight: 600 }}>
                {title}
              </h1>
              <p style={{ margin: '0 0 20px', fontSize: '15px', maxWidth: '660px', opacity: 0.92 }}>
                {desc}
              </p>
              <button
                type="button"
                onClick={() => setActiveTab('aplikasi')}
                style={{
                  padding: '10px 18px',
                  borderRadius: '999px',
                  border: 'none',
                  background: '#ffffff',
                  color: '#0f172a',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Lihat {solutions.length} Solusi Digital
              </button>
            </div>

            <div
              style={{ width: '96px', height: '96px', opacity: 0.92 }}
              aria-hidden="true"
              dangerouslySetInnerHTML={{
                __html: `<svg viewBox="${category.svgViewBox}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;fill:#fff">${category.svgMarkup}</svg>`,
              }}
            />
          </div>
        </div>
      </section>

      {/* Quick 1-9 Category Switcher */}
      <div
        style={{
          background: '#0b1626',
          padding: '10px 32px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          overflowX: 'auto',
        }}
      >
        <div
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', marginRight: '6px', whiteSpace: 'nowrap' }}>
            Pilih Kategori:
          </span>
          {DTS_CATEGORIES.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => onSelectCategory(c)}
              title={c.titleId}
              style={{
                minWidth: '32px',
                height: '32px',
                padding: '0 10px',
                borderRadius: '8px',
                border: c.id === category.id ? '2px solid #fff' : '1px solid rgba(255,255,255,0.16)',
                background: c.color,
                color: '#fff',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                opacity: c.id === category.id ? 1 : 0.72,
                whiteSpace: 'nowrap',
              }}
            >
              {c.id}
            </button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="goal-detail-tabs">
        <div className="goal-detail-tabs-inner" role="tablist">
          {[
            { id: 'aplikasi', label: `Daftar Solusi (${solutions.length})` },
            { id: 'ringkasan', label: 'Ringkasan & Mandat' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className="goal-tab-btn"
              style={{
                borderBottomColor: activeTab === tab.id ? category.color : 'transparent',
              }}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <main style={{ maxWidth: '1240px', margin: '0 auto', padding: '32px' }}>
        {activeTab === 'aplikasi' && (
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
                marginBottom: '20px',
              }}
            >
              <div>
                <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 600 }}>
                  Solusi dalam {title}
                </h2>
                <div style={{ fontSize: '13px', color: '#64748b', marginTop: '4px' }}>
                  Ekspor daftar aplikasi atau buka langsung layanan aktif DTS Lab
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => exportCSV('csv')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    background: '#fff',
                    fontSize: '12px',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  <Download size={14} /> CSV
                </button>
                <button
                  type="button"
                  onClick={() => exportCSV('xls')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    background: '#fff',
                    fontSize: '12px',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  <Download size={14} /> Excel
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '10px',
                    border: '1px solid #cbd5e1',
                    background: '#fff',
                    fontSize: '12px',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  <Download size={14} /> PDF
                </button>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))',
                gap: '18px',
              }}
            >
              {solutions.map((sol) => {
                const iconMarkup = PRODUCT_ICONS[sol.id] || category.svgMarkup;
                return (
                <article key={sol.id} className="dts-product-card">
                  {sol.image ? (
                    <div className="dts-product-card__media">
                      <img src={sol.image} alt={sol.name} loading="lazy" />
                    </div>
                  ) : (
                    <div
                      className="dts-product-card__media dts-product-card__media--template"
                      style={{
                        background: `linear-gradient(135deg, ${category.color} 0%, color-mix(in srgb, ${category.color} 55%, #071421) 100%)`,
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
                        {sol.stack.map((tag) => (
                          <span key={tag} className="dts-product-card__tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="dts-product-card__title">{sol.name}</h3>
                      <p className="dts-product-card__desc">{sol.longDesc}</p>
                    </div>

                    <div className="dts-product-card__actions">
                      {sol.appUrl && (
                        <a
                          href={sol.appUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => onVisitSolution?.(sol.id)}
                          className="dts-btn-primary"
                          style={{ background: category.color }}
                        >
                          {lang === 'id' ? 'Buka Aplikasi' : 'Open App'} <ArrowUpRight size={13} />
                        </a>
                      )}
                      {sol.sourceUrl && (
                        <a
                          href={sol.sourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="dts-btn-secondary"
                        >
                          <Code2 size={13} /> Source
                        </a>
                      )}
                      {sol.detailUrl && (
                        <a
                          href={sol.detailUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="dts-btn-secondary"
                        >
                          <ExternalLink size={13} /> {lang === 'id' ? 'Detail Asli' : 'Source Page'}
                        </a>
                      )}
                    </div>
                  </div>
                </article>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'ringkasan' && (
          <div
            style={{
              background: '#fff',
              borderRadius: '20px',
              padding: '28px',
              boxShadow: '0 4px 20px rgba(15, 23, 42, 0.05)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
              <Layers size={18} color={category.color} />
              <h2 style={{ margin: 0, fontSize: '20px', fontWeight: 600 }}>
                Tentang Kategori {title}
              </h2>
            </div>
            <p style={{ margin: '0 0 20px', fontSize: '15px', lineHeight: 1.7, color: '#334155' }}>
              {category.summaryId}
            </p>
            <blockquote
              style={{
                margin: 0,
                padding: '18px 22px',
                borderLeft: `4px solid ${category.color}`,
                background: '#f8fafc',
                borderRadius: '0 14px 14px 0',
                fontFamily: 'var(--ui-font-serif)',
                fontStyle: 'italic',
                fontSize: '17px',
                lineHeight: 1.6,
                color: '#1e293b',
              }}
            >
              “{category.quoteId}”
            </blockquote>
          </div>
        )}

        {/* Prev / Next Category */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            gap: '16px',
            marginTop: '32px',
            flexWrap: 'wrap',
          }}
        >
          {prevCat ? (
            <button
              type="button"
              onClick={() => onSelectCategory(prevCat)}
              style={{
                flex: '1 1 240px',
                padding: '18px 20px',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                background: '#fff',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>
                ← KATEGORI SEBELUMNYA
              </div>
              <div style={{ fontSize: '15px', fontWeight: 600, marginTop: '4px' }}>
                {prevCat.titleId}
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextCat && (
            <button
              type="button"
              onClick={() => onSelectCategory(nextCat)}
              style={{
                flex: '1 1 240px',
                padding: '18px 20px',
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                background: '#fff',
                textAlign: 'right',
                cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: '11px', color: '#64748b', fontWeight: 600 }}>
                KATEGORI BERIKUTNYA →
              </div>
              <div style={{ fontSize: '15px', fontWeight: 600, marginTop: '4px' }}>
                {nextCat.titleId}
              </div>
            </button>
          )}
        </div>
      </main>

      <footer className="portal-footer">
        <div
          style={{
            maxWidth: '1240px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '32px',
            paddingBottom: '32px',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <div>
            <div style={{ marginBottom: '12px' }}>
              <img
                src={UGM_ASSETS.signatureHorizontal}
                alt="Universitas Gadjah Mada"
                style={{
                  height: '34px',
                  width: 'auto',
                  display: 'block',
                  objectFit: 'contain',
                  filter: 'brightness(0) invert(1)',
                }}
              />
            </div>
            <strong style={{ fontSize: '15px', color: '#fff', display: 'block', marginBottom: '6px' }}>
              Biro Transformasi Digital - DTS Lab
            </strong>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.6, margin: 0 }}>
              {lang === 'id'
                ? 'Dikelola oleh Biro Transformasi Digital (BTD), Universitas Gadjah Mada. Ruang eksplorasi dan demonstrasi solusi digital.'
                : 'Managed by Biro Transformasi Digital (BTD), Universitas Gadjah Mada. A space for exploring and demonstrating digital solutions.'}
            </p>
          </div>
          <div>
            <strong style={{ fontSize: '13px', color: '#fff', display: 'block', marginBottom: '14px' }}>
              {lang === 'id' ? 'Kanal Resmi BTD UGM' : 'Official BTD UGM Channels'}
            </strong>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <a
                href="https://transformasidigital.ugm.ac.id/"
                target="_blank"
                rel="noreferrer"
                aria-label="Website BTD UGM"
                title="Website BTD UGM (transformasidigital.ugm.ac.id)"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#ffffff',
                  display: 'grid',
                  placeItems: 'center',
                  transition: 'background 0.18s ease, transform 0.18s ease',
                }}
              >
                <Globe size={20} />
              </a>
              <a
                href="https://www.instagram.com/dx.ugm/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram @dx.ugm"
                title="Instagram (@dx.ugm)"
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '999px',
                  background: 'rgba(255, 255, 255, 0.1)',
                  color: '#ffffff',
                  display: 'grid',
                  placeItems: 'center',
                  transition: 'background 0.18s ease, transform 0.18s ease',
                }}
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>
        <div style={{ maxWidth: '1240px', margin: '20px auto 0', fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>
          © 2026 Biro Transformasi Digital (BTD) · Universitas Gadjah Mada
        </div>
      </footer>
    </div>
  );
}
