import React, { useMemo } from 'react';
import { History, Sparkles, ArrowUpRight } from 'lucide-react';
import { DTS_SOLUTIONS } from '../data/dtsCatalogData';

export default function LivingLabBanner({
  lang = 'id',
  recentIds = [],
  onSelectProduct,
  onVisitSolution,
}) {
  const hasRecent = recentIds.length > 0;

  const displayItems = useMemo(() => {
    const recent = recentIds
      .map((id) => DTS_SOLUTIONS.find((s) => s.id === id))
      .filter(Boolean);
    const latest = DTS_SOLUTIONS.filter((s) => s.latest);
    const merged = [...recent];
    latest.forEach((item) => {
      if (!merged.some((m) => m.id === item.id)) {
        merged.push(item);
      }
    });
    return merged.slice(0, 4);
  }, [recentIds]);

  return (
    <aside
      className="integrity-campaign integrity-campaign--footer"
      style={{
        background: 'linear-gradient(115deg, #0b3c6e 0%, #072442 45%, #03101f 100%)',
      }}
      aria-label={hasRecent ? 'Latest Access DTS Lab' : 'Produk Terbaru BTD UGM'}
    >
      <div className="integrity-campaign__inner">
        <div className="integrity-campaign__mark" aria-hidden="true">
          {hasRecent ? <History size={22} /> : <Sparkles size={22} />}
        </div>

        <div className="integrity-campaign__copy">
          <span className="integrity-campaign__eyebrow" style={{ color: '#93c5fd' }}>
            {hasRecent
              ? 'LATEST ACCESS - DTS LAB'
              : (lang === 'id' ? 'PRODUK TERBARU - BTD UGM' : 'LATEST RELEASES - BTD UGM')}
          </span>
          <h2>
            {hasRecent
              ? (lang === 'id' ? 'Akses Terakhir Katalog Solusi Digital' : 'Recently Accessed Digital Solutions')
              : (lang === 'id' ? 'Rilis Terbaru Biro Transformasi Digital UGM' : 'Latest Releases by BTD UGM')}
          </h2>
          <p>
            {hasRecent
              ? (lang === 'id' ? 'Lanjutkan akses ke aplikasi yang baru saja Anda lihat.' : 'Resume access to applications you recently viewed.')
              : (lang === 'id' ? 'Jelajahi solusi terbaru yang dikembangkan oleh BTD UGM.' : 'Explore the newest solutions built by BTD UGM.')}
          </p>
        </div>

        <div className="integrity-campaign__actions">
          {displayItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onVisitSolution?.(item.id);
                onSelectProduct?.(item);
              }}
              className="integrity-action-link"
              style={{ color: '#0f172a', cursor: 'pointer', textAlign: 'left' }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
                <span
                  className="integrity-action-badge"
                  style={{ background: '#dbeafe', color: '#1e40af' }}
                >
                  {item.shortCode}
                </span>
                <span
                  style={{
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {item.name}
                </span>
              </span>
              <ArrowUpRight size={14} style={{ flexShrink: 0, opacity: 0.75 }} />
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
